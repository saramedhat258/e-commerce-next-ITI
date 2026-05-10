"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/auth/[...nextauth]/route";
exports.ids = ["app/api/auth/[...nextauth]/route"];
exports.modules = {

/***/ "mongoose":
/*!***************************!*\
  !*** external "mongoose" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("mongoose");

/***/ }),

/***/ "../../client/components/action-async-storage.external":
/*!*******************************************************************************!*\
  !*** external "next/dist/client/components/action-async-storage.external.js" ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/action-async-storage.external.js");

/***/ }),

/***/ "../../client/components/request-async-storage.external":
/*!********************************************************************************!*\
  !*** external "next/dist/client/components/request-async-storage.external.js" ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/request-async-storage.external.js");

/***/ }),

/***/ "../../client/components/static-generation-async-storage.external":
/*!******************************************************************************************!*\
  !*** external "next/dist/client/components/static-generation-async-storage.external.js" ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/static-generation-async-storage.external.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "assert":
/*!*************************!*\
  !*** external "assert" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("assert");

/***/ }),

/***/ "buffer":
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("buffer");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("events");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("http");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

module.exports = require("https");

/***/ }),

/***/ "querystring":
/*!******************************!*\
  !*** external "querystring" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("querystring");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("util");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("zlib");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&page=%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute.js&appDir=C%3A%5CUsers%5Csara%5CDesktop%5Citi%204%20months%5Cnext%5Cluxeshop-v2%5Cluxeshop-v2%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Csara%5CDesktop%5Citi%204%20months%5Cnext%5Cluxeshop-v2%5Cluxeshop-v2&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&page=%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute.js&appDir=C%3A%5CUsers%5Csara%5CDesktop%5Citi%204%20months%5Cnext%5Cluxeshop-v2%5Cluxeshop-v2%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Csara%5CDesktop%5Citi%204%20months%5Cnext%5Cluxeshop-v2%5Cluxeshop-v2&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var C_Users_sara_Desktop_iti_4_months_next_luxeshop_v2_luxeshop_v2_src_app_api_auth_nextauth_route_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./src/app/api/auth/[...nextauth]/route.js */ \"(rsc)/./src/app/api/auth/[...nextauth]/route.js\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/auth/[...nextauth]/route\",\n        pathname: \"/api/auth/[...nextauth]\",\n        filename: \"route\",\n        bundlePath: \"app/api/auth/[...nextauth]/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\sara\\\\Desktop\\\\iti 4 months\\\\next\\\\luxeshop-v2\\\\luxeshop-v2\\\\src\\\\app\\\\api\\\\auth\\\\[...nextauth]\\\\route.js\",\n    nextConfigOutput,\n    userland: C_Users_sara_Desktop_iti_4_months_next_luxeshop_v2_luxeshop_v2_src_app_api_auth_nextauth_route_js__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks } = routeModule;\nconst originalPathname = \"/api/auth/[...nextauth]/route\";\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        serverHooks,\n        staticGenerationAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZhdXRoJTJGJTVCLi4ubmV4dGF1dGglNUQlMkZyb3V0ZSZwYWdlPSUyRmFwaSUyRmF1dGglMkYlNUIuLi5uZXh0YXV0aCU1RCUyRnJvdXRlJmFwcFBhdGhzPSZwYWdlUGF0aD1wcml2YXRlLW5leHQtYXBwLWRpciUyRmFwaSUyRmF1dGglMkYlNUIuLi5uZXh0YXV0aCU1RCUyRnJvdXRlLmpzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNzYXJhJTVDRGVza3RvcCU1Q2l0aSUyMDQlMjBtb250aHMlNUNuZXh0JTVDbHV4ZXNob3AtdjIlNUNsdXhlc2hvcC12MiU1Q3NyYyU1Q2FwcCZwYWdlRXh0ZW5zaW9ucz10c3gmcGFnZUV4dGVuc2lvbnM9dHMmcGFnZUV4dGVuc2lvbnM9anN4JnBhZ2VFeHRlbnNpb25zPWpzJnJvb3REaXI9QyUzQSU1Q1VzZXJzJTVDc2FyYSU1Q0Rlc2t0b3AlNUNpdGklMjA0JTIwbW9udGhzJTVDbmV4dCU1Q2x1eGVzaG9wLXYyJTVDbHV4ZXNob3AtdjImaXNEZXY9dHJ1ZSZ0c2NvbmZpZ1BhdGg9dHNjb25maWcuanNvbiZiYXNlUGF0aD0mYXNzZXRQcmVmaXg9Jm5leHRDb25maWdPdXRwdXQ9JnByZWZlcnJlZFJlZ2lvbj0mbWlkZGxld2FyZUNvbmZpZz1lMzAlM0QhIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7OztBQUFzRztBQUN2QztBQUNjO0FBQ29FO0FBQ2pKO0FBQ0E7QUFDQTtBQUNBLHdCQUF3QixnSEFBbUI7QUFDM0M7QUFDQSxjQUFjLHlFQUFTO0FBQ3ZCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQSxZQUFZO0FBQ1osQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBLFFBQVEsaUVBQWlFO0FBQ3pFO0FBQ0E7QUFDQSxXQUFXLDRFQUFXO0FBQ3RCO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDdUg7O0FBRXZIIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbHV4ZXNob3AtdjIvPzZkMDgiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQXBwUm91dGVSb3V0ZU1vZHVsZSB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1raW5kXCI7XG5pbXBvcnQgeyBwYXRjaEZldGNoIGFzIF9wYXRjaEZldGNoIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvbGliL3BhdGNoLWZldGNoXCI7XG5pbXBvcnQgKiBhcyB1c2VybGFuZCBmcm9tIFwiQzpcXFxcVXNlcnNcXFxcc2FyYVxcXFxEZXNrdG9wXFxcXGl0aSA0IG1vbnRoc1xcXFxuZXh0XFxcXGx1eGVzaG9wLXYyXFxcXGx1eGVzaG9wLXYyXFxcXHNyY1xcXFxhcHBcXFxcYXBpXFxcXGF1dGhcXFxcWy4uLm5leHRhdXRoXVxcXFxyb3V0ZS5qc1wiO1xuLy8gV2UgaW5qZWN0IHRoZSBuZXh0Q29uZmlnT3V0cHV0IGhlcmUgc28gdGhhdCB3ZSBjYW4gdXNlIHRoZW0gaW4gdGhlIHJvdXRlXG4vLyBtb2R1bGUuXG5jb25zdCBuZXh0Q29uZmlnT3V0cHV0ID0gXCJcIlxuY29uc3Qgcm91dGVNb2R1bGUgPSBuZXcgQXBwUm91dGVSb3V0ZU1vZHVsZSh7XG4gICAgZGVmaW5pdGlvbjoge1xuICAgICAgICBraW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICBwYWdlOiBcIi9hcGkvYXV0aC9bLi4ubmV4dGF1dGhdL3JvdXRlXCIsXG4gICAgICAgIHBhdGhuYW1lOiBcIi9hcGkvYXV0aC9bLi4ubmV4dGF1dGhdXCIsXG4gICAgICAgIGZpbGVuYW1lOiBcInJvdXRlXCIsXG4gICAgICAgIGJ1bmRsZVBhdGg6IFwiYXBwL2FwaS9hdXRoL1suLi5uZXh0YXV0aF0vcm91dGVcIlxuICAgIH0sXG4gICAgcmVzb2x2ZWRQYWdlUGF0aDogXCJDOlxcXFxVc2Vyc1xcXFxzYXJhXFxcXERlc2t0b3BcXFxcaXRpIDQgbW9udGhzXFxcXG5leHRcXFxcbHV4ZXNob3AtdjJcXFxcbHV4ZXNob3AtdjJcXFxcc3JjXFxcXGFwcFxcXFxhcGlcXFxcYXV0aFxcXFxbLi4ubmV4dGF1dGhdXFxcXHJvdXRlLmpzXCIsXG4gICAgbmV4dENvbmZpZ091dHB1dCxcbiAgICB1c2VybGFuZFxufSk7XG4vLyBQdWxsIG91dCB0aGUgZXhwb3J0cyB0aGF0IHdlIG5lZWQgdG8gZXhwb3NlIGZyb20gdGhlIG1vZHVsZS4gVGhpcyBzaG91bGRcbi8vIGJlIGVsaW1pbmF0ZWQgd2hlbiB3ZSd2ZSBtb3ZlZCB0aGUgb3RoZXIgcm91dGVzIHRvIHRoZSBuZXcgZm9ybWF0LiBUaGVzZVxuLy8gYXJlIHVzZWQgdG8gaG9vayBpbnRvIHRoZSByb3V0ZS5cbmNvbnN0IHsgcmVxdWVzdEFzeW5jU3RvcmFnZSwgc3RhdGljR2VuZXJhdGlvbkFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MgfSA9IHJvdXRlTW9kdWxlO1xuY29uc3Qgb3JpZ2luYWxQYXRobmFtZSA9IFwiL2FwaS9hdXRoL1suLi5uZXh0YXV0aF0vcm91dGVcIjtcbmZ1bmN0aW9uIHBhdGNoRmV0Y2goKSB7XG4gICAgcmV0dXJuIF9wYXRjaEZldGNoKHtcbiAgICAgICAgc2VydmVySG9va3MsXG4gICAgICAgIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2VcbiAgICB9KTtcbn1cbmV4cG9ydCB7IHJvdXRlTW9kdWxlLCByZXF1ZXN0QXN5bmNTdG9yYWdlLCBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcywgb3JpZ2luYWxQYXRobmFtZSwgcGF0Y2hGZXRjaCwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&page=%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute.js&appDir=C%3A%5CUsers%5Csara%5CDesktop%5Citi%204%20months%5Cnext%5Cluxeshop-v2%5Cluxeshop-v2%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Csara%5CDesktop%5Citi%204%20months%5Cnext%5Cluxeshop-v2%5Cluxeshop-v2&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./src/app/api/auth/[...nextauth]/route.js":
/*!*************************************************!*\
  !*** ./src/app/api/auth/[...nextauth]/route.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ handler),\n/* harmony export */   POST: () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next-auth */ \"(rsc)/./node_modules/next-auth/index.js\");\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_auth__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/lib/auth */ \"(rsc)/./src/lib/auth.js\");\n\n\nconst handler = next_auth__WEBPACK_IMPORTED_MODULE_0___default()(_lib_auth__WEBPACK_IMPORTED_MODULE_1__.authOptions);\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9zcmMvYXBwL2FwaS9hdXRoL1suLi5uZXh0YXV0aF0vcm91dGUuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7QUFBaUM7QUFDUTtBQUV6QyxNQUFNRSxVQUFVRixnREFBUUEsQ0FBQ0Msa0RBQVdBO0FBQ08iLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9sdXhlc2hvcC12Mi8uL3NyYy9hcHAvYXBpL2F1dGgvWy4uLm5leHRhdXRoXS9yb3V0ZS5qcz8yMzJkIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBOZXh0QXV0aCBmcm9tIFwibmV4dC1hdXRoXCI7XG5pbXBvcnQgeyBhdXRoT3B0aW9ucyB9IGZyb20gXCJAL2xpYi9hdXRoXCI7XG5cbmNvbnN0IGhhbmRsZXIgPSBOZXh0QXV0aChhdXRoT3B0aW9ucyk7XG5leHBvcnQgeyBoYW5kbGVyIGFzIEdFVCwgaGFuZGxlciBhcyBQT1NUIH07XG4iXSwibmFtZXMiOlsiTmV4dEF1dGgiLCJhdXRoT3B0aW9ucyIsImhhbmRsZXIiLCJHRVQiLCJQT1NUIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./src/app/api/auth/[...nextauth]/route.js\n");

/***/ }),

/***/ "(rsc)/./src/lib/auth.js":
/*!*************************!*\
  !*** ./src/lib/auth.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   auth: () => (/* binding */ auth),\n/* harmony export */   authOptions: () => (/* binding */ authOptions),\n/* harmony export */   handlers: () => (/* binding */ handlers),\n/* harmony export */   signIn: () => (/* binding */ signIn),\n/* harmony export */   signOut: () => (/* binding */ signOut)\n/* harmony export */ });\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next-auth */ \"(rsc)/./node_modules/next-auth/index.js\");\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_auth__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_auth_providers_credentials__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next-auth/providers/credentials */ \"(rsc)/./node_modules/next-auth/providers/credentials.js\");\n/* harmony import */ var next_auth_providers_google__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next-auth/providers/google */ \"(rsc)/./node_modules/next-auth/providers/google.js\");\n/* harmony import */ var _db__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./db */ \"(rsc)/./src/lib/db.js\");\n/* harmony import */ var _models_User__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/models/User */ \"(rsc)/./src/models/User.js\");\n\n\n\n\n\nconst authOptions = {\n    providers: [\n        (0,next_auth_providers_credentials__WEBPACK_IMPORTED_MODULE_1__[\"default\"])({\n            name: \"credentials\",\n            credentials: {\n                email: {},\n                password: {}\n            },\n            async authorize (credentials) {\n                await (0,_db__WEBPACK_IMPORTED_MODULE_3__.connectDB)();\n                const user = await _models_User__WEBPACK_IMPORTED_MODULE_4__[\"default\"].findOne({\n                    email: credentials.email\n                }).select(\"+password\");\n                if (!user || !user.password) throw new Error(\"Invalid email or password\");\n                if (!user.isVerified) throw new Error(\"Please verify your email first\");\n                if (!user.isActive) throw new Error(\"Your account has been suspended\");\n                const ok = await user.comparePassword(credentials.password);\n                if (!ok) throw new Error(\"Invalid email or password\");\n                return {\n                    id: user._id.toString(),\n                    name: user.name,\n                    email: user.email,\n                    role: user.role,\n                    avatar: user.avatar\n                };\n            }\n        }),\n        (0,next_auth_providers_google__WEBPACK_IMPORTED_MODULE_2__[\"default\"])({\n            clientId: process.env.GOOGLE_CLIENT_ID,\n            clientSecret: process.env.GOOGLE_CLIENT_SECRET\n        })\n    ],\n    callbacks: {\n        async signIn ({ user, account }) {\n            if (account?.provider === \"google\") {\n                await (0,_db__WEBPACK_IMPORTED_MODULE_3__.connectDB)();\n                let dbUser = await _models_User__WEBPACK_IMPORTED_MODULE_4__[\"default\"].findOne({\n                    email: user.email\n                });\n                if (!dbUser) {\n                    dbUser = await _models_User__WEBPACK_IMPORTED_MODULE_4__[\"default\"].create({\n                        name: user.name,\n                        email: user.email,\n                        avatar: user.image,\n                        isVerified: true,\n                        role: \"customer\"\n                    });\n                }\n                if (!dbUser.isActive) return false;\n                user.id = dbUser._id.toString();\n                user.role = dbUser.role;\n            }\n            return true;\n        },\n        async jwt ({ token, user }) {\n            if (user) {\n                token.id = user.id;\n                token.role = user.role;\n            }\n            return token;\n        },\n        async session ({ session, token }) {\n            session.user.id = token.id;\n            session.user.role = token.role;\n            return session;\n        }\n    },\n    pages: {\n        signIn: \"/login\",\n        error: \"/login\"\n    },\n    session: {\n        strategy: \"jwt\"\n    }\n};\nconst { handlers, auth, signIn, signOut } = next_auth__WEBPACK_IMPORTED_MODULE_0___default()(authOptions);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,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RUFBRWIsTUFBTSxFQUFFYyxPQUFPLEVBQUUsR0FBRzlDLGdEQUFRQSxDQUFDSyxhQUFhIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbHV4ZXNob3AtdjIvLi9zcmMvbGliL2F1dGguanM/ODdiZCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgTmV4dEF1dGggZnJvbSBcIm5leHQtYXV0aFwiO1xuaW1wb3J0IENyZWRlbnRpYWxzUHJvdmlkZXIgZnJvbSBcIm5leHQtYXV0aC9wcm92aWRlcnMvY3JlZGVudGlhbHNcIjtcbmltcG9ydCBHb29nbGVQcm92aWRlciBmcm9tIFwibmV4dC1hdXRoL3Byb3ZpZGVycy9nb29nbGVcIjtcbmltcG9ydCB7IGNvbm5lY3REQiB9IGZyb20gXCIuL2RiXCI7XG5pbXBvcnQgVXNlciBmcm9tIFwiQC9tb2RlbHMvVXNlclwiO1xuXG5leHBvcnQgY29uc3QgYXV0aE9wdGlvbnMgPSB7XG4gIHByb3ZpZGVyczogW1xuICAgIENyZWRlbnRpYWxzUHJvdmlkZXIoe1xuICAgICAgbmFtZTogXCJjcmVkZW50aWFsc1wiLFxuICAgICAgY3JlZGVudGlhbHM6IHsgZW1haWw6IHt9LCBwYXNzd29yZDoge30gfSxcbiAgICAgIGFzeW5jIGF1dGhvcml6ZShjcmVkZW50aWFscykge1xuICAgICAgICBhd2FpdCBjb25uZWN0REIoKTtcbiAgICAgICAgY29uc3QgdXNlciA9IGF3YWl0IFVzZXIuZmluZE9uZSh7IGVtYWlsOiBjcmVkZW50aWFscy5lbWFpbCB9KS5zZWxlY3QoXCIrcGFzc3dvcmRcIik7XG4gICAgICAgIGlmICghdXNlciB8fCAhdXNlci5wYXNzd29yZCkgdGhyb3cgbmV3IEVycm9yKFwiSW52YWxpZCBlbWFpbCBvciBwYXNzd29yZFwiKTtcbiAgICAgICAgaWYgKCF1c2VyLmlzVmVyaWZpZWQpIHRocm93IG5ldyBFcnJvcihcIlBsZWFzZSB2ZXJpZnkgeW91ciBlbWFpbCBmaXJzdFwiKTtcbiAgICAgICAgaWYgKCF1c2VyLmlzQWN0aXZlKSB0aHJvdyBuZXcgRXJyb3IoXCJZb3VyIGFjY291bnQgaGFzIGJlZW4gc3VzcGVuZGVkXCIpO1xuICAgICAgICBjb25zdCBvayA9IGF3YWl0IHVzZXIuY29tcGFyZVBhc3N3b3JkKGNyZWRlbnRpYWxzLnBhc3N3b3JkKTtcbiAgICAgICAgaWYgKCFvaykgdGhyb3cgbmV3IEVycm9yKFwiSW52YWxpZCBlbWFpbCBvciBwYXNzd29yZFwiKTtcbiAgICAgICAgcmV0dXJuIHsgaWQ6IHVzZXIuX2lkLnRvU3RyaW5nKCksIG5hbWU6IHVzZXIubmFtZSwgZW1haWw6IHVzZXIuZW1haWwsIHJvbGU6IHVzZXIucm9sZSwgYXZhdGFyOiB1c2VyLmF2YXRhciB9O1xuICAgICAgfSxcbiAgICB9KSxcbiAgICBHb29nbGVQcm92aWRlcih7XG4gICAgICBjbGllbnRJZDogcHJvY2Vzcy5lbnYuR09PR0xFX0NMSUVOVF9JRCxcbiAgICAgIGNsaWVudFNlY3JldDogcHJvY2Vzcy5lbnYuR09PR0xFX0NMSUVOVF9TRUNSRVQsXG4gICAgfSksXG4gIF0sXG4gIGNhbGxiYWNrczoge1xuICAgIGFzeW5jIHNpZ25Jbih7IHVzZXIsIGFjY291bnQgfSkge1xuICAgICAgaWYgKGFjY291bnQ/LnByb3ZpZGVyID09PSBcImdvb2dsZVwiKSB7XG4gICAgICAgIGF3YWl0IGNvbm5lY3REQigpO1xuICAgICAgICBsZXQgZGJVc2VyID0gYXdhaXQgVXNlci5maW5kT25lKHsgZW1haWw6IHVzZXIuZW1haWwgfSk7XG4gICAgICAgIGlmICghZGJVc2VyKSB7XG4gICAgICAgICAgZGJVc2VyID0gYXdhaXQgVXNlci5jcmVhdGUoe1xuICAgICAgICAgICAgbmFtZTogdXNlci5uYW1lLFxuICAgICAgICAgICAgZW1haWw6IHVzZXIuZW1haWwsXG4gICAgICAgICAgICBhdmF0YXI6IHVzZXIuaW1hZ2UsXG4gICAgICAgICAgICBpc1ZlcmlmaWVkOiB0cnVlLCAvLyBHb29nbGUgdXNlcnMgYXJlIHByZS12ZXJpZmllZFxuICAgICAgICAgICAgcm9sZTogXCJjdXN0b21lclwiLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGlmICghZGJVc2VyLmlzQWN0aXZlKSByZXR1cm4gZmFsc2U7XG4gICAgICAgIHVzZXIuaWQgPSBkYlVzZXIuX2lkLnRvU3RyaW5nKCk7XG4gICAgICAgIHVzZXIucm9sZSA9IGRiVXNlci5yb2xlO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfSxcbiAgICBhc3luYyBqd3QoeyB0b2tlbiwgdXNlciB9KSB7XG4gICAgICBpZiAodXNlcikgeyB0b2tlbi5pZCA9IHVzZXIuaWQ7IHRva2VuLnJvbGUgPSB1c2VyLnJvbGU7IH1cbiAgICAgIHJldHVybiB0b2tlbjtcbiAgICB9LFxuICAgIGFzeW5jIHNlc3Npb24oeyBzZXNzaW9uLCB0b2tlbiB9KSB7XG4gICAgICBzZXNzaW9uLnVzZXIuaWQgPSB0b2tlbi5pZDtcbiAgICAgIHNlc3Npb24udXNlci5yb2xlID0gdG9rZW4ucm9sZTtcbiAgICAgIHJldHVybiBzZXNzaW9uO1xuICAgIH0sXG4gIH0sXG4gIHBhZ2VzOiB7IHNpZ25JbjogXCIvbG9naW5cIiwgZXJyb3I6IFwiL2xvZ2luXCIgfSxcbiAgc2Vzc2lvbjogeyBzdHJhdGVneTogXCJqd3RcIiB9LFxufTtcblxuZXhwb3J0IGNvbnN0IHsgaGFuZGxlcnMsIGF1dGgsIHNpZ25Jbiwgc2lnbk91dCB9ID0gTmV4dEF1dGgoYXV0aE9wdGlvbnMpO1xuIl0sIm5hbWVzIjpbIk5leHRBdXRoIiwiQ3JlZGVudGlhbHNQcm92aWRlciIsIkdvb2dsZVByb3ZpZGVyIiwiY29ubmVjdERCIiwiVXNlciIsImF1dGhPcHRpb25zIiwicHJvdmlkZXJzIiwibmFtZSIsImNyZWRlbnRpYWxzIiwiZW1haWwiLCJwYXNzd29yZCIsImF1dGhvcml6ZSIsInVzZXIiLCJmaW5kT25lIiwic2VsZWN0IiwiRXJyb3IiLCJpc1ZlcmlmaWVkIiwiaXNBY3RpdmUiLCJvayIsImNvbXBhcmVQYXNzd29yZCIsImlkIiwiX2lkIiwidG9TdHJpbmciLCJyb2xlIiwiYXZhdGFyIiwiY2xpZW50SWQiLCJwcm9jZXNzIiwiZW52IiwiR09PR0xFX0NMSUVOVF9JRCIsImNsaWVudFNlY3JldCIsIkdPT0dMRV9DTElFTlRfU0VDUkVUIiwiY2FsbGJhY2tzIiwic2lnbkluIiwiYWNjb3VudCIsInByb3ZpZGVyIiwiZGJVc2VyIiwiY3JlYXRlIiwiaW1hZ2UiLCJqd3QiLCJ0b2tlbiIsInNlc3Npb24iLCJwYWdlcyIsImVycm9yIiwic3RyYXRlZ3kiLCJoYW5kbGVycyIsImF1dGgiLCJzaWduT3V0Il0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./src/lib/auth.js\n");

/***/ }),

/***/ "(rsc)/./src/lib/db.js":
/*!***********************!*\
  !*** ./src/lib/db.js ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   connectDB: () => (/* binding */ connectDB)\n/* harmony export */ });\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! mongoose */ \"mongoose\");\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(mongoose__WEBPACK_IMPORTED_MODULE_0__);\n\nconst URI = process.env.MONGODB_URI || \"mongodb://localhost:27017/luxeshop\";\nlet cached = global._mongoose;\nif (!cached) cached = global._mongoose = {\n    conn: null,\n    promise: null\n};\nasync function connectDB() {\n    if (cached.conn) return cached.conn;\n    if (!cached.promise) {\n        cached.promise = mongoose__WEBPACK_IMPORTED_MODULE_0___default().connect(URI, {\n            bufferCommands: false\n        }).then((m)=>m);\n    }\n    cached.conn = await cached.promise;\n    return cached.conn;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9zcmMvbGliL2RiLmpzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUFnQztBQUVoQyxNQUFNQyxNQUFNQyxRQUFRQyxHQUFHLENBQUNDLFdBQVcsSUFBSTtBQUV2QyxJQUFJQyxTQUFTQyxPQUFPQyxTQUFTO0FBQzdCLElBQUksQ0FBQ0YsUUFBUUEsU0FBU0MsT0FBT0MsU0FBUyxHQUFHO0lBQUVDLE1BQU07SUFBTUMsU0FBUztBQUFLO0FBRTlELGVBQWVDO0lBQ3BCLElBQUlMLE9BQU9HLElBQUksRUFBRSxPQUFPSCxPQUFPRyxJQUFJO0lBQ25DLElBQUksQ0FBQ0gsT0FBT0ksT0FBTyxFQUFFO1FBQ25CSixPQUFPSSxPQUFPLEdBQUdULHVEQUFnQixDQUFDQyxLQUFLO1lBQUVXLGdCQUFnQjtRQUFNLEdBQUdDLElBQUksQ0FBQ0MsQ0FBQUEsSUFBS0E7SUFDOUU7SUFDQVQsT0FBT0csSUFBSSxHQUFHLE1BQU1ILE9BQU9JLE9BQU87SUFDbEMsT0FBT0osT0FBT0csSUFBSTtBQUNwQiIsInNvdXJjZXMiOlsid2VicGFjazovL2x1eGVzaG9wLXYyLy4vc3JjL2xpYi9kYi5qcz83ZjlhIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb25nb29zZSBmcm9tIFwibW9uZ29vc2VcIjtcblxuY29uc3QgVVJJID0gcHJvY2Vzcy5lbnYuTU9OR09EQl9VUkkgfHwgXCJtb25nb2RiOi8vbG9jYWxob3N0OjI3MDE3L2x1eGVzaG9wXCI7XG5cbmxldCBjYWNoZWQgPSBnbG9iYWwuX21vbmdvb3NlO1xuaWYgKCFjYWNoZWQpIGNhY2hlZCA9IGdsb2JhbC5fbW9uZ29vc2UgPSB7IGNvbm46IG51bGwsIHByb21pc2U6IG51bGwgfTtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNvbm5lY3REQigpIHtcbiAgaWYgKGNhY2hlZC5jb25uKSByZXR1cm4gY2FjaGVkLmNvbm47XG4gIGlmICghY2FjaGVkLnByb21pc2UpIHtcbiAgICBjYWNoZWQucHJvbWlzZSA9IG1vbmdvb3NlLmNvbm5lY3QoVVJJLCB7IGJ1ZmZlckNvbW1hbmRzOiBmYWxzZSB9KS50aGVuKG0gPT4gbSk7XG4gIH1cbiAgY2FjaGVkLmNvbm4gPSBhd2FpdCBjYWNoZWQucHJvbWlzZTtcbiAgcmV0dXJuIGNhY2hlZC5jb25uO1xufVxuIl0sIm5hbWVzIjpbIm1vbmdvb3NlIiwiVVJJIiwicHJvY2VzcyIsImVudiIsIk1PTkdPREJfVVJJIiwiY2FjaGVkIiwiZ2xvYmFsIiwiX21vbmdvb3NlIiwiY29ubiIsInByb21pc2UiLCJjb25uZWN0REIiLCJjb25uZWN0IiwiYnVmZmVyQ29tbWFuZHMiLCJ0aGVuIiwibSJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./src/lib/db.js\n");

/***/ }),

/***/ "(rsc)/./src/models/User.js":
/*!****************************!*\
  !*** ./src/models/User.js ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! mongoose */ \"mongoose\");\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(mongoose__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var bcryptjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! bcryptjs */ \"(rsc)/./node_modules/bcryptjs/index.js\");\n/* harmony import */ var bcryptjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(bcryptjs__WEBPACK_IMPORTED_MODULE_1__);\n\n\nconst AddressSchema = new (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema)({\n    label: {\n        type: String,\n        default: \"Home\"\n    },\n    fullName: String,\n    line1: String,\n    line2: String,\n    city: String,\n    state: String,\n    zip: String,\n    country: {\n        type: String,\n        default: \"US\"\n    },\n    phone: String,\n    isDefault: {\n        type: Boolean,\n        default: false\n    }\n}, {\n    _id: true\n});\nconst UserSchema = new (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema)({\n    name: {\n        type: String,\n        required: true,\n        trim: true\n    },\n    email: {\n        type: String,\n        required: true,\n        unique: true,\n        lowercase: true,\n        trim: true\n    },\n    password: {\n        type: String,\n        select: false\n    },\n    phone: String,\n    avatar: String,\n    role: {\n        type: String,\n        enum: [\n            \"customer\",\n            \"admin\"\n        ],\n        default: \"customer\"\n    },\n    isVerified: {\n        type: Boolean,\n        default: false\n    },\n    isActive: {\n        type: Boolean,\n        default: true\n    },\n    verifyToken: {\n        type: String,\n        select: false\n    },\n    verifyTokenExpiry: {\n        type: Date,\n        select: false\n    },\n    resetToken: {\n        type: String,\n        select: false\n    },\n    resetTokenExpiry: {\n        type: Date,\n        select: false\n    },\n    addresses: [\n        AddressSchema\n    ],\n    // Push notification subscription\n    pushSubscription: {\n        type: Object,\n        default: null\n    },\n    // Newsletter\n    newsletter: {\n        type: Boolean,\n        default: false\n    }\n}, {\n    timestamps: true\n});\n// Hash password before save\nUserSchema.pre(\"save\", async function(next) {\n    if (!this.isModified(\"password\") || !this.password) return next();\n    this.password = await bcryptjs__WEBPACK_IMPORTED_MODULE_1___default().hash(this.password, 12);\n    next();\n});\nUserSchema.methods.comparePassword = function(candidate) {\n    return bcryptjs__WEBPACK_IMPORTED_MODULE_1___default().compare(candidate, this.password);\n};\nUserSchema.methods.toSafeObject = function() {\n    const obj = this.toObject();\n    delete obj.password;\n    delete obj.verifyToken;\n    delete obj.resetToken;\n    return obj;\n};\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((mongoose__WEBPACK_IMPORTED_MODULE_0___default().models).User || mongoose__WEBPACK_IMPORTED_MODULE_0___default().model(\"User\", UserSchema));\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9zcmMvbW9kZWxzL1VzZXIuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7QUFBZ0M7QUFDRjtBQUU5QixNQUFNRSxnQkFBZ0IsSUFBSUYsd0RBQWUsQ0FBQztJQUN4Q0ksT0FBTztRQUFFQyxNQUFNQztRQUFRQyxTQUFTO0lBQU87SUFDdkNDLFVBQVVGO0lBQ1ZHLE9BQU9IO0lBQ1BJLE9BQU9KO0lBQ1BLLE1BQU1MO0lBQ05NLE9BQU9OO0lBQ1BPLEtBQUtQO0lBQ0xRLFNBQVM7UUFBRVQsTUFBTUM7UUFBUUMsU0FBUztJQUFLO0lBQ3ZDUSxPQUFPVDtJQUNQVSxXQUFXO1FBQUVYLE1BQU1ZO1FBQVNWLFNBQVM7SUFBTTtBQUM3QyxHQUFHO0lBQUVXLEtBQUs7QUFBSztBQUVmLE1BQU1DLGFBQWEsSUFBSW5CLHdEQUFlLENBQUM7SUFDckNvQixNQUFNO1FBQUVmLE1BQU1DO1FBQVFlLFVBQVU7UUFBTUMsTUFBTTtJQUFLO0lBQ2pEQyxPQUFPO1FBQUVsQixNQUFNQztRQUFRZSxVQUFVO1FBQU1HLFFBQVE7UUFBTUMsV0FBVztRQUFNSCxNQUFNO0lBQUs7SUFDakZJLFVBQVU7UUFBRXJCLE1BQU1DO1FBQVFxQixRQUFRO0lBQU07SUFDeENaLE9BQU9UO0lBQ1BzQixRQUFRdEI7SUFDUnVCLE1BQU07UUFBRXhCLE1BQU1DO1FBQVF3QixNQUFNO1lBQUM7WUFBWTtTQUFRO1FBQUV2QixTQUFTO0lBQVc7SUFDdkV3QixZQUFZO1FBQUUxQixNQUFNWTtRQUFTVixTQUFTO0lBQU07SUFDNUN5QixVQUFVO1FBQUUzQixNQUFNWTtRQUFTVixTQUFTO0lBQUs7SUFDekMwQixhQUFhO1FBQUU1QixNQUFNQztRQUFRcUIsUUFBUTtJQUFNO0lBQzNDTyxtQkFBbUI7UUFBRTdCLE1BQU04QjtRQUFNUixRQUFRO0lBQU07SUFDL0NTLFlBQVk7UUFBRS9CLE1BQU1DO1FBQVFxQixRQUFRO0lBQU07SUFDMUNVLGtCQUFrQjtRQUFFaEMsTUFBTThCO1FBQU1SLFFBQVE7SUFBTTtJQUM5Q1csV0FBVztRQUFDcEM7S0FBYztJQUMxQixpQ0FBaUM7SUFDakNxQyxrQkFBa0I7UUFBRWxDLE1BQU1tQztRQUFRakMsU0FBUztJQUFLO0lBQ2hELGFBQWE7SUFDYmtDLFlBQVk7UUFBRXBDLE1BQU1ZO1FBQVNWLFNBQVM7SUFBTTtBQUM5QyxHQUFHO0lBQUVtQyxZQUFZO0FBQUs7QUFFdEIsNEJBQTRCO0FBQzVCdkIsV0FBV3dCLEdBQUcsQ0FBQyxRQUFRLGVBQWdCQyxJQUFJO0lBQ3pDLElBQUksQ0FBQyxJQUFJLENBQUNDLFVBQVUsQ0FBQyxlQUFlLENBQUMsSUFBSSxDQUFDbkIsUUFBUSxFQUFFLE9BQU9rQjtJQUMzRCxJQUFJLENBQUNsQixRQUFRLEdBQUcsTUFBTXpCLG9EQUFXLENBQUMsSUFBSSxDQUFDeUIsUUFBUSxFQUFFO0lBQ2pEa0I7QUFDRjtBQUVBekIsV0FBVzRCLE9BQU8sQ0FBQ0MsZUFBZSxHQUFHLFNBQVVDLFNBQVM7SUFDdEQsT0FBT2hELHVEQUFjLENBQUNnRCxXQUFXLElBQUksQ0FBQ3ZCLFFBQVE7QUFDaEQ7QUFFQVAsV0FBVzRCLE9BQU8sQ0FBQ0ksWUFBWSxHQUFHO0lBQ2hDLE1BQU1DLE1BQU0sSUFBSSxDQUFDQyxRQUFRO0lBQ3pCLE9BQU9ELElBQUkxQixRQUFRO0lBQ25CLE9BQU8wQixJQUFJbkIsV0FBVztJQUN0QixPQUFPbUIsSUFBSWhCLFVBQVU7SUFDckIsT0FBT2dCO0FBQ1Q7QUFFQSxpRUFBZXBELHdEQUFlLENBQUN1RCxJQUFJLElBQUl2RCxxREFBYyxDQUFDLFFBQVFtQixXQUFXQSxFQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbHV4ZXNob3AtdjIvLi9zcmMvbW9kZWxzL1VzZXIuanM/N2QwYiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbW9uZ29vc2UgZnJvbSBcIm1vbmdvb3NlXCI7XG5pbXBvcnQgYmNyeXB0IGZyb20gXCJiY3J5cHRqc1wiO1xuXG5jb25zdCBBZGRyZXNzU2NoZW1hID0gbmV3IG1vbmdvb3NlLlNjaGVtYSh7XG4gIGxhYmVsOiB7IHR5cGU6IFN0cmluZywgZGVmYXVsdDogXCJIb21lXCIgfSxcbiAgZnVsbE5hbWU6IFN0cmluZyxcbiAgbGluZTE6IFN0cmluZyxcbiAgbGluZTI6IFN0cmluZyxcbiAgY2l0eTogU3RyaW5nLFxuICBzdGF0ZTogU3RyaW5nLFxuICB6aXA6IFN0cmluZyxcbiAgY291bnRyeTogeyB0eXBlOiBTdHJpbmcsIGRlZmF1bHQ6IFwiVVNcIiB9LFxuICBwaG9uZTogU3RyaW5nLFxuICBpc0RlZmF1bHQ6IHsgdHlwZTogQm9vbGVhbiwgZGVmYXVsdDogZmFsc2UgfSxcbn0sIHsgX2lkOiB0cnVlIH0pO1xuXG5jb25zdCBVc2VyU2NoZW1hID0gbmV3IG1vbmdvb3NlLlNjaGVtYSh7XG4gIG5hbWU6IHsgdHlwZTogU3RyaW5nLCByZXF1aXJlZDogdHJ1ZSwgdHJpbTogdHJ1ZSB9LFxuICBlbWFpbDogeyB0eXBlOiBTdHJpbmcsIHJlcXVpcmVkOiB0cnVlLCB1bmlxdWU6IHRydWUsIGxvd2VyY2FzZTogdHJ1ZSwgdHJpbTogdHJ1ZSB9LFxuICBwYXNzd29yZDogeyB0eXBlOiBTdHJpbmcsIHNlbGVjdDogZmFsc2UgfSwgLy8gbnVsbCBmb3IgT0F1dGggdXNlcnNcbiAgcGhvbmU6IFN0cmluZyxcbiAgYXZhdGFyOiBTdHJpbmcsXG4gIHJvbGU6IHsgdHlwZTogU3RyaW5nLCBlbnVtOiBbXCJjdXN0b21lclwiLCBcImFkbWluXCJdLCBkZWZhdWx0OiBcImN1c3RvbWVyXCIgfSxcbiAgaXNWZXJpZmllZDogeyB0eXBlOiBCb29sZWFuLCBkZWZhdWx0OiBmYWxzZSB9LFxuICBpc0FjdGl2ZTogeyB0eXBlOiBCb29sZWFuLCBkZWZhdWx0OiB0cnVlIH0sIC8vIHNvZnQtZGVsZXRlXG4gIHZlcmlmeVRva2VuOiB7IHR5cGU6IFN0cmluZywgc2VsZWN0OiBmYWxzZSB9LFxuICB2ZXJpZnlUb2tlbkV4cGlyeTogeyB0eXBlOiBEYXRlLCBzZWxlY3Q6IGZhbHNlIH0sXG4gIHJlc2V0VG9rZW46IHsgdHlwZTogU3RyaW5nLCBzZWxlY3Q6IGZhbHNlIH0sXG4gIHJlc2V0VG9rZW5FeHBpcnk6IHsgdHlwZTogRGF0ZSwgc2VsZWN0OiBmYWxzZSB9LFxuICBhZGRyZXNzZXM6IFtBZGRyZXNzU2NoZW1hXSxcbiAgLy8gUHVzaCBub3RpZmljYXRpb24gc3Vic2NyaXB0aW9uXG4gIHB1c2hTdWJzY3JpcHRpb246IHsgdHlwZTogT2JqZWN0LCBkZWZhdWx0OiBudWxsIH0sXG4gIC8vIE5ld3NsZXR0ZXJcbiAgbmV3c2xldHRlcjogeyB0eXBlOiBCb29sZWFuLCBkZWZhdWx0OiBmYWxzZSB9LFxufSwgeyB0aW1lc3RhbXBzOiB0cnVlIH0pO1xuXG4vLyBIYXNoIHBhc3N3b3JkIGJlZm9yZSBzYXZlXG5Vc2VyU2NoZW1hLnByZShcInNhdmVcIiwgYXN5bmMgZnVuY3Rpb24gKG5leHQpIHtcbiAgaWYgKCF0aGlzLmlzTW9kaWZpZWQoXCJwYXNzd29yZFwiKSB8fCAhdGhpcy5wYXNzd29yZCkgcmV0dXJuIG5leHQoKTtcbiAgdGhpcy5wYXNzd29yZCA9IGF3YWl0IGJjcnlwdC5oYXNoKHRoaXMucGFzc3dvcmQsIDEyKTtcbiAgbmV4dCgpO1xufSk7XG5cblVzZXJTY2hlbWEubWV0aG9kcy5jb21wYXJlUGFzc3dvcmQgPSBmdW5jdGlvbiAoY2FuZGlkYXRlKSB7XG4gIHJldHVybiBiY3J5cHQuY29tcGFyZShjYW5kaWRhdGUsIHRoaXMucGFzc3dvcmQpO1xufTtcblxuVXNlclNjaGVtYS5tZXRob2RzLnRvU2FmZU9iamVjdCA9IGZ1bmN0aW9uICgpIHtcbiAgY29uc3Qgb2JqID0gdGhpcy50b09iamVjdCgpO1xuICBkZWxldGUgb2JqLnBhc3N3b3JkO1xuICBkZWxldGUgb2JqLnZlcmlmeVRva2VuO1xuICBkZWxldGUgb2JqLnJlc2V0VG9rZW47XG4gIHJldHVybiBvYmo7XG59O1xuXG5leHBvcnQgZGVmYXVsdCBtb25nb29zZS5tb2RlbHMuVXNlciB8fCBtb25nb29zZS5tb2RlbChcIlVzZXJcIiwgVXNlclNjaGVtYSk7XG4iXSwibmFtZXMiOlsibW9uZ29vc2UiLCJiY3J5cHQiLCJBZGRyZXNzU2NoZW1hIiwiU2NoZW1hIiwibGFiZWwiLCJ0eXBlIiwiU3RyaW5nIiwiZGVmYXVsdCIsImZ1bGxOYW1lIiwibGluZTEiLCJsaW5lMiIsImNpdHkiLCJzdGF0ZSIsInppcCIsImNvdW50cnkiLCJwaG9uZSIsImlzRGVmYXVsdCIsIkJvb2xlYW4iLCJfaWQiLCJVc2VyU2NoZW1hIiwibmFtZSIsInJlcXVpcmVkIiwidHJpbSIsImVtYWlsIiwidW5pcXVlIiwibG93ZXJjYXNlIiwicGFzc3dvcmQiLCJzZWxlY3QiLCJhdmF0YXIiLCJyb2xlIiwiZW51bSIsImlzVmVyaWZpZWQiLCJpc0FjdGl2ZSIsInZlcmlmeVRva2VuIiwidmVyaWZ5VG9rZW5FeHBpcnkiLCJEYXRlIiwicmVzZXRUb2tlbiIsInJlc2V0VG9rZW5FeHBpcnkiLCJhZGRyZXNzZXMiLCJwdXNoU3Vic2NyaXB0aW9uIiwiT2JqZWN0IiwibmV3c2xldHRlciIsInRpbWVzdGFtcHMiLCJwcmUiLCJuZXh0IiwiaXNNb2RpZmllZCIsImhhc2giLCJtZXRob2RzIiwiY29tcGFyZVBhc3N3b3JkIiwiY2FuZGlkYXRlIiwiY29tcGFyZSIsInRvU2FmZU9iamVjdCIsIm9iaiIsInRvT2JqZWN0IiwibW9kZWxzIiwiVXNlciIsIm1vZGVsIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./src/models/User.js\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/next-auth","vendor-chunks/jose","vendor-chunks/openid-client","vendor-chunks/bcryptjs","vendor-chunks/@babel","vendor-chunks/oauth","vendor-chunks/object-hash","vendor-chunks/preact","vendor-chunks/uuid","vendor-chunks/yallist","vendor-chunks/preact-render-to-string","vendor-chunks/lru-cache","vendor-chunks/cookie","vendor-chunks/oidc-token-hash","vendor-chunks/@panva"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&page=%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fauth%2F%5B...nextauth%5D%2Froute.js&appDir=C%3A%5CUsers%5Csara%5CDesktop%5Citi%204%20months%5Cnext%5Cluxeshop-v2%5Cluxeshop-v2%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Csara%5CDesktop%5Citi%204%20months%5Cnext%5Cluxeshop-v2%5Cluxeshop-v2&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();