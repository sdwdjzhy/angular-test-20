import antfu from "@antfu/eslint-config";

export default antfu({
    rules: {
        "no-console": 1,
        "no-debugger": 1,
        "no-unused-vars": 1,
        "no-empty": 1,
        "@typescript-eslint/no-unnecessary-condition": "off", // "ts(2564)": 0,
        "@typescript-eslint/ban-types": "off", // "ts(2564)": 0,
    },
});
