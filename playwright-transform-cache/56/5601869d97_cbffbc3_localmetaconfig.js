// 547665b570d7259d9129d9cc32b70b9de8cf65f5
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _test = require("@playwright/test");
var _default = exports.default = (0, _test.defineConfig)({
  testDir: 'e2e',
  testMatch: 'meta-tiers.db.spec.ts',
  workers: 1,
  expect: {
    timeout: 3000
  },
  use: {
    viewport: {
      width: 1280,
      height: 800
    }
  }
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdGVzdCIsInJlcXVpcmUiLCJfZGVmYXVsdCIsImV4cG9ydHMiLCJkZWZhdWx0IiwiZGVmaW5lQ29uZmlnIiwidGVzdERpciIsInRlc3RNYXRjaCIsIndvcmtlcnMiLCJleHBlY3QiLCJ0aW1lb3V0IiwidXNlIiwidmlld3BvcnQiLCJ3aWR0aCIsImhlaWdodCJdLCJzb3VyY2VzIjpbImxvY2FsLW1ldGEuY29uZmlnLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7ZGVmaW5lQ29uZmlnfSBmcm9tICdAcGxheXdyaWdodC90ZXN0JztcbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7dGVzdERpcjonZTJlJyx0ZXN0TWF0Y2g6J21ldGEtdGllcnMuZGIuc3BlYy50cycsd29ya2VyczoxLGV4cGVjdDp7dGltZW91dDozMDAwfSx1c2U6e3ZpZXdwb3J0Ont3aWR0aDoxMjgwLGhlaWdodDo4MDB9fX0pO1xuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUFBQSxJQUFBQSxLQUFBLEdBQUFDLE9BQUE7QUFBOEMsSUFBQUMsUUFBQSxHQUFBQyxPQUFBLENBQUFDLE9BQUEsR0FDL0IsSUFBQUosS0FBQSxDQUFBSyxZQUFBLEVBQWE7RUFBQ0MsT0FBTyxFQUFDLEtBQUs7RUFBQ0MsU0FBUyxFQUFDLHVCQUF1QjtFQUFDQyxPQUFPLEVBQUMsQ0FBQztFQUFDQyxNQUFNLEVBQUM7SUFBQ0MsT0FBTyxFQUFDO0VBQUksQ0FBQztFQUFDQyxHQUFHLEVBQUM7SUFBQ0MsUUFBUSxFQUFDO01BQUNDLEtBQUssRUFBQyxJQUFJO01BQUNDLE1BQU0sRUFBQztJQUFHO0VBQUM7QUFBQyxDQUFDLENBQUMiLCJpZ25vcmVMaXN0IjpbXX0=