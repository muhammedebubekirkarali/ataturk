const { jestConfig } = require("@salesforce/sfdx-lwc-jest/config");

module.exports = {
  ...jestConfig,
  // Yalnızca CSS içeren paylaşılan stil modülünü Jest'in çözebilmesi için
  moduleNameMapper: {
    "^c/ataturkStyles$":
      "<rootDir>/force-app/main/default/lwc/ataturkStyles/ataturkStyles.css"
  },
  modulePathIgnorePatterns: ["<rootDir>/.localdevserver"]
};
