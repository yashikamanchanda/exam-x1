module.exports = {
  testEnvironment: "node",
  testMatch: ["<rootDir>/src/**/__tests__/**/*.test.js"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
  clearMocks: true
};
