import ast


def analyse_code(code):

    mistakes = []
    reported = set()

    def add_mistake(
        line,
        title,
        explanation,
        hint,
        correction,
        severity="Warning",
        topic="General"
    ):

        key = (line, title)

        if key in reported:
            return

        reported.add(key)

        mistakes.append({
            "line": line or 1,
            "title": title,
            "explanation": explanation,
            "hint": hint,
            "correction": correction,
            "severity": severity,
            "topic": topic
        })

    # =========================
    # SYNTAX ANALYSIS
    # =========================

    try:

        tree = ast.parse(code)

        compile(tree, "<bugquest>", "exec")

    except SyntaxError as error:

        add_mistake(
            error.lineno,
            "Syntax Error",
            error.msg,
            "Check punctuation, indentation and Python syntax.",
            "Correct the syntax near the indicated line.",
            "Error",
            "Syntax"
        )

        return mistakes

    builtin_names = {
        "list", "dict", "set", "tuple",
        "str", "int", "float", "bool",
        "sum", "max", "min", "len",
        "print", "input", "range",
        "type", "sorted", "abs",
        "open", "filter", "map"
    }

    # =========================
    # ASSIGNMENT ANALYSIS
    # =========================

    def inspect_assignments(statements):

        collections = set()

        for node in statements:

            if isinstance(node, ast.Assign):

                for target in node.targets:

                    if not isinstance(target, ast.Name):
                        continue

                    name = target.id

                    if name in builtin_names:

                        add_mistake(
                            node.lineno,
                            "Built-in Name Shadowing",
                            f"'{name}' hides a Python built-in.",
                            "Choose a descriptive variable name.",
                            f"Rename {name} to my_{name}.",
                            "Warning",
                            "Variables"
                        )

                    if isinstance(
                        node.value,
                        ast.Name
                    ) and node.value.id in collections:

                        add_mistake(
                            node.lineno,
                            "Possible Collection Aliasing",
                            "Both variables may reference the same mutable object.",
                            "Assignment does not create a copy.",
                            f"Use {name} = {node.value.id}.copy() if an independent outer collection is intended.",
                            "Warning",
                            "Collections"
                        )

                        collections.add(name)

                    elif isinstance(
                        node.value,
                        (ast.List, ast.Dict, ast.Set)
                    ):

                        collections.add(name)

                    else:

                        collections.discard(name)

            if isinstance(
                node,
                (ast.FunctionDef,
                 ast.AsyncFunctionDef,
                 ast.ClassDef)
            ):

                inspect_assignments(node.body)

    inspect_assignments(tree.body)

    # =========================
    # STRUCTURAL ANALYSIS
    # =========================

    for node in ast.walk(tree):

        # Mutable default arguments

        if isinstance(
            node,
            (ast.FunctionDef, ast.AsyncFunctionDef)
        ):

            defaults = (
                node.args.defaults +
                node.args.kw_defaults
            )

            for value in defaults:

                if isinstance(
                    value,
                    (ast.List, ast.Dict, ast.Set)
                ):

                    add_mistake(
                        node.lineno,
                        "Mutable Default Argument",
                        "The same mutable object may be reused across function calls.",
                        "Default arguments are evaluated when the function is defined.",
                        "Use None as the default and create the collection inside the function.",
                        "Warning",
                        "Functions"
                    )

        # Identity versus equality

        if isinstance(node, ast.Compare):

            operands = [
                node.left,
                *node.comparators
            ]

            for index, operator in enumerate(node.ops):

                left = operands[index]
                right = operands[index + 1]

                if isinstance(
                    operator,
                    (ast.Is, ast.IsNot)
                ):

                    literals = [left, right]

                    if any(
                        isinstance(value, ast.Constant)
                        and type(value.value) in (
                            int, float, str
                        )
                        for value in literals
                    ):

                        add_mistake(
                            node.lineno,
                            "Identity vs Equality",
                            "The is operator compares object identity rather than value.",
                            "Equal values need not be the same object.",
                            "Use == or != for value comparisons.",
                            "Warning",
                            "Operators"
                        )

        # Division by literal zero

        if isinstance(node, ast.BinOp):

            if isinstance(
                node.op,
                (ast.Div, ast.FloorDiv, ast.Mod)
            ):

                if (
                    isinstance(node.right, ast.Constant)
                    and type(node.right.value) in (
                        int, float, complex, bool
                    )
                    and node.right.value == 0
                ):

                    add_mistake(
                        node.lineno,
                        "Division by Zero",
                        "This operation has a zero denominator.",
                        "The denominator must be non-zero.",
                        "Check the denominator before performing the operation.",
                        "Error",
                        "Operators"
                    )

        # Duplicate dictionary keys

        if isinstance(node, ast.Dict):

            seen = set()

            for key in node.keys:

                if isinstance(key, ast.Constant):

                    try:

                        if key.value in seen:

                            add_mistake(
                                key.lineno,
                                "Duplicate Dictionary Key",
                                "A later value replaces the earlier value for this key.",
                                "Dictionary keys must be unique.",
                                "Remove or rename the duplicate key.",
                                "Warning",
                                "Collections"
                            )

                        seen.add(key.value)

                    except TypeError:
                        pass

        # Bare except

        if isinstance(node, ast.ExceptHandler):

            if node.type is None:

                add_mistake(
                    node.lineno,
                    "Overly Broad Exception Handler",
                    "A bare except catches almost every Python exception.",
                    "Different exceptions may require different handling.",
                    "Catch the specific expected exception.",
                    "Warning",
                    "Exceptions"
                )

        # Unnecessary comparison with booleans

        if isinstance(node, ast.Compare):

            for operator, value in zip(
                node.ops,
                node.comparators
            ):

                if (
                    isinstance(operator, (ast.Eq, ast.NotEq))
                    and isinstance(value, ast.Constant)
                    and type(value.value) is bool
                ):

                    add_mistake(
                        node.lineno,
                        "Explicit Boolean Comparison",
                        "An explicit comparison may be unnecessary if the operand is already boolean.",
                        "Boolean expressions can be tested directly.",
                        "Consider if condition or if not condition when equivalent.",
                        "Suggestion",
                        "Operators"
                    )

        # Unreachable constant conditions

        if isinstance(node, ast.If):

            if isinstance(node.test, ast.Constant):

                if not node.test.value:

                    add_mistake(
                        node.lineno,
                        "Unreachable If Block",
                        "This constant condition is false.",
                        "The body cannot execute.",
                        "Check whether the condition is intentional.",
                        "Warning",
                        "Conditions"
                    )

        # Empty range with one literal argument

        if isinstance(node, ast.For):

            iterator = node.iter

            if (
                isinstance(iterator, ast.Call)
                and isinstance(iterator.func, ast.Name)
                and iterator.func.id == "range"
                and len(iterator.args) == 1
                and not iterator.keywords
                and isinstance(
                    iterator.args[0], ast.Constant
                )
                and type(iterator.args[0].value) is int
                and iterator.args[0].value <= 0
            ):

                add_mistake(
                    node.lineno,
                    "Empty Loop Range",
                    "This range contains no elements.",
                    "range(0) produces no iterations.",
                    "Check the intended loop bounds.",
                    "Warning",
                    "Loops"
                )

        # Possible infinite loop

        if isinstance(node, ast.While):

            if (
                isinstance(node.test, ast.Constant)
                and node.test.value is True
            ):

                has_exit = any(
                    isinstance(
                        child,
                        (ast.Break, ast.Return, ast.Raise)
                    )
                    for child in ast.walk(node)
                )

                if not has_exit:

                    add_mistake(
                        node.lineno,
                        "Possible Infinite Loop",
                        "The loop has no obvious exit statement.",
                        "Consider how the loop terminates.",
                        "Add a suitable exit condition if termination is intended.",
                        "Warning",
                        "Loops"
                    )

        # Modifying a collection during iteration

        if isinstance(node, ast.For):

            if isinstance(node.iter, ast.Name):

                collection = node.iter.id

                for child in ast.walk(node):

                    if isinstance(child, ast.Call):

                        method = child.func

                        if (
                            isinstance(method, ast.Attribute)
                            and isinstance(
                                method.value, ast.Name
                            )
                            and method.value.id == collection
                            and method.attr in {
                                "append", "remove", "pop",
                                "clear", "insert", "extend",
                                "add", "discard", "update"
                            }
                        ):

                            add_mistake(
                                child.lineno,
                                "Collection Modified During Iteration",
                                "Changing a collection while iterating may skip elements or cause errors.",
                                "The iterator may depend on the collection's structure.",
                                "Consider iterating over a copy or building a new collection.",
                                "Warning",
                                "Collections"
                            )

        # List repetition with mutable elements

        if isinstance(node, ast.BinOp):

            if isinstance(node.op, ast.Mult):

                for operand in (
                    node.left,
                    node.right
                ):

                    if isinstance(operand, ast.List):

                        if any(
                            isinstance(
                                element,
                                (ast.List, ast.Dict, ast.Set)
                            )
                            for element in operand.elts
                        ):

                            add_mistake(
                                node.lineno,
                                "Shared Nested Collection",
                                "List repetition may reuse references to mutable elements.",
                                "Multiplication does not independently copy each nested object.",
                                "Consider a list comprehension that creates a new object each time.",
                                "Warning",
                                "Collections"
                            )

        # Lambda closure inside loops

        if isinstance(node, ast.For):

            if isinstance(node.target, ast.Name):

                loop_variable = node.target.id

                for child in ast.walk(node):

                    if isinstance(child, ast.Lambda):

                        parameters = {
                            argument.arg
                            for argument in (
                                child.args.posonlyargs +
                                child.args.args +
                                child.args.kwonlyargs
                            )
                        }

                        uses_variable = any(
                            isinstance(item, ast.Name)
                            and item.id == loop_variable
                            and isinstance(item.ctx, ast.Load)
                            for item in ast.walk(child.body)
                        )

                        if (
                            uses_variable
                            and loop_variable not in parameters
                        ):

                            add_mistake(
                                child.lineno,
                                "Possible Late Binding",
                                "The lambda may use the loop variable's final value when called later.",
                                "Closures capture variables rather than independent values.",
                                f"Consider capturing the value using lambda {loop_variable}={loop_variable}: ...",
                                "Warning",
                                "Functions"
                            )

        # Redundant list conversion

        if isinstance(node, ast.Call):

            if (
                isinstance(node.func, ast.Name)
                and node.func.id == "list"
                and len(node.args) == 1
                and not node.keywords
                and isinstance(node.args[0], ast.List)
            ):

                add_mistake(
                    node.lineno,
                    "Redundant List Conversion",
                    "The argument is already a newly created list.",
                    "List literals directly create lists.",
                    "Consider using the list literal without list().",
                    "Suggestion",
                    "Collections"
                )

    severity_order = {
        "Error": 0,
        "Warning": 1,
        "Suggestion": 2
    }

    return sorted(
        mistakes,
        key=lambda item: (
            severity_order.get(
                item["severity"], 3
            ),
            item["line"]
        )
    )