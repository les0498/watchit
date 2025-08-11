exports.id = 479;
exports.ids = [479];
exports.modules = {

/***/ 6281:
/***/ ((module) => {

// Exports
module.exports = {
	"starRating": "StarRating_starRating__UuQhc"
};


/***/ }),

/***/ 3005:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({"src":"/_next/static/media/star-filled.5eaafbe5.svg","height":15,"width":16});

/***/ }),

/***/ 5170:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "Z": () => (/* binding */ StarRating)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: ./node_modules/next/image.js
var next_image = __webpack_require__(5675);
var image_default = /*#__PURE__*/__webpack_require__.n(next_image);
;// CONCATENATED MODULE: ./public/star-empty.svg
/* harmony default export */ const star_empty = ({"src":"/_next/static/media/star-empty.f711662f.svg","height":15,"width":16});
// EXTERNAL MODULE: ./public/star-filled.svg
var star_filled = __webpack_require__(3005);
// EXTERNAL MODULE: ./components/StarRating.module.css
var StarRating_module = __webpack_require__(6281);
var StarRating_module_default = /*#__PURE__*/__webpack_require__.n(StarRating_module);
;// CONCATENATED MODULE: ./components/StarRating.js





const RATINGS = [
    1,
    2,
    3,
    4,
    5
];
function StarRating({ value =1  }) {
    return /*#__PURE__*/ jsx_runtime_.jsx("span", {
        className: (StarRating_module_default()).starRating,
        children: RATINGS.map((rating)=>value >= rating ? /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                src: star_filled/* default */.Z,
                alt: "★"
            }, rating) : /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
                src: star_empty,
                alt: "✩"
            }, rating))
    });
}
6;


/***/ }),

/***/ 7072:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9648);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([axios__WEBPACK_IMPORTED_MODULE_0__]);
axios__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];

const instance = axios__WEBPACK_IMPORTED_MODULE_0__["default"].create({
    baseURL: "https://learn.codeit.kr/api/watchit"
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (instance);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ })

};
;