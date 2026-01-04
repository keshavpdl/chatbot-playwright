module.exports = {
  default: {
    requireModule: [
      "ts-node/register/files"
    ],
    require: [
      "src/support/**/*.ts",
      "src/hooks/**/*.ts",
      "src/steps/**/*.ts",
      "src/commons/**/*.ts"
    ],
    format: [
      "progress",
      "json:reports/report.json"
    ],
    paths: ["src/features/**/*.feature"],
    parallel: 1,
    timeout: 30000
  }
};
