"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/dxf-parser/dist/dxf-parser.js
var require_dxf_parser = __commonJS({
  "node_modules/dxf-parser/dist/dxf-parser.js"(exports2, module2) {
    !(function(e, a) {
      "object" == typeof exports2 && "object" == typeof module2 ? module2.exports = a() : "function" == typeof define && define.amd ? define([], a) : "object" == typeof exports2 ? exports2.DxfParser = a() : e.DxfParser = a();
    })("undefined" != typeof self ? self : exports2, (function() {
      return (() => {
        var e = { 43: function(e2, a2, t2) {
          var r2, n;
          !(function(s, o) {
            "use strict";
            void 0 === (n = "function" == typeof (r2 = function() {
              var e3 = function() {
              }, a3 = "undefined", t3 = typeof window !== a3 && typeof window.navigator !== a3 && /Trident\/|MSIE /.test(window.navigator.userAgent), r3 = ["trace", "debug", "info", "warn", "error"];
              function n2(e4, a4) {
                var t4 = e4[a4];
                if ("function" == typeof t4.bind) return t4.bind(e4);
                try {
                  return Function.prototype.bind.call(t4, e4);
                } catch (a5) {
                  return function() {
                    return Function.prototype.apply.apply(t4, [e4, arguments]);
                  };
                }
              }
              function s2() {
                console.log && (console.log.apply ? console.log.apply(console, arguments) : Function.prototype.apply.apply(console.log, [console, arguments])), console.trace && console.trace();
              }
              function o2(r4) {
                return "debug" === r4 && (r4 = "log"), typeof console !== a3 && ("trace" === r4 && t3 ? s2 : void 0 !== console[r4] ? n2(console, r4) : void 0 !== console.log ? n2(console, "log") : e3);
              }
              function c(a4, t4) {
                for (var n3 = 0; n3 < r3.length; n3++) {
                  var s3 = r3[n3];
                  this[s3] = n3 < a4 ? e3 : this.methodFactory(s3, a4, t4);
                }
                this.log = this.debug;
              }
              function l(e4, t4, r4) {
                return function() {
                  typeof console !== a3 && (c.call(this, t4, r4), this[e4].apply(this, arguments));
                };
              }
              function i(e4, a4, t4) {
                return o2(e4) || l.apply(this, arguments);
              }
              function u(e4, t4, n3) {
                var s3, o3 = this, l2 = "loglevel";
                function u2() {
                  var e5;
                  if (typeof window !== a3 && l2) {
                    try {
                      e5 = window.localStorage[l2];
                    } catch (e6) {
                    }
                    if (typeof e5 === a3) try {
                      var t5 = window.document.cookie, r4 = t5.indexOf(encodeURIComponent(l2) + "=");
                      -1 !== r4 && (e5 = /^([^;]+)/.exec(t5.slice(r4))[1]);
                    } catch (e6) {
                    }
                    return void 0 === o3.levels[e5] && (e5 = void 0), e5;
                  }
                }
                "string" == typeof e4 ? l2 += ":" + e4 : "symbol" == typeof e4 && (l2 = void 0), o3.name = e4, o3.levels = { TRACE: 0, DEBUG: 1, INFO: 2, WARN: 3, ERROR: 4, SILENT: 5 }, o3.methodFactory = n3 || i, o3.getLevel = function() {
                  return s3;
                }, o3.setLevel = function(t5, n4) {
                  if ("string" == typeof t5 && void 0 !== o3.levels[t5.toUpperCase()] && (t5 = o3.levels[t5.toUpperCase()]), !("number" == typeof t5 && t5 >= 0 && t5 <= o3.levels.SILENT)) throw "log.setLevel() called with invalid level: " + t5;
                  if (s3 = t5, false !== n4 && (function(e5) {
                    var t6 = (r3[e5] || "silent").toUpperCase();
                    if (typeof window !== a3 && l2) {
                      try {
                        return void (window.localStorage[l2] = t6);
                      } catch (e6) {
                      }
                      try {
                        window.document.cookie = encodeURIComponent(l2) + "=" + t6 + ";";
                      } catch (e6) {
                      }
                    }
                  })(t5), c.call(o3, t5, e4), typeof console === a3 && t5 < o3.levels.SILENT) return "No console available for logging";
                }, o3.setDefaultLevel = function(e5) {
                  u2() || o3.setLevel(e5, false);
                }, o3.enableAll = function(e5) {
                  o3.setLevel(o3.levels.TRACE, e5);
                }, o3.disableAll = function(e5) {
                  o3.setLevel(o3.levels.SILENT, e5);
                };
                var d2 = u2();
                null == d2 && (d2 = null == t4 ? "WARN" : t4), o3.setLevel(d2, false);
              }
              var d = new u(), v = {};
              d.getLogger = function(e4) {
                if ("symbol" != typeof e4 && "string" != typeof e4 || "" === e4) throw new TypeError("You must supply a name when creating a logger.");
                var a4 = v[e4];
                return a4 || (a4 = v[e4] = new u(e4, d.getLevel(), d.methodFactory)), a4;
              };
              var b = typeof window !== a3 ? window.log : void 0;
              return d.noConflict = function() {
                return typeof window !== a3 && window.log === d && (window.log = b), d;
              }, d.getLoggers = function() {
                return v;
              }, d.default = d, d;
            }) ? r2.call(a2, t2, a2, e2) : r2) || (e2.exports = n);
          })();
        } }, a = {};
        function t(r2) {
          var n = a[r2];
          if (void 0 !== n) return n.exports;
          var s = a[r2] = { exports: {} };
          return e[r2].call(s.exports, s, s.exports, t), s.exports;
        }
        t.n = (e2) => {
          var a2 = e2 && e2.__esModule ? () => e2.default : () => e2;
          return t.d(a2, { a: a2 }), a2;
        }, t.d = (e2, a2) => {
          for (var r2 in a2) t.o(a2, r2) && !t.o(e2, r2) && Object.defineProperty(e2, r2, { enumerable: true, get: a2[r2] });
        }, t.o = (e2, a2) => Object.prototype.hasOwnProperty.call(e2, a2);
        var r = {};
        return (() => {
          "use strict";
          t.d(r, { DxfParser: () => T });
          class e2 {
            constructor(e3) {
              this._pointer = 0, this._eof = false, this._data = e3;
            }
            next() {
              if (!this.hasNext()) throw this._eof ? new Error("Cannot call 'next' after EOF group has been read") : new Error("Unexpected end of input: EOF group not read before end of file. Ended on code " + this._data[this._pointer]);
              const e3 = { code: parseInt(this._data[this._pointer]) };
              return this._pointer++, e3.value = a2(e3.code, this._data[this._pointer].trim()), this._pointer++, 0 === e3.code && "EOF" === e3.value && (this._eof = true), this.lastReadGroup = e3, e3;
            }
            peek() {
              if (!this.hasNext()) throw this._eof ? new Error("Cannot call 'next' after EOF group has been read") : new Error("Unexpected end of input: EOF group not read before end of file. Ended on code " + this._data[this._pointer]);
              const e3 = { code: parseInt(this._data[this._pointer]) };
              return e3.value = a2(e3.code, this._data[this._pointer + 1].trim()), e3;
            }
            rewind(e3 = 1) {
              this._pointer = this._pointer - 2 * e3;
            }
            hasNext() {
              return !(this._eof || this._pointer > this._data.length - 2);
            }
            isEOF() {
              return this._eof;
            }
          }
          function a2(e3, a3) {
            return e3 <= 9 ? a3 : e3 >= 10 && e3 <= 59 ? parseFloat(a3) : e3 >= 60 && e3 <= 99 ? parseInt(a3) : e3 >= 100 && e3 <= 109 ? a3 : e3 >= 110 && e3 <= 149 ? parseFloat(a3) : e3 >= 160 && e3 <= 179 ? parseInt(a3) : e3 >= 210 && e3 <= 239 ? parseFloat(a3) : e3 >= 270 && e3 <= 289 ? parseInt(a3) : e3 >= 290 && e3 <= 299 ? (function(e4) {
              if ("0" === e4) return false;
              if ("1" === e4) return true;
              throw TypeError("String '" + e4 + "' cannot be cast to Boolean type");
            })(a3) : e3 >= 300 && e3 <= 369 ? a3 : e3 >= 370 && e3 <= 389 ? parseInt(a3) : e3 >= 390 && e3 <= 399 ? a3 : e3 >= 400 && e3 <= 409 ? parseInt(a3) : e3 >= 410 && e3 <= 419 ? a3 : e3 >= 420 && e3 <= 429 ? parseInt(a3) : e3 >= 430 && e3 <= 439 ? a3 : e3 >= 440 && e3 <= 459 ? parseInt(a3) : e3 >= 460 && e3 <= 469 ? parseFloat(a3) : e3 >= 470 && e3 <= 481 || 999 === e3 || e3 >= 1e3 && e3 <= 1009 ? a3 : e3 >= 1010 && e3 <= 1059 ? parseFloat(a3) : e3 >= 1060 && e3 <= 1071 ? parseInt(a3) : (console.log("WARNING: Group code does not have a defined type: %j", { code: e3, value: a3 }), a3);
          }
          const n = [0, 16711680, 16776960, 65280, 65535, 255, 16711935, 16777215, 8421504, 12632256, 16711680, 16744319, 13369344, 13395558, 10027008, 10046540, 8323072, 8339263, 4980736, 4990502, 16727808, 16752511, 13382400, 13401958, 10036736, 10051404, 8331008, 8343359, 4985600, 4992806, 16744192, 16760703, 13395456, 13408614, 10046464, 10056268, 8339200, 8347455, 4990464, 4995366, 16760576, 16768895, 13408512, 13415014, 10056192, 10061132, 8347392, 8351551, 4995328, 4997670, 16776960, 16777087, 13421568, 13421670, 10000384, 10000460, 8355584, 8355647, 5000192, 5000230, 12582656, 14679935, 10079232, 11717734, 7510016, 8755276, 6258432, 7307071, 3755008, 4344870, 8388352, 12582783, 6736896, 10079334, 5019648, 7510092, 4161280, 6258495, 2509824, 3755046, 4194048, 10485631, 3394560, 8375398, 2529280, 6264908, 2064128, 5209919, 1264640, 3099686, 65280, 8388479, 52224, 6736998, 38912, 5019724, 32512, 4161343, 19456, 2509862, 65343, 8388511, 52275, 6737023, 38950, 5019743, 32543, 4161359, 19475, 2509871, 65407, 8388543, 52326, 6737049, 38988, 5019762, 32575, 4161375, 19494, 2509881, 65471, 8388575, 52377, 6737074, 39026, 5019781, 32607, 4161391, 19513, 2509890, 65535, 8388607, 52428, 6737100, 39064, 5019800, 32639, 4161407, 19532, 2509900, 49151, 8380415, 39372, 6730444, 29336, 5014936, 24447, 4157311, 14668, 2507340, 32767, 8372223, 26316, 6724044, 19608, 5010072, 16255, 4153215, 9804, 2505036, 16383, 8364031, 13260, 6717388, 9880, 5005208, 8063, 4149119, 4940, 2502476, 255, 8355839, 204, 6710988, 152, 5000344, 127, 4145023, 76, 2500172, 4129023, 10452991, 3342540, 8349388, 2490520, 6245528, 2031743, 5193599, 1245260, 3089996, 8323327, 12550143, 6684876, 10053324, 4980888, 7490712, 4128895, 6242175, 2490444, 3745356, 12517631, 14647295, 10027212, 11691724, 7471256, 8735896, 6226047, 7290751, 3735628, 4335180, 16711935, 16744447, 13369548, 13395660, 9961624, 9981080, 8323199, 8339327, 4980812, 4990540, 16711871, 16744415, 13369497, 13395634, 9961586, 9981061, 8323167, 8339311, 4980793, 4990530, 16711807, 16744383, 13369446, 13395609, 9961548, 9981042, 8323135, 8339295, 4980774, 4990521, 16711743, 16744351, 13369395, 13395583, 9961510, 9981023, 8323103, 8339279, 4980755, 4990511, 3355443, 5987163, 8684676, 11382189, 14079702, 16777215];
          function s(e3) {
            const a3 = {};
            e3.rewind();
            let t2 = e3.next(), r2 = t2.code;
            if (a3.x = t2.value, r2 += 10, t2 = e3.next(), t2.code != r2) throw new Error("Expected code for point value to be " + r2 + " but got " + t2.code + ".");
            return a3.y = t2.value, r2 += 10, t2 = e3.next(), t2.code != r2 ? (e3.rewind(), a3) : (a3.z = t2.value, a3);
          }
          function o(e3, a3, t2) {
            switch (a3.code) {
              case 0:
                e3.type = a3.value;
                break;
              case 5:
                e3.handle = a3.value;
                break;
              case 6:
                e3.lineType = a3.value;
                break;
              case 8:
                e3.layer = a3.value;
                break;
              case 48:
                e3.lineTypeScale = a3.value;
                break;
              case 60:
                e3.visible = 0 === a3.value;
                break;
              case 62:
                e3.colorIndex = a3.value, e3.color = (r2 = Math.abs(a3.value), n[r2]);
                break;
              case 67:
                e3.inPaperSpace = 0 !== a3.value;
                break;
              case 100:
                break;
              case 101:
                for (; 0 != a3.code; ) a3 = t2.next();
                t2.rewind();
                break;
              case 330:
                e3.ownerHandle = a3.value;
                break;
              case 347:
                e3.materialObjectHandle = a3.value;
                break;
              case 370:
                e3.lineweight = a3.value;
                break;
              case 420:
                e3.color = a3.value;
                break;
              case 1e3:
                e3.extendedData = e3.extendedData || {}, e3.extendedData.customStrings = e3.extendedData.customStrings || [], e3.extendedData.customStrings.push(a3.value);
                break;
              case 1001:
                e3.extendedData = e3.extendedData || {}, e3.extendedData.applicationName = a3.value;
                break;
              default:
                return false;
            }
            var r2;
            return true;
          }
          class c {
            constructor() {
              this.ForEntityName = "3DFACE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value, vertices: [] };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 70:
                    t2.shape = 1 == (1 & a3.value), t2.hasContinuousLinetypePattern = 128 == (128 & a3.value);
                    break;
                  case 10:
                    t2.vertices = l(e3, a3), a3 = e3.lastReadGroup;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          function l(e3, a3) {
            var t2 = [], r2 = false, n2 = false;
            for (let o2 = 0; o2 <= 4; o2++) {
              for (var s2 = {}; !e3.isEOF() && 0 !== a3.code && !n2; ) {
                switch (a3.code) {
                  case 10:
                  case 11:
                  case 12:
                  case 13:
                    if (r2) {
                      n2 = true;
                      continue;
                    }
                    s2.x = a3.value, r2 = true;
                    break;
                  case 20:
                  case 21:
                  case 22:
                  case 23:
                    s2.y = a3.value;
                    break;
                  case 30:
                  case 31:
                  case 32:
                  case 33:
                    s2.z = a3.value;
                    break;
                  default:
                    return t2;
                }
                a3 = e3.next();
              }
              t2.push(s2), r2 = false, n2 = false;
            }
            return e3.rewind(), t2;
          }
          class i {
            constructor() {
              this.ForEntityName = "ARC";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.center = s(e3);
                    break;
                  case 40:
                    t2.radius = a3.value;
                    break;
                  case 50:
                    t2.startAngle = Math.PI / 180 * a3.value;
                    break;
                  case 51:
                    t2.endAngle = Math.PI / 180 * a3.value, t2.angleLength = t2.endAngle - t2.startAngle;
                    break;
                  case 210:
                    t2.extrusionDirectionX = a3.value;
                    break;
                  case 220:
                    t2.extrusionDirectionY = a3.value;
                    break;
                  case 230:
                    t2.extrusionDirectionZ = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class u {
            constructor() {
              this.ForEntityName = "ATTDEF";
            }
            parseEntity(e3, a3) {
              var t2 = { type: a3.value, scale: 1, textStyle: "STANDARD" };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 1:
                    t2.text = a3.value;
                    break;
                  case 2:
                    t2.tag = a3.value;
                    break;
                  case 3:
                    t2.prompt = a3.value;
                    break;
                  case 7:
                    t2.textStyle = a3.value;
                    break;
                  case 10:
                    t2.startPoint = s(e3);
                    break;
                  case 11:
                    t2.endPoint = s(e3);
                    break;
                  case 39:
                    t2.thickness = a3.value;
                    break;
                  case 40:
                    t2.textHeight = a3.value;
                    break;
                  case 41:
                    t2.scale = a3.value;
                    break;
                  case 50:
                    t2.rotation = a3.value;
                    break;
                  case 51:
                    t2.obliqueAngle = a3.value;
                    break;
                  case 70:
                    t2.invisible = !!(1 & a3.value), t2.constant = !!(2 & a3.value), t2.verificationRequired = !!(4 & a3.value), t2.preset = !!(8 & a3.value);
                    break;
                  case 71:
                    t2.backwards = !!(2 & a3.value), t2.mirrored = !!(4 & a3.value);
                    break;
                  case 72:
                    t2.horizontalJustification = a3.value;
                    break;
                  case 73:
                    t2.fieldLength = a3.value;
                    break;
                  case 74:
                    t2.verticalJustification = a3.value;
                    break;
                  case 100:
                    break;
                  case 210:
                    t2.extrusionDirectionX = a3.value;
                    break;
                  case 220:
                    t2.extrusionDirectionY = a3.value;
                    break;
                  case 230:
                    t2.extrusionDirectionZ = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class d {
            constructor() {
              this.ForEntityName = "CIRCLE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.center = s(e3);
                    break;
                  case 40:
                    t2.radius = a3.value;
                    break;
                  case 50:
                    t2.startAngle = Math.PI / 180 * a3.value;
                    break;
                  case 51:
                    const r2 = Math.PI / 180 * a3.value;
                    r2 < t2.startAngle ? t2.angleLength = r2 + 2 * Math.PI - t2.startAngle : t2.angleLength = r2 - t2.startAngle, t2.endAngle = r2;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class v {
            constructor() {
              this.ForEntityName = "DIMENSION";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 2:
                    t2.block = a3.value;
                    break;
                  case 10:
                    t2.anchorPoint = s(e3);
                    break;
                  case 11:
                    t2.middleOfText = s(e3);
                    break;
                  case 12:
                    t2.insertionPoint = s(e3);
                    break;
                  case 13:
                    t2.linearOrAngularPoint1 = s(e3);
                    break;
                  case 14:
                    t2.linearOrAngularPoint2 = s(e3);
                    break;
                  case 15:
                    t2.diameterOrRadiusPoint = s(e3);
                    break;
                  case 16:
                    t2.arcPoint = s(e3);
                    break;
                  case 70:
                    t2.dimensionType = a3.value;
                    break;
                  case 71:
                    t2.attachmentPoint = a3.value;
                    break;
                  case 42:
                    t2.actualMeasurement = a3.value;
                    break;
                  case 1:
                    t2.text = a3.value;
                    break;
                  case 50:
                    t2.angle = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class b {
            constructor() {
              this.ForEntityName = "ELLIPSE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.center = s(e3);
                    break;
                  case 11:
                    t2.majorAxisEndPoint = s(e3);
                    break;
                  case 40:
                    t2.axisRatio = a3.value;
                    break;
                  case 41:
                    t2.startAngle = a3.value;
                    break;
                  case 42:
                    t2.endAngle = a3.value;
                    break;
                  case 2:
                    t2.name = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class p {
            constructor() {
              this.ForEntityName = "INSERT";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 2:
                    t2.name = a3.value;
                    break;
                  case 41:
                    t2.xScale = a3.value;
                    break;
                  case 42:
                    t2.yScale = a3.value;
                    break;
                  case 43:
                    t2.zScale = a3.value;
                    break;
                  case 10:
                    t2.position = s(e3);
                    break;
                  case 50:
                    t2.rotation = a3.value;
                    break;
                  case 70:
                    t2.columnCount = a3.value;
                    break;
                  case 71:
                    t2.rowCount = a3.value;
                    break;
                  case 44:
                    t2.columnSpacing = a3.value;
                    break;
                  case 45:
                    t2.rowSpacing = a3.value;
                    break;
                  case 210:
                    t2.extrusionDirection = s(e3);
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class f {
            constructor() {
              this.ForEntityName = "LINE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value, vertices: [] };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.vertices.unshift(s(e3));
                    break;
                  case 11:
                    t2.vertices.push(s(e3));
                    break;
                  case 210:
                    t2.extrusionDirection = s(e3);
                    break;
                  case 100:
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class k {
            constructor() {
              this.ForEntityName = "LWPOLYLINE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value, vertices: [] };
              let r2 = 0;
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 38:
                    t2.elevation = a3.value;
                    break;
                  case 39:
                    t2.depth = a3.value;
                    break;
                  case 70:
                    t2.shape = 1 == (1 & a3.value), t2.hasContinuousLinetypePattern = 128 == (128 & a3.value);
                    break;
                  case 90:
                    r2 = a3.value;
                    break;
                  case 10:
                    t2.vertices = x(r2, e3);
                    break;
                  case 43:
                    0 !== a3.value && (t2.width = a3.value);
                    break;
                  case 210:
                    t2.extrusionDirectionX = a3.value;
                    break;
                  case 220:
                    t2.extrusionDirectionY = a3.value;
                    break;
                  case 230:
                    t2.extrusionDirectionZ = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          function x(e3, a3) {
            if (!e3 || e3 <= 0) throw Error("n must be greater than 0 verticies");
            const t2 = [];
            let r2 = false, n2 = false, s2 = a3.lastReadGroup;
            for (let o2 = 0; o2 < e3; o2++) {
              const e4 = {};
              for (; !a3.isEOF() && 0 !== s2.code && !n2; ) {
                switch (s2.code) {
                  case 10:
                    if (r2) {
                      n2 = true;
                      continue;
                    }
                    e4.x = s2.value, r2 = true;
                    break;
                  case 20:
                    e4.y = s2.value;
                    break;
                  case 30:
                    e4.z = s2.value;
                    break;
                  case 40:
                    e4.startWidth = s2.value;
                    break;
                  case 41:
                    e4.endWidth = s2.value;
                    break;
                  case 42:
                    0 != s2.value && (e4.bulge = s2.value);
                    break;
                  default:
                    return a3.rewind(), r2 && t2.push(e4), a3.rewind(), t2;
                }
                s2 = a3.next();
              }
              t2.push(e4), r2 = false, n2 = false;
            }
            return a3.rewind(), t2;
          }
          class h {
            constructor() {
              this.ForEntityName = "MTEXT";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 3:
                  case 1:
                    t2.text ? t2.text += a3.value : t2.text = a3.value;
                    break;
                  case 10:
                    t2.position = s(e3);
                    break;
                  case 11:
                    t2.directionVector = s(e3);
                    break;
                  case 40:
                    t2.height = a3.value;
                    break;
                  case 41:
                    t2.width = a3.value;
                    break;
                  case 50:
                    t2.rotation = a3.value;
                    break;
                  case 71:
                    t2.attachmentPoint = a3.value;
                    break;
                  case 72:
                    t2.drawingDirection = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class y {
            constructor() {
              this.ForEntityName = "POINT";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.position = s(e3);
                    break;
                  case 39:
                    t2.thickness = a3.value;
                    break;
                  case 210:
                    t2.extrusionDirection = s(e3);
                    break;
                  case 100:
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class g {
            constructor() {
              this.ForEntityName = "VERTEX";
            }
            parseEntity(e3, a3) {
              var t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.x = a3.value;
                    break;
                  case 20:
                    t2.y = a3.value;
                    break;
                  case 30:
                    t2.z = a3.value;
                    break;
                  case 40:
                  case 41:
                    break;
                  case 42:
                    0 != a3.value && (t2.bulge = a3.value);
                    break;
                  case 70:
                    t2.curveFittingVertex = 0 != (1 & a3.value), t2.curveFitTangent = 0 != (2 & a3.value), t2.splineVertex = 0 != (8 & a3.value), t2.splineControlPoint = 0 != (16 & a3.value), t2.threeDPolylineVertex = 0 != (32 & a3.value), t2.threeDPolylineMesh = 0 != (64 & a3.value), t2.polyfaceMeshVertex = 0 != (128 & a3.value);
                    break;
                  case 50:
                    break;
                  case 71:
                    t2.faceA = a3.value;
                    break;
                  case 72:
                    t2.faceB = a3.value;
                    break;
                  case 73:
                    t2.faceC = a3.value;
                    break;
                  case 74:
                    t2.faceD = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class E {
            constructor() {
              this.ForEntityName = "POLYLINE";
            }
            parseEntity(e3, a3) {
              var t2 = { type: a3.value, vertices: [] };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                  case 20:
                  case 30:
                    break;
                  case 39:
                    t2.thickness = a3.value;
                    break;
                  case 40:
                  case 41:
                    break;
                  case 70:
                    t2.shape = 0 != (1 & a3.value), t2.includesCurveFitVertices = 0 != (2 & a3.value), t2.includesSplineFitVertices = 0 != (4 & a3.value), t2.is3dPolyline = 0 != (8 & a3.value), t2.is3dPolygonMesh = 0 != (16 & a3.value), t2.is3dPolygonMeshClosed = 0 != (32 & a3.value), t2.isPolyfaceMesh = 0 != (64 & a3.value), t2.hasContinuousLinetypePattern = 0 != (128 & a3.value);
                    break;
                  case 71:
                  case 72:
                  case 73:
                  case 74:
                  case 75:
                    break;
                  case 210:
                    t2.extrusionDirection = s(e3);
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2.vertices = (function(e4, a4) {
                const t3 = new g(), r2 = [];
                for (; !e4.isEOF(); ) if (0 === a4.code) {
                  if ("VERTEX" === a4.value) r2.push(t3.parseEntity(e4, a4)), a4 = e4.lastReadGroup;
                  else if ("SEQEND" === a4.value) {
                    w(e4, a4);
                    break;
                  }
                }
                return r2;
              })(e3, a3), t2;
            }
          }
          function w(e3, a3) {
            const t2 = { type: a3.value };
            for (a3 = e3.next(); !e3.isEOF() && 0 != a3.code; ) o(t2, a3, e3), a3 = e3.next();
            return t2;
          }
          class m {
            constructor() {
              this.ForEntityName = "SOLID";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value, points: [] };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.points[0] = s(e3);
                    break;
                  case 11:
                    t2.points[1] = s(e3);
                    break;
                  case 12:
                    t2.points[2] = s(e3);
                    break;
                  case 13:
                    t2.points[3] = s(e3);
                    break;
                  case 210:
                    t2.extrusionDirection = s(e3);
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class F {
            constructor() {
              this.ForEntityName = "SPLINE";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.controlPoints || (t2.controlPoints = []), t2.controlPoints.push(s(e3));
                    break;
                  case 11:
                    t2.fitPoints || (t2.fitPoints = []), t2.fitPoints.push(s(e3));
                    break;
                  case 12:
                    t2.startTangent = s(e3);
                    break;
                  case 13:
                    t2.endTangent = s(e3);
                    break;
                  case 40:
                    t2.knotValues || (t2.knotValues = []), t2.knotValues.push(a3.value);
                    break;
                  case 70:
                    0 != (1 & a3.value) && (t2.closed = true), 0 != (2 & a3.value) && (t2.periodic = true), 0 != (4 & a3.value) && (t2.rational = true), 0 != (8 & a3.value) && (t2.planar = true), 0 != (16 & a3.value) && (t2.planar = true, t2.linear = true);
                    break;
                  case 71:
                    t2.degreeOfSplineCurve = a3.value;
                    break;
                  case 72:
                    t2.numberOfKnots = a3.value;
                    break;
                  case 73:
                    t2.numberOfControlPoints = a3.value;
                    break;
                  case 74:
                    t2.numberOfFitPoints = a3.value;
                    break;
                  case 210:
                    t2.normalVector = s(e3);
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          class P {
            constructor() {
              this.ForEntityName = "TEXT";
            }
            parseEntity(e3, a3) {
              const t2 = { type: a3.value };
              for (a3 = e3.next(); !e3.isEOF() && 0 !== a3.code; ) {
                switch (a3.code) {
                  case 10:
                    t2.startPoint = s(e3);
                    break;
                  case 11:
                    t2.endPoint = s(e3);
                    break;
                  case 40:
                    t2.textHeight = a3.value;
                    break;
                  case 41:
                    t2.xScale = a3.value;
                    break;
                  case 50:
                    t2.rotation = a3.value;
                    break;
                  case 1:
                    t2.text = a3.value;
                    break;
                  case 72:
                    t2.halign = a3.value;
                    break;
                  case 73:
                    t2.valign = a3.value;
                    break;
                  default:
                    o(t2, a3, e3);
                }
                a3 = e3.next();
              }
              return t2;
            }
          }
          var N = t(43), O = t.n(N);
          O().setLevel("error");
          class T {
            constructor() {
              var e3;
              this._entityHandlers = {}, (e3 = this).registerEntityHandler(c), e3.registerEntityHandler(i), e3.registerEntityHandler(u), e3.registerEntityHandler(d), e3.registerEntityHandler(v), e3.registerEntityHandler(b), e3.registerEntityHandler(p), e3.registerEntityHandler(f), e3.registerEntityHandler(k), e3.registerEntityHandler(h), e3.registerEntityHandler(y), e3.registerEntityHandler(E), e3.registerEntityHandler(m), e3.registerEntityHandler(F), e3.registerEntityHandler(P);
            }
            parse(e3) {
              return "string" == typeof e3 ? this._parse(e3) : (console.error("Cannot read dxf source of type `" + typeof e3), null);
            }
            registerEntityHandler(e3) {
              const a3 = new e3();
              this._entityHandlers[a3.ForEntityName] = a3;
            }
            parseSync(e3) {
              return this.parse(e3);
            }
            parseStream(e3) {
              let a3 = "";
              const t2 = this;
              return new Promise(((r2, n2) => {
                e3.on("data", ((e4) => {
                  a3 += e4;
                })), e3.on("end", (() => {
                  try {
                    r2(t2._parse(a3));
                  } catch (e4) {
                    n2(e4);
                  }
                })), e3.on("error", ((e4) => {
                  n2(e4);
                }));
              }));
            }
            _parse(a3) {
              const t2 = {};
              let r2 = 0;
              const s2 = a3.split(/\r\n|\r|\n/g), o2 = new e2(s2);
              if (!o2.hasNext()) throw Error("Empty file");
              const c2 = this;
              let l2;
              function i2() {
                let e3 = null, a4 = null;
                const t3 = {};
                for (l2 = o2.next(); ; ) {
                  if (L(l2, 0, "ENDSEC")) {
                    e3 && (t3[e3] = a4);
                    break;
                  }
                  9 === l2.code ? (e3 && (t3[e3] = a4), e3 = l2.value) : 10 === l2.code ? a4 = { x: l2.value } : 20 === l2.code ? a4.y = l2.value : 30 === l2.code ? a4.z = l2.value : a4 = l2.value, l2 = o2.next();
                }
                return l2 = o2.next(), t3;
              }
              function u2() {
                const e3 = {};
                for (l2 = o2.next(); "EOF" !== l2.value && !L(l2, 0, "ENDSEC"); ) if (L(l2, 0, "BLOCK")) {
                  O().debug("block {");
                  const a4 = d2();
                  O().debug("}"), h2(a4), a4.name ? e3[a4.name] = a4 : O().error('block with handle "' + a4.handle + '" is missing a name.');
                } else S(l2), l2 = o2.next();
                return e3;
              }
              function d2() {
                const e3 = {};
                for (l2 = o2.next(); "EOF" !== l2.value; ) {
                  switch (l2.code) {
                    case 1:
                      e3.xrefPath = l2.value, l2 = o2.next();
                      break;
                    case 2:
                      e3.name = l2.value, l2 = o2.next();
                      break;
                    case 3:
                      e3.name2 = l2.value, l2 = o2.next();
                      break;
                    case 5:
                      e3.handle = l2.value, l2 = o2.next();
                      break;
                    case 8:
                      e3.layer = l2.value, l2 = o2.next();
                      break;
                    case 10:
                      e3.position = x2(l2), l2 = o2.next();
                      break;
                    case 67:
                      e3.paperSpace = !(!l2.value || 1 != l2.value), l2 = o2.next();
                      break;
                    case 70:
                      0 != l2.value && (e3.type = l2.value), l2 = o2.next();
                      break;
                    case 100:
                      l2 = o2.next();
                      break;
                    case 330:
                      e3.ownerHandle = l2.value, l2 = o2.next();
                      break;
                    case 0:
                      if ("ENDBLK" == l2.value) break;
                      e3.entities = k2(true);
                      break;
                    default:
                      S(l2), l2 = o2.next();
                  }
                  if (L(l2, 0, "ENDBLK")) {
                    l2 = o2.next();
                    break;
                  }
                }
                return e3;
              }
              function v2() {
                const e3 = {};
                for (l2 = o2.next(); "EOF" !== l2.value && !L(l2, 0, "ENDSEC"); ) L(l2, 0, "TABLE") ? (l2 = o2.next(), f2[l2.value] ? (O().debug(l2.value + " Table {"), e3[f2[l2.value].tableName] = p2(l2), O().debug("}")) : O().debug("Unhandled Table " + l2.value)) : l2 = o2.next();
                return l2 = o2.next(), e3;
              }
              const b2 = "ENDTAB";
              function p2(e3) {
                const a4 = f2[e3.value], t3 = {};
                let r3 = 0;
                for (l2 = o2.next(); !L(l2, 0, b2); ) switch (l2.code) {
                  case 5:
                    t3.handle = l2.value, l2 = o2.next();
                    break;
                  case 330:
                    t3.ownerHandle = l2.value, l2 = o2.next();
                    break;
                  case 100:
                    "AcDbSymbolTable" === l2.value || S(l2), l2 = o2.next();
                    break;
                  case 70:
                    r3 = l2.value, l2 = o2.next();
                    break;
                  case 0:
                    l2.value === a4.dxfSymbolName ? t3[a4.tableRecordsProperty] = a4.parseTableRecords() : (S(l2), l2 = o2.next());
                    break;
                  default:
                    S(l2), l2 = o2.next();
                }
                const n2 = t3[a4.tableRecordsProperty];
                if (n2) {
                  let e4 = n2.constructor === Array ? n2.length : "object" == typeof n2 ? Object.keys(n2).length : void 0;
                  r3 !== e4 && O().warn("Parsed " + e4 + " " + a4.dxfSymbolName + "'s but expected " + r3);
                }
                return l2 = o2.next(), t3;
              }
              const f2 = { VPORT: { tableRecordsProperty: "viewPorts", tableName: "viewPort", dxfSymbolName: "VPORT", parseTableRecords: function() {
                const e3 = [];
                let a4 = {};
                for (O().debug("ViewPort {"), l2 = o2.next(); !L(l2, 0, b2); ) switch (l2.code) {
                  case 2:
                    a4.name = l2.value, l2 = o2.next();
                    break;
                  case 10:
                    a4.lowerLeftCorner = x2(l2), l2 = o2.next();
                    break;
                  case 11:
                    a4.upperRightCorner = x2(l2), l2 = o2.next();
                    break;
                  case 12:
                    a4.center = x2(l2), l2 = o2.next();
                    break;
                  case 13:
                    a4.snapBasePoint = x2(l2), l2 = o2.next();
                    break;
                  case 14:
                    a4.snapSpacing = x2(l2), l2 = o2.next();
                    break;
                  case 15:
                    a4.gridSpacing = x2(l2), l2 = o2.next();
                    break;
                  case 16:
                    a4.viewDirectionFromTarget = x2(l2), l2 = o2.next();
                    break;
                  case 17:
                    a4.viewTarget = x2(l2), l2 = o2.next();
                    break;
                  case 42:
                    a4.lensLength = l2.value, l2 = o2.next();
                    break;
                  case 43:
                    a4.frontClippingPlane = l2.value, l2 = o2.next();
                    break;
                  case 44:
                    a4.backClippingPlane = l2.value, l2 = o2.next();
                    break;
                  case 45:
                    a4.viewHeight = l2.value, l2 = o2.next();
                    break;
                  case 50:
                    a4.snapRotationAngle = l2.value, l2 = o2.next();
                    break;
                  case 51:
                    a4.viewTwistAngle = l2.value, l2 = o2.next();
                    break;
                  case 79:
                    a4.orthographicType = l2.value, l2 = o2.next();
                    break;
                  case 110:
                    a4.ucsOrigin = x2(l2), l2 = o2.next();
                    break;
                  case 111:
                    a4.ucsXAxis = x2(l2), l2 = o2.next();
                    break;
                  case 112:
                    a4.ucsYAxis = x2(l2), l2 = o2.next();
                    break;
                  case 110:
                    a4.ucsOrigin = x2(l2), l2 = o2.next();
                    break;
                  case 281:
                    a4.renderMode = l2.value, l2 = o2.next();
                    break;
                  case 281:
                    a4.defaultLightingType = l2.value, l2 = o2.next();
                    break;
                  case 292:
                    a4.defaultLightingOn = l2.value, l2 = o2.next();
                    break;
                  case 330:
                    a4.ownerHandle = l2.value, l2 = o2.next();
                    break;
                  case 63:
                  case 421:
                  case 431:
                    a4.ambientColor = l2.value, l2 = o2.next();
                    break;
                  case 0:
                    "VPORT" === l2.value && (O().debug("}"), e3.push(a4), O().debug("ViewPort {"), a4 = {}, l2 = o2.next());
                    break;
                  default:
                    S(l2), l2 = o2.next();
                }
                return O().debug("}"), e3.push(a4), e3;
              } }, LTYPE: { tableRecordsProperty: "lineTypes", tableName: "lineType", dxfSymbolName: "LTYPE", parseTableRecords: function() {
                const e3 = {};
                let a4, t3 = {}, r3 = 0;
                for (O().debug("LType {"), l2 = o2.next(); !L(l2, 0, "ENDTAB"); ) switch (l2.code) {
                  case 2:
                    t3.name = l2.value, a4 = l2.value, l2 = o2.next();
                    break;
                  case 3:
                    t3.description = l2.value, l2 = o2.next();
                    break;
                  case 73:
                    r3 = l2.value, r3 > 0 && (t3.pattern = []), l2 = o2.next();
                    break;
                  case 40:
                    t3.patternLength = l2.value, l2 = o2.next();
                    break;
                  case 49:
                    t3.pattern.push(l2.value), l2 = o2.next();
                    break;
                  case 0:
                    O().debug("}"), r3 > 0 && r3 !== t3.pattern.length && O().warn("lengths do not match on LTYPE pattern"), e3[a4] = t3, t3 = {}, O().debug("LType {"), l2 = o2.next();
                    break;
                  default:
                    l2 = o2.next();
                }
                return O().debug("}"), e3[a4] = t3, e3;
              } }, LAYER: { tableRecordsProperty: "layers", tableName: "layer", dxfSymbolName: "LAYER", parseTableRecords: function() {
                const e3 = {};
                let a4, t3 = {};
                for (O().debug("Layer {"), l2 = o2.next(); !L(l2, 0, "ENDTAB"); ) switch (l2.code) {
                  case 2:
                    t3.name = l2.value, a4 = l2.value, l2 = o2.next();
                    break;
                  case 62:
                    t3.visible = l2.value >= 0, t3.colorIndex = Math.abs(l2.value), t3.color = (r3 = t3.colorIndex, n[r3]), l2 = o2.next();
                    break;
                  case 70:
                    t3.frozen = 0 != (1 & l2.value) || 0 != (2 & l2.value), l2 = o2.next();
                    break;
                  case 0:
                    "LAYER" === l2.value && (O().debug("}"), e3[a4] = t3, O().debug("Layer {"), t3 = {}, a4 = void 0, l2 = o2.next());
                    break;
                  default:
                    S(l2), l2 = o2.next();
                }
                var r3;
                return O().debug("}"), e3[a4] = t3, e3;
              } } };
              function k2(e3) {
                const a4 = [], t3 = e3 ? "ENDBLK" : "ENDSEC";
                for (e3 || (l2 = o2.next()); ; ) if (0 === l2.code) {
                  if (l2.value === t3) break;
                  const e4 = c2._entityHandlers[l2.value];
                  if (null == e4) {
                    O().warn("Unhandled entity " + l2.value), l2 = o2.next();
                    continue;
                  }
                  {
                    O().debug(l2.value + " {");
                    const t4 = e4.parseEntity(o2, l2);
                    l2 = o2.lastReadGroup, O().debug("}"), h2(t4), a4.push(t4);
                  }
                } else l2 = o2.next();
                return "ENDSEC" == t3 && (l2 = o2.next()), a4;
              }
              function x2(e3) {
                const a4 = {};
                let t3 = e3.code;
                if (a4.x = e3.value, t3 += 10, (e3 = o2.next()).code != t3) throw new Error("Expected code for point value to be " + t3 + " but got " + e3.code + ".");
                return a4.y = e3.value, t3 += 10, (e3 = o2.next()).code != t3 ? (o2.rewind(), a4) : (a4.z = e3.value, a4);
              }
              function h2(e3) {
                if (!e3) throw new TypeError("entity cannot be undefined or null");
                e3.handle || (e3.handle = r2++);
              }
              return (function() {
                for (l2 = o2.next(); !o2.isEOF(); ) if (0 === l2.code && "SECTION" === l2.value) {
                  if (l2 = o2.next(), 2 !== l2.code) {
                    console.error("Unexpected code %s after 0:SECTION", D(l2)), l2 = o2.next();
                    continue;
                  }
                  "HEADER" === l2.value ? (O().debug("> HEADER"), t2.header = i2(), O().debug("<")) : "BLOCKS" === l2.value ? (O().debug("> BLOCKS"), t2.blocks = u2(), O().debug("<")) : "ENTITIES" === l2.value ? (O().debug("> ENTITIES"), t2.entities = k2(false), O().debug("<")) : "TABLES" === l2.value ? (O().debug("> TABLES"), t2.tables = v2(), O().debug("<")) : "EOF" === l2.value ? O().debug("EOF") : O().warn("Skipping section '%s'", l2.value);
                } else l2 = o2.next();
              })(), t2;
            }
          }
          function L(e3, a3, t2) {
            return e3.code === a3 && e3.value === t2;
          }
          function S(e3) {
            O().debug("unhandled group " + D(e3));
          }
          function D(e3) {
            return e3.code + ":" + e3.value;
          }
        })(), r.DxfParser;
      })();
    }));
  }
});

// electron/main.ts
var main_exports = {};
__export(main_exports, {
  registerIpc: () => registerIpc
});
module.exports = __toCommonJS(main_exports);
var import_electron2 = require("electron");
var import_node_path2 = __toESM(require("node:path"), 1);
var import_node_fs2 = __toESM(require("node:fs"), 1);

// electron/zen.ts
var BASE_URL = "https://opencode.ai/zen/go/v1";
var SESSION_ID = "raschet-app";
function headers(key) {
  return {
    Authorization: `Bearer ${key}`,
    "x-opencode-session": SESSION_ID,
    "Content-Type": "application/json"
  };
}
async function call(url, init, retries = 1) {
  let res;
  for (let attempt = 0; ; attempt++) {
    try {
      res = await fetch(url, init);
      break;
    } catch (err) {
      const e = err;
      if (e.name === "TimeoutError" || e.name === "AbortError") {
        throw new Error("\u041D\u0435 \u0434\u043E\u0436\u0434\u0430\u043B\u0438\u0441\u044C \u043E\u0442\u0432\u0435\u0442\u0430 \u0418\u0418 (\u0442\u0430\u0439\u043C\u0430\u0443\u0442 2 \u043C\u0438\u043D). \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.");
      }
      if (attempt < retries) continue;
      throw new Error("\u041D\u0435\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043A \u0441\u0435\u0440\u0432\u0435\u0440\u0443 \u0418\u0418. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442.");
    }
  }
  if (!res.ok) {
    let detail = "";
    try {
      const body = await res.text();
      detail = body.slice(0, 120);
    } catch {
    }
    const hint = res.status === 401 || res.status === 403 ? "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0447\u0442\u043E \u043A\u043B\u044E\u0447 \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D \u0446\u0435\u043B\u0438\u043A\u043E\u043C (\u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0441 oc_sk_)." : "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u043F\u043E\u0437\u0436\u0435.";
    throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u0418\u0418 (HTTP ${res.status}). ${hint} ${detail}`.trim());
  }
  return await res.json();
}
async function listModels(key) {
  const data = await call(`${BASE_URL}/models`, {
    headers: headers(key)
  });
  return (data.data ?? []).map((m) => ({ id: m.id, name: m.name ?? m.id }));
}
function parseDrawingData(raw) {
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) return null;
  let obj;
  try {
    obj = JSON.parse(match[0]);
  } catch {
    return null;
  }
  if (typeof obj !== "object" || obj === null) return null;
  const o = obj;
  const bends = typeof o.bends === "number" && o.bends >= 0 ? Math.round(o.bends) : null;
  if (bends === null) return null;
  const welds = [];
  if (Array.isArray(o.welds)) {
    for (const w of o.welds) {
      const rec = w;
      if (typeof rec === "object" && rec !== null && typeof rec.lengthM === "number" && rec.lengthM > 0 && typeof rec.legMm === "number" && rec.legMm > 0) {
        welds.push({ lengthM: rec.lengthM, legMm: rec.legMm });
      }
    }
  }
  return { bends, welds };
}
var PROMPT = `\u0422\u044B \u2014 \u043E\u043F\u044B\u0442\u043D\u044B\u0439 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433-\u0440\u0430\u0441\u0447\u0451\u0442\u0447\u0438\u043A. \u041F\u0435\u0440\u0435\u0434 \u0442\u043E\u0431\u043E\u0439 \u0447\u0435\u0440\u0442\u0451\u0436 \u0434\u0435\u0442\u0430\u043B\u0438 \u0438\u0437 \u043B\u0438\u0441\u0442\u043E\u0432\u043E\u0433\u043E \u043C\u0435\u0442\u0430\u043B\u043B\u0430 (\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0441\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0439 \u0447\u0435\u0440\u0442\u0451\u0436 \u0441 \u0440\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u043E\u0439 \u0438 \u0441\u0435\u0447\u0435\u043D\u0438\u0435\u043C). \u041D\u0430\u0439\u0434\u0438 \u043D\u0430 \u043D\u0451\u043C:

1. \u041B\u0418\u041D\u0418\u0418 \u0413\u0418\u0411\u0410 \u2014 \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437 \u0434\u0435\u0442\u0430\u043B\u044C \u0441\u043E\u0433\u043D\u0443\u0442\u0430:
   \u2022 \u041D\u0430 \u0440\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u0435 (\u043F\u043B\u043E\u0441\u043A\u0430\u044F \u0437\u0430\u0433\u043E\u0442\u043E\u0432\u043A\u0430) \u043B\u0438\u043D\u0438\u0438 \u0433\u0438\u0431\u0430 \u2014 \u043F\u0440\u044F\u043C\u044B\u0435 \u043F\u0430\u0440\u0430\u043B\u043B\u0435\u043B\u044C\u043D\u044B\u0435 \u043B\u0438\u043D\u0438\u0438 \u0447\u0435\u0440\u0435\u0437 \u0434\u0435\u0442\u0430\u043B\u044C, \u0447\u0430\u0441\u0442\u043E \u0441\u043E \u0448\u0442\u0440\u0438\u0445\u043E\u0432\u043E\u0439 \u043E\u0441\u0435\u0432\u043E\u0439.
   \u2022 \u0412 \u0441\u0435\u0447\u0435\u043D\u0438\u0438/\u0440\u0430\u0437\u0440\u0435\u0437\u0435 \u0438\u0437\u043E\u0433\u043D\u0443\u0442\u043E\u0439 \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u043A\u043E\u043D\u0442\u0443\u0440\u0430 \u0441 \u0440\u0430\u0434\u0438\u0443\u0441\u043E\u043C (R5,5, R2 \u0438 \u0442.\u043F.) \u2014 \u044D\u0442\u043E \u041E\u0414\u0418\u041D \u0433\u0438\u0431.
   \u2022 \u0418\u0437\u043E\u0433\u043D\u0443\u0442\u044B\u0439 \u041F- \u0438\u043B\u0438 \u0428-\u043E\u0431\u0440\u0430\u0437\u043D\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C = 2 \u0433\u0438\u0431\u0430. \u0423\u0433\u043E\u043B\u043E\u043A \u0413-\u043E\u0431\u0440\u0430\u0437\u043D\u044B\u0439 = 1 \u0433\u0438\u0431.
   \u0421\u0447\u0438\u0442\u0430\u0439 \u0430\u043A\u043A\u0443\u0440\u0430\u0442\u043D\u043E \u043F\u043E \u0432\u0441\u0435\u043C \u0432\u0438\u0434\u0430\u043C \u0447\u0435\u0440\u0442\u0435\u0436\u0430.

2. \u0421\u0412\u0410\u0420\u041D\u042B\u0415 \u0428\u0412\u042B \u2014 \u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0448\u0432\u0430 \u0434\u043B\u0438\u043D\u0430 \u0432 \u043C\u0435\u0442\u0440\u0430\u0445 \u0438 \u043A\u0430\u0442\u0435\u0442 \u0432 \u043C\u043C:
   \u2022 \u041E\u0431\u043E\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043D\u0430 \u0447\u0435\u0440\u0442\u0435\u0436\u0435: \u04221/\u04223/\u04234 \u0441 \u0432\u044B\u043D\u043E\u0441\u043A\u043E\u0439, \xAB\u21161\xBB, \xAB\u0421\u0432\u0430\u0440\u043D\u044B\u0435 \u0448\u0432\u044B \u043F\u043E \u0413\u041E\u0421\u0422 14771-76\xBB.
   \u2022 \u041A\u0430\u0442\u0435\u0442 \u2014 \u0446\u0438\u0444\u0440\u0430 \u043F\u043E\u0441\u043B\u0435 \xAB\u041A\xBB (\u041A3, \u041A4, \u041A5) \u0438\u043B\u0438 \u0442\u0435\u043A\u0441\u0442\u043E\u043C \xAB\u043A\u0430\u0442\u0435\u0442 4\xBB. \u0415\u0441\u043B\u0438 \u043A\u0430\u0442\u0435\u0442 \u043D\u0438\u0433\u0434\u0435 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D \u2014 \u043F\u0440\u0438\u043C\u0438 4.
   \u2022 \u0414\u043B\u0438\u043D\u0443 \u0448\u0432\u0430 \u0431\u0435\u0440\u0438 \u0438\u0437 \u0440\u0430\u0437\u043C\u0435\u0440\u043E\u0432 \u0438\u043B\u0438 \u043F\u043E \u0434\u043B\u0438\u043D\u0435 \u043A\u0440\u043E\u043C\u043A\u0438.

\u041E\u0442\u0432\u0435\u0442\u044C \u0421\u0422\u0420\u041E\u0413\u041E \u043E\u0434\u043D\u0438\u043C JSON-\u043E\u0431\u044A\u0435\u043A\u0442\u043E\u043C \u0431\u0435\u0437 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0439:
{"bends": <\u0447\u0438\u0441\u043B\u043E>, "welds": [{"lengthM": <\u043C\u0435\u0442\u0440\u044B>, "legMm": <\u043C\u043C>}]}
\u0414\u0440\u043E\u0431\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u2014 \u0447\u0435\u0440\u0435\u0437 \u0442\u043E\u0447\u043A\u0443. \u0415\u0441\u043B\u0438 \u0448\u0432\u043E\u0432 \u043D\u0435\u0442 \u2014 \u043F\u0443\u0441\u0442\u043E\u0439 \u0441\u043F\u0438\u0441\u043E\u043A; \u0435\u0441\u043B\u0438 \u0434\u0435\u0442\u0430\u043B\u044C \u043F\u043B\u043E\u0441\u043A\u0430\u044F \u0431\u0435\u0437 \u0433\u0438\u0431\u043E\u0432 \u2014 bends: 0.`;
function chatBody(model, images, retryNote) {
  return {
    model,
    temperature: 0,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: PROMPT + retryNote },
          ...images.map((url) => ({ type: "image_url", image_url: { url } }))
        ]
      }
    ]
  };
}
async function analyzeDrawing(args) {
  const { key, model, images } = args;
  const ask = (retryNote = "") => call(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: headers(key),
    body: JSON.stringify(chatBody(model, images, retryNote)),
    signal: AbortSignal.timeout(12e4)
  });
  const read = (data) => {
    const raw = data.choices?.[0]?.message?.content ?? "";
    return parseDrawingData(raw);
  };
  let parsed = read(await ask());
  if (parsed && parsed.bends === 0 && parsed.welds.length === 0) {
    parsed = read(await ask("\n\n\u0412\u041D\u0418\u041C\u0410\u041D\u0418\u0415: \u043F\u0435\u0440\u0435\u043F\u0440\u043E\u0432\u0435\u0440\u044C \u0447\u0435\u0440\u0442\u0451\u0436 \u0435\u0449\u0451 \u0440\u0430\u0437. \u041F\u043B\u043E\u0441\u043A\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u044C \u0431\u0435\u0437 \u0435\u0434\u0438\u043D\u043E\u0433\u043E \u0433\u0438\u0431\u0430 \u0438 \u0431\u0435\u0437 \u0448\u0432\u043E\u0432 \u2014 \u0440\u0435\u0434\u043A\u043E\u0441\u0442\u044C. \u0418\u0449\u0438 \u043B\u0438\u043D\u0438\u0438 \u0433\u0438\u0431\u0430 \u043D\u0430 \u0440\u0430\u0437\u0432\u0451\u0440\u0442\u043A\u0435 \u0438 \u0432 \u0441\u0435\u0447\u0435\u043D\u0438\u0438."));
  }
  if (!parsed) {
    throw new Error("\u0418\u0418 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C \u0447\u0435\u0440\u0442\u0451\u0436. \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0433\u0438\u0431\u044B \u0438 \u0448\u0432\u044B \u0432\u0440\u0443\u0447\u043D\u0443\u044E.");
  }
  return parsed;
}

// electron/updater.ts
var import_electron = require("electron");
var import_electron_updater = require("electron-updater");

// src/core/update.ts
function isNewerVersion(candidate, current) {
  const parse = (v) => v.trim().replace(/^v/i, "").split("-")[0].split(".").map((x) => parseInt(x, 10) || 0);
  const a = parse(candidate);
  const b = parse(current);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i] ?? 0;
    const y = b[i] ?? 0;
    if (x !== y) return x > y;
  }
  return false;
}

// electron/updater.ts
var REPO = "Khod01/raschet";
var CHECK_INTERVAL = 4 * 60 * 60 * 1e3;
var state = { status: "idle", currentVersion: "0.0.0", mode: "auto" };
var initialized = false;
function setState(patch) {
  state = { ...state, ...patch };
  for (const w of import_electron.BrowserWindow.getAllWindows()) {
    if (!w.isDestroyed()) w.webContents.send("updater:state", state);
  }
}
async function checkPortable() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "raschet-app" },
      signal: AbortSignal.timeout(2e4)
    });
    if (!res.ok) return;
    const rel = await res.json();
    const ver = String(rel.tag_name ?? "").replace(/^v/i, "");
    if (ver && isNewerVersion(ver, import_electron.app.getVersion())) {
      const rawUrl = typeof rel.html_url === "string" ? rel.html_url : "";
      const url = rawUrl.startsWith("https://github.com/") ? rawUrl : `https://github.com/${REPO}/releases`;
      setState({ status: "available", version: ver, mode: "manual", url, error: void 0 });
    }
  } catch {
  }
}
function initUpdater() {
  if (initialized) return;
  initialized = true;
  state = { ...state, currentVersion: import_electron.app.getVersion() };
  import_electron.ipcMain.handle("updater:state", () => state);
  import_electron.ipcMain.handle("updater:action", async () => {
    if (state.status === "available") {
      if (state.mode === "manual") {
        if (state.url) await import_electron.shell.openExternal(state.url);
        return state;
      }
      setState({ status: "downloading", percent: 0, error: void 0 });
      import_electron_updater.autoUpdater.downloadUpdate().catch((err) => {
        setState({ status: "available", error: String(err?.message ?? err) });
      });
      return state;
    }
    if (state.status === "downloaded") {
      import_electron_updater.autoUpdater.quitAndInstall(true, true);
    }
    return state;
  });
  if (!import_electron.app.isPackaged) return;
  if (process.env.PORTABLE_EXECUTABLE_DIR) {
    setState({ mode: "manual" });
    void checkPortable();
    setInterval(() => void checkPortable(), CHECK_INTERVAL);
    return;
  }
  import_electron_updater.autoUpdater.autoDownload = false;
  import_electron_updater.autoUpdater.autoInstallOnAppQuit = true;
  import_electron_updater.autoUpdater.on("update-available", (info) => {
    setState({ status: "available", version: info.version, mode: "auto", error: void 0 });
  });
  import_electron_updater.autoUpdater.on("update-not-available", () => {
    if (state.status !== "downloading" && state.status !== "downloaded") setState({ status: "idle" });
  });
  import_electron_updater.autoUpdater.on("download-progress", (p) => {
    setState({
      status: "downloading",
      percent: Math.max(0, Math.min(100, Math.round(p.percent)))
    });
  });
  import_electron_updater.autoUpdater.on("update-downloaded", (info) => {
    setState({ status: "downloaded", version: info.version, percent: 100 });
  });
  import_electron_updater.autoUpdater.on("error", (err) => {
    if (state.status === "downloading") {
      setState({ status: "available", error: String(err?.message ?? err) });
    }
  });
  const check = () => {
    import_electron_updater.autoUpdater.checkForUpdates().catch(() => {
    });
  };
  check();
  setInterval(check, CHECK_INTERVAL);
}

// src/core/dxf.ts
var import_dxf_parser = __toESM(require_dxf_parser(), 1);
var EPS = 1e-6;
function unitsScale(header) {
  const v = header?.["$INSUNITS"];
  switch (v) {
    case 1:
      return 25.4;
    case 2:
      return 304.8;
    case 5:
      return 10;
    case 6:
      return 1e3;
    default:
      return 1;
  }
}
function chainLoops(segs) {
  const remaining = [...segs];
  const loops = [];
  while (remaining.length > 0) {
    const loop = [remaining.pop()];
    let closed = false;
    while (!closed && remaining.length > 0) {
      const tail = loop[loop.length - 1].x2;
      const tailY = loop[loop.length - 1].y2;
      let idx = remaining.findIndex(
        (s) => Math.abs(s.x1 - tail) < EPS && Math.abs(s.y1 - tailY) < EPS || Math.abs(s.x2 - tail) < EPS && Math.abs(s.y2 - tailY) < EPS
      );
      if (idx === -1) break;
      const seg = remaining.splice(idx, 1)[0];
      if (Math.abs(seg.x2 - tail) < EPS && Math.abs(seg.y2 - tailY) < EPS) {
        loop.push({ x1: seg.x2, y1: seg.y2, x2: seg.x1, y2: seg.y1 });
      } else {
        loop.push(seg);
      }
      const head = loop[0].x1;
      const headY = loop[0].y1;
      const last = loop[loop.length - 1];
      if (Math.abs(last.x2 - head) < EPS && Math.abs(last.y2 - headY) < EPS) closed = true;
    }
    if (!closed) continue;
    let area = 0;
    let perimeter = 0;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const s of loop) {
      area += s.x1 * s.y2 - s.x2 * s.y1;
      perimeter += Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
      minX = Math.min(minX, s.x1, s.x2);
      minY = Math.min(minY, s.y1, s.y2);
      maxX = Math.max(maxX, s.x1, s.x2);
      maxY = Math.max(maxY, s.y1, s.y2);
    }
    loops.push({ area: Math.abs(area) / 2, perimeter, w: maxX - minX, h: maxY - minY });
  }
  return loops;
}
function analyzeDxf(text) {
  const parser = new import_dxf_parser.default();
  let parsed;
  try {
    parsed = parser.parseSync(text);
  } catch {
    throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C DXF-\u0444\u0430\u0439\u043B");
  }
  const scale = unitsScale(parsed?.header);
  const segs = [];
  const circles = [];
  const previewSegs = [];
  const arcPieces = [];
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let cutM = 0;
  const track = (x, y) => {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  };
  for (const e of parsed?.entities ?? []) {
    const type = e.type;
    if (type === "LINE") {
      const v = e;
      const [a, b] = v.vertices ?? [];
      if (!a || !b) continue;
      segs.push({ x1: a.x * scale, y1: a.y * scale, x2: b.x * scale, y2: b.y * scale });
      track(a.x * scale, a.y * scale);
      track(b.x * scale, b.y * scale);
      previewSegs.push([a.x * scale, a.y * scale, b.x * scale, b.y * scale]);
      cutM += Math.hypot((b.x - a.x) * scale, (b.y - a.y) * scale) / 1e3;
    } else if (type === "CIRCLE") {
      const c = e;
      if (!c?.center || c.radius == null) continue;
      const r = c.radius * scale;
      circles.push({ cx: c.center.x * scale, cy: c.center.y * scale, r });
      track(c.center.x * scale - r, c.center.y * scale - r);
      track(c.center.x * scale + r, c.center.y * scale + r);
      cutM += 2 * Math.PI * r / 1e3;
    } else if (type === "LWPOLYLINE" || type === "POLYLINE") {
      const v = e;
      const pts = (v.vertices ?? []).map((p) => ({ x: p.x * scale, y: p.y * scale }));
      if (pts.length < 2) continue;
      const closedFlag = type === "LWPOLYLINE" ? Boolean(v.shape) : Boolean(v.closed);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const isClosing = i === pts.length - 1;
        if (isClosing && !closedFlag) break;
        const b = pts[(i + 1) % pts.length];
        segs.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
        previewSegs.push([a.x, a.y, b.x, b.y]);
        track(a.x, a.y);
        track(b.x, b.y);
        cutM += Math.hypot(b.x - a.x, b.y - a.y) / 1e3;
      }
    } else if (type === "ARC") {
      const c = e;
      if (!c?.center || c.radius == null) continue;
      const r = c.radius * scale;
      const cx = c.center.x * scale;
      const cy = c.center.y * scale;
      const a0 = c.startAngle ?? 0;
      const sweep = c.angleLength != null && c.angleLength > 0 ? c.angleLength : (c.endAngle ?? 0) - a0 + ((c.endAngle ?? 0) <= a0 ? 2 * Math.PI : 0);
      cutM += r * sweep / 1e3;
      const steps = Math.max(6, Math.ceil(sweep / (2 * Math.PI) * 32));
      const chordStart = segs.length;
      let prev = { x: cx + r * Math.cos(a0), y: cy + r * Math.sin(a0) };
      track(prev.x, prev.y);
      for (let i = 1; i <= steps; i++) {
        const ang = a0 + sweep * i / steps;
        const pt = { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
        segs.push({ x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y });
        previewSegs.push([prev.x, prev.y, pt.x, pt.y]);
        track(pt.x, pt.y);
        prev = pt;
      }
      arcPieces.push({ cx, cy, r, sweep, chordStart, chordEnd: segs.length });
    } else if (type === "ELLIPSE") {
      const c = e;
      if (!c?.center || !c.majorAxisEndPoint) continue;
      const rx = Math.hypot(c.majorAxisEndPoint.x, c.majorAxisEndPoint.y) * scale;
      const ry = rx * (c.axisRatio ?? 1);
      const rot = Math.atan2(c.majorAxisEndPoint.y, c.majorAxisEndPoint.x);
      const a0 = c.startAngleDegrees ?? 0;
      const a1 = c.endAngleDegrees ?? 2 * Math.PI;
      let prev = null;
      for (let i = 0; i <= 48; i++) {
        const t = a0 + (a1 - a0) * i / 48;
        const ex = rx * Math.cos(t);
        const ey = ry * Math.sin(t);
        const pt = {
          x: c.center.x * scale + ex * Math.cos(rot) - ey * Math.sin(rot),
          y: c.center.y * scale + ex * Math.sin(rot) + ey * Math.cos(rot)
        };
        track(pt.x, pt.y);
        if (prev) {
          segs.push({ x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y });
          previewSegs.push([prev.x, prev.y, pt.x, pt.y]);
          cutM += Math.hypot(pt.x - prev.x, pt.y - prev.y) / 1e3;
        }
        prev = pt;
      }
    } else if (type === "SPLINE") {
      const v = e;
      const pts = (v.controlPoints ?? []).map((p) => ({ x: p.x * scale, y: p.y * scale }));
      if (pts.length < 2) continue;
      if (v.closed && pts.length > 2) pts.push(pts[0]);
      let prev = null;
      for (const pt of pts) {
        track(pt.x, pt.y);
        if (prev) {
          segs.push({ x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y });
          previewSegs.push([prev.x, prev.y, pt.x, pt.y]);
          cutM += Math.hypot(pt.x - prev.x, pt.y - prev.y) / 1e3;
        }
        prev = pt;
      }
    }
  }
  const groups = /* @__PURE__ */ new Map();
  for (const a of arcPieces) {
    const key = `${a.cx.toFixed(1)}|${a.cy.toFixed(1)}|${a.r.toFixed(1)}`;
    const arr = groups.get(key) ?? [];
    arr.push(a);
    groups.set(key, arr);
  }
  const removeIdx = /* @__PURE__ */ new Set();
  const dropPreview = /* @__PURE__ */ new Set();
  for (const [, arr] of groups) {
    const sweep = arr.reduce((s, a) => s + Math.abs(a.sweep), 0);
    if (sweep >= 2 * Math.PI - 0.05) {
      const { cx, cy, r } = arr[0];
      circles.push({ cx, cy, r });
      for (const a of arr) {
        for (let i = a.chordStart; i < a.chordEnd; i++) {
          removeIdx.add(i);
          dropPreview.add(i);
        }
      }
    }
  }
  if (removeIdx.size) {
    for (let i = segs.length - 1; i >= 0; i--) {
      if (removeIdx.has(i)) {
        segs.splice(i, 1);
        previewSegs.splice(i, 1);
      }
    }
  }
  const loops = chainLoops(segs);
  const w = maxX > minX ? maxX - minX : 0;
  const h = maxY > minY ? maxY - minY : 0;
  let outerArea = 0;
  let holesArea = 0;
  const cutouts = [];
  const outerIdx = loops.reduce((mi, l, i) => l.area > loops[mi].area ? i : mi, 0);
  loops.forEach((l, i) => {
    if (i === outerIdx) {
      outerArea = l.area;
    } else {
      holesArea += l.area;
      cutouts.push({ areaM2: round9(l.area / 1e6), wMm: round1(l.w), hMm: round1(l.h) });
    }
  });
  const holeLimit = Math.min(w, h) / 2 || Infinity;
  const holesByD = /* @__PURE__ */ new Map();
  for (const c of circles) {
    cutM += 0;
    if (c.r * 2 < holeLimit) {
      holesArea += Math.PI * c.r ** 2;
      const d = round1(c.r * 2);
      holesByD.set(d, (holesByD.get(d) ?? 0) + 1);
    }
  }
  const holes = [...holesByD.entries()].map(([d, n]) => ({ d, n }));
  return {
    cutLengthM: round4(cutM),
    holes,
    areaM2: round9(outerArea / 1e6),
    holesAreaM2: round9(holesArea / 1e6),
    boundsMm: { w: round1(w), h: round1(h) },
    contours: loops.length + circles.length,
    preview: {
      segs: previewSegs,
      circles: circles.map((c) => [c.cx, c.cy, c.r])
    },
    cutouts
  };
}
var round4 = (x) => Math.round(x * 1e4) / 1e4;
var round9 = (x) => Math.round(x * 1e9) / 1e9;
var round1 = (x) => Math.round(x * 10) / 10;

// src/core/store.ts
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);

// src/core/defaults.ts
var DEFAULT_MODEL = "gpt-6-luna";
function defaultWeldTiers() {
  return [
    { thicknessMm: 1, pricePerMeter: 500 },
    { thicknessMm: 1.5, pricePerMeter: 520 },
    { thicknessMm: 2, pricePerMeter: 560 },
    { thicknessMm: 3, pricePerMeter: 640 },
    { thicknessMm: 4, pricePerMeter: 800 },
    { thicknessMm: 5, pricePerMeter: 1040 },
    { thicknessMm: 6, pricePerMeter: 1360 },
    { thicknessMm: 8, pricePerMeter: 1600 },
    { thicknessMm: 10, pricePerMeter: 1900 },
    { thicknessMm: 12, pricePerMeter: 2200 },
    { thicknessMm: 16, pricePerMeter: 2700 },
    { thicknessMm: 20, pricePerMeter: 3200 }
  ];
}
function defaultTariffs() {
  return {
    wasteRate: 0.15,
    bendPriceRanges: [
      {
        maxHalfPerimMm: 499,
        tiers: [
          { thicknessMm: 1, priceEach: 25 },
          { thicknessMm: 1.5, priceEach: 28 },
          { thicknessMm: 2, priceEach: 30 },
          { thicknessMm: 3, priceEach: 40 },
          { thicknessMm: 4, priceEach: 50 },
          { thicknessMm: 5, priceEach: 60 },
          { thicknessMm: 6, priceEach: 70 },
          { thicknessMm: 8, priceEach: 90 }
        ]
      },
      {
        maxHalfPerimMm: 1500,
        tiers: [
          { thicknessMm: 1, priceEach: 50 },
          { thicknessMm: 1.5, priceEach: 56 },
          { thicknessMm: 2, priceEach: 60 },
          { thicknessMm: 3, priceEach: 80 },
          { thicknessMm: 4, priceEach: 100 },
          { thicknessMm: 5, priceEach: 120 },
          { thicknessMm: 6, priceEach: 140 },
          { thicknessMm: 8, priceEach: 180 }
        ]
      },
      {
        maxHalfPerimMm: 3e3,
        tiers: [
          { thicknessMm: 1, priceEach: 75 },
          { thicknessMm: 1.5, priceEach: 84 },
          { thicknessMm: 2, priceEach: 90 },
          { thicknessMm: 3, priceEach: 120 },
          { thicknessMm: 4, priceEach: 150 },
          { thicknessMm: 5, priceEach: 180 },
          { thicknessMm: 6, priceEach: 210 },
          { thicknessMm: 8, priceEach: 270 }
        ]
      }
    ],
    zincPerTon: 36e3,
    markupPct: 0,
    cutMarkupPct: 0,
    bendMarkupPct: 0,
    weldMarkupPct: 0,
    zincMarkupPct: 0,
    pierceEach: 10,
    gapByThickness: [
      { thicknessMm: 1, gapMm: 3 },
      { thicknessMm: 1.5, gapMm: 3 },
      { thicknessMm: 2, gapMm: 3 },
      { thicknessMm: 3, gapMm: 5 },
      { thicknessMm: 4, gapMm: 5 },
      { thicknessMm: 5, gapMm: 5 },
      { thicknessMm: 6, gapMm: 5 },
      { thicknessMm: 8, gapMm: 6 },
      { thicknessMm: 10, gapMm: 6 },
      { thicknessMm: 12, gapMm: 6 },
      { thicknessMm: 16, gapMm: 8 },
      { thicknessMm: 20, gapMm: 8 }
    ],
    cutPerMeter: 35,
    cutPriceTiers: [
      { thicknessMm: 1, pricePerMeter: 28 },
      { thicknessMm: 1.5, pricePerMeter: 28 },
      { thicknessMm: 2, pricePerMeter: 28 },
      { thicknessMm: 3, pricePerMeter: 35 },
      { thicknessMm: 4, pricePerMeter: 35 },
      { thicknessMm: 5, pricePerMeter: 35 },
      { thicknessMm: 6, pricePerMeter: 35 },
      { thicknessMm: 8, pricePerMeter: 49 },
      { thicknessMm: 10, pricePerMeter: 49 },
      { thicknessMm: 12, pricePerMeter: 49 },
      { thicknessMm: 16, pricePerMeter: 70 },
      { thicknessMm: 20, pricePerMeter: 70 }
    ],
    weldPerMeter: 800,
    weldPriceTiers: defaultWeldTiers()
  };
}
function defaultMaterials() {
  return [
    {
      id: "st3",
      name: "\u0421\u04423 (\u0447\u0451\u0440\u043D\u0430\u044F)",
      density: 7850,
      pricePerTon: 75e3,
      priceTiers: [
        { thicknessMm: 1, pricePerTon: 8e4 },
        { thicknessMm: 1.5, pricePerTon: 8e4 },
        { thicknessMm: 2, pricePerTon: 8e4 },
        { thicknessMm: 3, pricePerTon: 75e3 },
        { thicknessMm: 4, pricePerTon: 75e3 },
        { thicknessMm: 5, pricePerTon: 72e3 },
        { thicknessMm: 6, pricePerTon: 72e3 },
        { thicknessMm: 8, pricePerTon: 72e3 },
        { thicknessMm: 10, pricePerTon: 7e4 },
        { thicknessMm: 12, pricePerTon: 7e4 },
        { thicknessMm: 16, pricePerTon: 7e4 },
        { thicknessMm: 20, pricePerTon: 7e4 }
      ],
      noZinc: false,
      pierceEach: 10,
      weldPriceTiers: defaultWeldTiers()
    },
    { id: "09g2s", name: "09\u04132\u0421 (\u043D\u0438\u0437\u043A\u043E\u043B\u0435\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F)", density: 7850, pricePerTon: 82e3, noZinc: false, pierceEach: 10, weldPriceTiers: defaultWeldTiers() },
    { id: "inox", name: "\u041D\u0435\u0440\u0436\u0430\u0432\u0435\u0439\u043A\u0430 AISI 304", density: 7900, pricePerTon: 26e4, noZinc: true, pierceEach: 15, weldPriceTiers: defaultWeldTiers() },
    { id: "alu", name: "\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439 \u0410\u041C\u0433", density: 2700, pricePerTon: 32e4, noZinc: true, pierceEach: 12, weldPriceTiers: defaultWeldTiers() }
  ];
}
function defaultSheet() {
  return { w: 1250, h: 2500, kerf: 3 };
}

// src/core/crypto.ts
var import_node_crypto = require("node:crypto");
var SECRET = "raschet-app::oc-sk::v1";
function keyBytes() {
  return (0, import_node_crypto.createHash)("sha256").update(SECRET).digest();
}
function encryptSecret(plain) {
  const iv = (0, import_node_crypto.randomBytes)(12);
  const cipher = (0, import_node_crypto.createCipheriv)("aes-256-gcm", keyBytes(), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `enc:${Buffer.concat([iv, tag, enc]).toString("base64")}`;
}
function decryptSecret(stored) {
  if (!stored.startsWith("enc:")) return stored;
  const buf = Buffer.from(stored.slice(4), "base64");
  const iv = buf.subarray(0, 12);
  const tag = buf.subarray(12, 28);
  const enc = buf.subarray(28);
  const decipher = (0, import_node_crypto.createDecipheriv)("aes-256-gcm", keyBytes(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(enc), decipher.final()]).toString("utf8");
}

// src/core/types.ts
var BEND_RANGES = [
  { maxHalfPerimMm: 499, label: "\u0434\u043E 499 \u043C\u043C" },
  { maxHalfPerimMm: 1500, label: "500\u20131500 \u043C\u043C" },
  { maxHalfPerimMm: 3e3, label: "\u0441\u0432\u044B\u0448\u0435 1500 \u0434\u043E 3000 \u043C\u043C" }
];

// src/core/calc.ts
var STD_THICKNESSES = [1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20];
var STD_LEGS = [3, 4, 5, 6, 8, 10];
var STD_BEND_THICKNESSES = [1, 1.5, 2, 3, 4, 5, 6, 8];

// src/core/migrate.ts
var SCHEMA_VERSION = 3;
function toNum(v) {
  if (typeof v === "number") return v;
  if (typeof v === "string" && v.trim() !== "") return Number(v);
  return NaN;
}
function isOldRanges(rows, oldKey) {
  const recs = rows.filter((r) => !!r && typeof r === "object");
  if (!recs.length) return false;
  if (oldKey === "maxMm") return recs.some((r) => "maxMm" in r);
  const lastLeg = recs[recs.length - 1].legMm;
  if (!(lastLeg == null || !Number.isFinite(Number(lastLeg)))) return false;
  let prev = 0;
  for (let i = 0; i < recs.length - 1; i++) {
    const v = toNum(recs[i].legMm);
    if (!Number.isFinite(v) || v <= 0 || v <= prev) return false;
    prev = v;
  }
  return true;
}
function expandOldRanges(rows, oldKey, newKey, valueKey, standard) {
  const limits = rows.map((r) => r[oldKey] == null ? Infinity : Number(r[oldKey]));
  const extra = limits.filter((v) => Number.isFinite(v) && v > 0);
  const keys = [.../* @__PURE__ */ new Set([...standard, ...extra])].sort((a, b) => a - b);
  const out = [];
  for (const k of keys) {
    let value = toNum(rows[rows.length - 1]?.[valueKey]);
    for (let i = 0; i < rows.length; i++) {
      if (k <= limits[i]) {
        value = toNum(rows[i][valueKey]);
        break;
      }
    }
    if (Number.isFinite(value) && value >= 0) out.push({ [newKey]: k, [valueKey]: value });
  }
  return out;
}
function normalizeExactRows(rows, key, valueKey, textKeys = []) {
  const out = [];
  for (const r of Array.isArray(rows) ? rows : []) {
    if (!r || typeof r !== "object") continue;
    const rec = r;
    const k = toNum(rec[key]);
    const v = toNum(rec[valueKey]);
    if (Number.isFinite(k) && k > 0 && Number.isFinite(v) && v >= 0) {
      const row = { [key]: k, [valueKey]: v };
      for (const tk of textKeys) {
        const raw = rec[tk];
        const text = typeof raw === "string" ? raw.trim().slice(0, 60) : "";
        if (text) row[tk] = text;
      }
      out.push(row);
    }
  }
  out.sort((a, b) => a[key] - b[key]);
  const seen = /* @__PURE__ */ new Set();
  return out.filter((r) => {
    const k = r[key];
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
function seedTable(standard, key, valueKey, value) {
  const v = toNum(value);
  if (!Number.isFinite(v) || v < 0) return [];
  return standard.map((k) => ({ [key]: k, [valueKey]: v }));
}
function flatPrice(v) {
  const n = toNum(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
}
var roundM = (x) => Math.round(x * 100) / 100;
function migrateTable(stored, oldKey, newKey, valueKey, standard, fallback) {
  if (!Array.isArray(stored) || !stored.length) return normalizeExactRows(fallback, newKey, valueKey);
  const rows = isOldRanges(stored, oldKey) ? expandOldRanges(stored, oldKey, newKey, valueKey, standard) : normalizeExactRows(stored, newKey, valueKey);
  return rows.length ? rows : normalizeExactRows(fallback, newKey, valueKey);
}
function normalizeBendRanges(raw, defaults) {
  const src = Array.isArray(raw) ? raw : [];
  const defByLimit = new Map(defaults.map((r) => [r.maxHalfPerimMm, r.tiers]));
  return BEND_RANGES.map(({ maxHalfPerimMm }) => {
    const hit = src.find(
      (r) => r && typeof r === "object" && Math.abs(toNum(r.maxHalfPerimMm) - maxHalfPerimMm) < 1e-9
    );
    const defTiers = defByLimit.get(maxHalfPerimMm) ?? [];
    const tiers = normalizeExactRows(
      Array.isArray(hit?.tiers) ? hit.tiers : [],
      "thicknessMm",
      "priceEach"
    );
    return {
      maxHalfPerimMm,
      tiers: tiers.length ? tiers : normalizeExactRows(defTiers, "thicknessMm", "priceEach")
    };
  });
}
function hasLegacyTariffs(s) {
  if (!s || typeof s !== "object") return false;
  if (!s.tariffs || typeof s.tariffs !== "object") return false;
  const t = s.tariffs;
  const rows = (v) => Array.isArray(v) ? v : [];
  if (rows(t.cutThicknessK).length || rows(t.weldLegK).length) return true;
  if ("bendPriceTiers" in t || "bendEach" in t) return true;
  if (!Array.isArray(t.bendPriceRanges) || !t.bendPriceRanges.length) return true;
  const hasMaxMm = (v) => rows(v).some((r) => r && typeof r === "object" && "maxMm" in r);
  if (hasMaxMm(t.gapByThickness) || hasMaxMm(t.cutPriceTiers)) return true;
  if (rows(t.weldPriceTiers).some((r) => r && typeof r === "object" && ("legMm" in r || "maxMm" in r))) {
    return true;
  }
  for (const m of Array.isArray(s.materials) ? s.materials : []) {
    if (m && typeof m === "object" && hasMaxMm(m.priceTiers)) return true;
  }
  return false;
}
function migrateMaterials(materials, tariffs, prevSchema) {
  const fallbackPierce = flatPrice(tariffs.pierceEach) ?? 10;
  const globalWeld = normalizeExactRows(
    tariffs.weldPriceTiers,
    "thicknessMm",
    "pricePerMeter",
    ["legLabel"]
  );
  const isNewFormat = prevSchema >= SCHEMA_VERSION;
  return (Array.isArray(materials) ? materials : []).filter((m) => !!m && typeof m === "object").map((m) => {
    const raw = m;
    const ownPierce = flatPrice(raw.pierceEach);
    const pierceEach = ownPierce !== null ? ownPierce : fallbackPierce;
    const ownWeld = isNewFormat ? normalizeExactRows(
      Array.isArray(raw.weldPriceTiers) ? raw.weldPriceTiers : [],
      "thicknessMm",
      "pricePerMeter",
      ["legLabel"]
    ) : [];
    const weldRows = ownWeld.length ? ownWeld : globalWeld;
    const base = { ...m, pierceEach, weldPriceTiers: weldRows ? [...weldRows] : [] };
    const tiersRaw = Array.isArray(m.priceTiers) ? m.priceTiers : [];
    if (!tiersRaw.length) {
      if ("priceTiers" in base) {
        const { priceTiers: _drop, ...rest } = base;
        return rest;
      }
      return base;
    }
    const rows = isOldRanges(tiersRaw, "maxMm") ? expandOldRanges(tiersRaw, "maxMm", "thicknessMm", "pricePerTon", STD_THICKNESSES) : normalizeExactRows(tiersRaw, "thicknessMm", "pricePerTon");
    if (!rows.length) {
      const { priceTiers: _drop, ...rest } = base;
      return rest;
    }
    const prices = rows.map((r) => Number(r.pricePerTon));
    if (prices.every((p) => p === prices[0])) {
      const { priceTiers: _drop, ...rest } = base;
      return { ...rest, pricePerTon: prices[0] };
    }
    return { ...base, priceTiers: rows };
  });
}
function migrateTariffs(stored, d, prevSchema = 0) {
  const isNewFormat = prevSchema >= SCHEMA_VERSION;
  const old = stored && typeof stored === "object" ? stored : {};
  const isLimit = (v) => v == null || v === Infinity || Number.isFinite(toNum(v));
  let cutRaw = old.cutPriceTiers;
  if (!Array.isArray(cutRaw) || !cutRaw.length) {
    const cutK = Array.isArray(old.cutThicknessK) ? old.cutThicknessK.filter(
      (r) => !!r && typeof r === "object" && isLimit(r.maxMm) && Number.isFinite(toNum(r.k))
    ) : [];
    if (cutK.length) {
      cutRaw = cutK.map((r) => ({
        maxMm: r.maxMm == null ? Infinity : Number(r.maxMm),
        pricePerMeter: roundM(Number(r.k) * (flatPrice(old.cutPerMeter) ?? d.cutPerMeter))
      }));
    }
  }
  const cutFlat = flatPrice(old.cutPerMeter);
  const cutFallback = cutFlat !== null ? seedTable(STD_THICKNESSES, "thicknessMm", "pricePerMeter", cutFlat) : d.cutPriceTiers;
  const cutPriceTiers = migrateTable(
    cutRaw,
    "maxMm",
    "thicknessMm",
    "pricePerMeter",
    STD_THICKNESSES,
    cutFallback
  );
  const gapByThickness = migrateTable(
    old.gapByThickness,
    "maxMm",
    "thicknessMm",
    "gapMm",
    STD_THICKNESSES,
    d.gapByThickness
  );
  let weldRaw = old.weldPriceTiers;
  if (!Array.isArray(weldRaw) || !weldRaw.length) {
    const legK = Array.isArray(old.weldLegK) ? old.weldLegK.filter(
      (r) => !!r && typeof r === "object" && isLimit(r.legMm) && Number.isFinite(toNum(r.k))
    ) : [];
    if (legK.length) {
      weldRaw = legK.map((r) => ({
        legMm: r.legMm == null ? Infinity : Number(r.legMm),
        pricePerMeter: roundM(Number(r.k) * (flatPrice(old.weldPerMeter) ?? d.weldPerMeter))
      }));
    }
  }
  const weldFlat = flatPrice(old.weldPerMeter);
  const weldFallback = weldFlat !== null ? seedTable(STD_THICKNESSES, "thicknessMm", "pricePerMeter", weldFlat) : d.weldPriceTiers;
  let weldPriceTiers;
  if (isNewFormat) {
    const rows = normalizeExactRows(
      Array.isArray(weldRaw) ? weldRaw : void 0,
      "thicknessMm",
      "pricePerMeter",
      ["legLabel"]
    );
    weldPriceTiers = rows.length ? rows : normalizeExactRows(weldFallback, "thicknessMm", "pricePerMeter", ["legLabel"]);
  } else if (!Array.isArray(weldRaw) || !weldRaw.length) {
    weldPriceTiers = normalizeExactRows(weldFallback, "thicknessMm", "pricePerMeter");
  } else {
    const rawRows = weldRaw;
    const asLegRows = prevSchema === 2 ? normalizeExactRows(rawRows, "legMm", "pricePerMeter") : isOldRanges(rawRows, "legMm") ? expandOldRanges(rawRows, "legMm", "legMm", "pricePerMeter", STD_LEGS) : normalizeExactRows(rawRows, "legMm", "pricePerMeter");
    const mapped = normalizeExactRows(
      asLegRows.map((r) => ({ thicknessMm: r.legMm, pricePerMeter: r.pricePerMeter })),
      "thicknessMm",
      "pricePerMeter"
    );
    weldPriceTiers = mapped.length ? mapped : normalizeExactRows(d.weldPriceTiers, "thicknessMm", "pricePerMeter");
  }
  const defaultBend = normalizeBendRanges(d.bendPriceRanges, d.bendPriceRanges);
  let bendPriceRanges;
  if (isNewFormat) {
    bendPriceRanges = normalizeBendRanges(old.bendPriceRanges, defaultBend);
  } else {
    const oldTiersRaw = Array.isArray(old.bendPriceTiers) && old.bendPriceTiers.length ? old.bendPriceTiers : [];
    let baseRows = [];
    if (oldTiersRaw.length) {
      baseRows = oldTiersRaw.some((r) => r && typeof r === "object" && "maxMm" in r) ? normalizeExactRows(
        expandOldRanges(oldTiersRaw, "maxMm", "thicknessMm", "priceEach", STD_THICKNESSES),
        "thicknessMm",
        "priceEach"
      ) : normalizeExactRows(oldTiersRaw, "thicknessMm", "priceEach");
    }
    if (!baseRows.length) {
      const flat = flatPrice(old.bendEach);
      if (flat !== null) {
        baseRows = normalizeExactRows(
          seedTable(STD_BEND_THICKNESSES, "thicknessMm", "priceEach", flat),
          "thicknessMm",
          "priceEach"
        );
      }
    }
    bendPriceRanges = baseRows.length ? BEND_RANGES.map((r, i) => ({
      maxHalfPerimMm: r.maxHalfPerimMm,
      tiers: baseRows.map((t) => ({
        thicknessMm: Number(t.thicknessMm),
        priceEach: roundM(Number(t.priceEach) * (i + 1))
      }))
    })) : defaultBend;
  }
  const markup = (v) => {
    const n = toNum(v);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };
  const out = {
    ...d,
    ...old,
    wasteRate: flatPrice(old.wasteRate) ?? d.wasteRate,
    zincPerTon: flatPrice(old.zincPerTon) ?? d.zincPerTon,
    cutPerMeter: cutFlat ?? d.cutPerMeter,
    weldPerMeter: weldFlat ?? d.weldPerMeter,
    pierceEach: flatPrice(old.pierceEach) ?? d.pierceEach,
    markupPct: markup(old.markupPct),
    cutMarkupPct: markup(old.cutMarkupPct),
    bendMarkupPct: markup(old.bendMarkupPct),
    weldMarkupPct: markup(old.weldMarkupPct),
    zincMarkupPct: markup(old.zincMarkupPct),
    gapByThickness,
    cutPriceTiers,
    bendPriceRanges,
    weldPriceTiers
  };
  delete out.cutThicknessK;
  delete out.weldLegK;
  delete out.bendPriceTiers;
  delete out.bendEach;
  return out;
}

// src/core/store.ts
var KEY_MASK = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
function load(file) {
  try {
    return { history: [], ...JSON.parse(import_node_fs.default.readFileSync(file, "utf8")) };
  } catch {
    return { history: [] };
  }
}
function persist(file, store) {
  import_node_fs.default.mkdirSync(import_node_path.default.dirname(file), { recursive: true });
  import_node_fs.default.writeFileSync(file, JSON.stringify(store, null, 1), "utf8");
}
function createSchema(db2) {
  persist(db2, load(db2));
}
function getSettings(db2, opts) {
  const d = defaultTariffs();
  const s = load(db2).settings ?? {
    apiKey: "",
    model: DEFAULT_MODEL,
    tariffs: d,
    materials: defaultMaterials(),
    sheet: defaultSheet()
  };
  const prevSchema = typeof s.schema === "number" && Number.isFinite(s.schema) ? s.schema : 0;
  const tariffs = migrateTariffs(s.tariffs, d, prevSchema);
  const full = {
    ...s,
    // чтение всегда возвращает таблицы нового формата (schema 3)
    schema: SCHEMA_VERSION,
    // модель зафиксирована: выбор пользователю недоступен
    model: DEFAULT_MODEL,
    sheet: s.sheet ?? defaultSheet(),
    tariffs,
    materials: migrateMaterials(s.materials ?? defaultMaterials(), tariffs, prevSchema)
  };
  full.apiKey = decryptSecret(full.apiKey);
  if (opts?.maskKey && full.apiKey) full.apiKey = KEY_MASK;
  return full;
}
function saveSettings(db2, s) {
  const stored = s.apiKey.includes(KEY_MASK) ? { ...s, apiKey: getSettings(db2).apiKey } : s;
  const nextSchema = stored.schema === SCHEMA_VERSION || stored.schema == null && !hasLegacyTariffs(stored) ? SCHEMA_VERSION : stored.schema;
  const out = {
    ...stored,
    schema: nextSchema,
    model: DEFAULT_MODEL,
    apiKey: stored.apiKey ? encryptSecret(stored.apiKey) : ""
  };
  const store = load(db2);
  store.settings = out;
  persist(db2, store);
}
function listHistory(db2) {
  return load(db2).history;
}
function saveCalculation(db2, c) {
  const store = load(db2);
  store.history.push(c);
  persist(db2, store);
}
function updateCalculation(db2, c) {
  const store = load(db2);
  store.history = store.history.map((x) => x.id === c.id ? c : x);
  persist(db2, store);
}
function deleteCalculation(db2, id) {
  const store = load(db2);
  store.history = store.history.filter((x) => x.id !== id);
  persist(db2, store);
}

// electron/main.ts
var isDev = !!process.env.VITE_DEV;
var db = null;
var win = null;
function openDb() {
  if (db) return db;
  db = import_node_path2.default.join(import_electron2.app.getPath("userData"), "raschet.json");
  createSchema(db);
  return db;
}
function registerIpc() {
  import_electron2.ipcMain.handle("settings:get", () => getSettings(openDb(), { maskKey: true }));
  import_electron2.ipcMain.handle("settings:set", (_e, s) => {
    saveSettings(openDb(), s);
    return true;
  });
  import_electron2.ipcMain.handle("history:list", () => listHistory(openDb()));
  import_electron2.ipcMain.handle("history:save", (_e, c) => {
    saveCalculation(openDb(), c);
    return true;
  });
  import_electron2.ipcMain.handle("history:update", (_e, c) => {
    updateCalculation(openDb(), c);
    return true;
  });
  import_electron2.ipcMain.handle("history:delete", (_e, id) => {
    deleteCalculation(openDb(), id);
    return true;
  });
  import_electron2.ipcMain.handle("ai:models", async () => {
    const key = getSettings(openDb()).apiKey;
    try {
      return { models: await listModels(key), error: null };
    } catch (err) {
      return { models: [], error: err.message };
    }
  });
  import_electron2.ipcMain.handle("ai:analyze", async (_e, payload) => {
    const s = getSettings(openDb());
    try {
      return await analyzeDrawing({
        key: s.apiKey,
        model: s.model,
        images: payload.images
      });
    } catch (err) {
      throw new Error(err.message);
    }
  });
  import_electron2.ipcMain.handle("dxf:metrics", (_e, text) => {
    try {
      return analyzeDxf(text);
    } catch (err) {
      throw new Error(err.message);
    }
  });
  import_electron2.ipcMain.handle("export:pdf", async (_e, payload) => {
    if (!win) throw new Error("\u041E\u043A\u043D\u043E \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u043E");
    const safe = payload.suggestedName.replace(/[\\/:*?"<>|]/g, " ").trim() || "\u0420\u0430\u0441\u0447\u0451\u0442.pdf";
    const { canceled, filePath } = await import_electron2.dialog.showSaveDialog(win, {
      defaultPath: import_node_path2.default.join(import_electron2.app.getPath("documents"), `${safe}.pdf`),
      filters: [{ name: "PDF", extensions: ["pdf"] }]
    });
    if (canceled || !filePath) return { path: null };
    const pdfWin = new import_electron2.BrowserWindow({
      show: false,
      webPreferences: { offscreen: true }
    });
    try {
      await pdfWin.loadURL(
        `data:text/html;charset=utf-8,${encodeURIComponent(payload.html)}`
      );
      const res = await pdfWin.webContents.printToPDF({ printBackground: true, pageSize: "A4" });
      import_node_fs2.default.writeFileSync(filePath, Buffer.from(res));
      return { path: filePath };
    } finally {
      pdfWin.destroy();
    }
  });
}
function createWindow() {
  win = new import_electron2.BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1e3,
    minHeight: 640,
    backgroundColor: "#17231E",
    autoHideMenuBar: true,
    webPreferences: {
      preload: import_node_path2.default.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  if (isDev) {
    win.loadURL("http://localhost:5173");
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    win.loadFile(import_node_path2.default.join(__dirname, "..", "dist", "index.html"));
  }
}
import_electron2.app.whenReady().then(() => {
  registerIpc();
  initUpdater();
  createWindow();
  import_electron2.app.on("activate", () => {
    if (import_electron2.BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
import_electron2.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") import_electron2.app.quit();
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  registerIpc
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL2R4Zi1wYXJzZXIvZGlzdC9keGYtcGFyc2VyLmpzIiwgIi4uL2VsZWN0cm9uL21haW4udHMiLCAiLi4vZWxlY3Ryb24vemVuLnRzIiwgIi4uL2VsZWN0cm9uL3VwZGF0ZXIudHMiLCAiLi4vc3JjL2NvcmUvdXBkYXRlLnRzIiwgIi4uL3NyYy9jb3JlL2R4Zi50cyIsICIuLi9zcmMvY29yZS9zdG9yZS50cyIsICIuLi9zcmMvY29yZS9kZWZhdWx0cy50cyIsICIuLi9zcmMvY29yZS9jcnlwdG8udHMiLCAiLi4vc3JjL2NvcmUvdHlwZXMudHMiLCAiLi4vc3JjL2NvcmUvY2FsYy50cyIsICIuLi9zcmMvY29yZS9taWdyYXRlLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIhZnVuY3Rpb24oZSxhKXtcIm9iamVjdFwiPT10eXBlb2YgZXhwb3J0cyYmXCJvYmplY3RcIj09dHlwZW9mIG1vZHVsZT9tb2R1bGUuZXhwb3J0cz1hKCk6XCJmdW5jdGlvblwiPT10eXBlb2YgZGVmaW5lJiZkZWZpbmUuYW1kP2RlZmluZShbXSxhKTpcIm9iamVjdFwiPT10eXBlb2YgZXhwb3J0cz9leHBvcnRzLkR4ZlBhcnNlcj1hKCk6ZS5EeGZQYXJzZXI9YSgpfShcInVuZGVmaW5lZFwiIT10eXBlb2Ygc2VsZj9zZWxmOnRoaXMsKGZ1bmN0aW9uKCl7cmV0dXJuKCgpPT57dmFyIGU9ezQzOmZ1bmN0aW9uKGUsYSx0KXt2YXIgcixuOyFmdW5jdGlvbihzLG8pe1widXNlIHN0cmljdFwiO3ZvaWQgMD09PShuPVwiZnVuY3Rpb25cIj09dHlwZW9mKHI9ZnVuY3Rpb24oKXt2YXIgZT1mdW5jdGlvbigpe30sYT1cInVuZGVmaW5lZFwiLHQ9dHlwZW9mIHdpbmRvdyE9PWEmJnR5cGVvZiB3aW5kb3cubmF2aWdhdG9yIT09YSYmL1RyaWRlbnRcXC98TVNJRSAvLnRlc3Qod2luZG93Lm5hdmlnYXRvci51c2VyQWdlbnQpLHI9W1widHJhY2VcIixcImRlYnVnXCIsXCJpbmZvXCIsXCJ3YXJuXCIsXCJlcnJvclwiXTtmdW5jdGlvbiBuKGUsYSl7dmFyIHQ9ZVthXTtpZihcImZ1bmN0aW9uXCI9PXR5cGVvZiB0LmJpbmQpcmV0dXJuIHQuYmluZChlKTt0cnl7cmV0dXJuIEZ1bmN0aW9uLnByb3RvdHlwZS5iaW5kLmNhbGwodCxlKX1jYXRjaChhKXtyZXR1cm4gZnVuY3Rpb24oKXtyZXR1cm4gRnVuY3Rpb24ucHJvdG90eXBlLmFwcGx5LmFwcGx5KHQsW2UsYXJndW1lbnRzXSl9fX1mdW5jdGlvbiBzKCl7Y29uc29sZS5sb2cmJihjb25zb2xlLmxvZy5hcHBseT9jb25zb2xlLmxvZy5hcHBseShjb25zb2xlLGFyZ3VtZW50cyk6RnVuY3Rpb24ucHJvdG90eXBlLmFwcGx5LmFwcGx5KGNvbnNvbGUubG9nLFtjb25zb2xlLGFyZ3VtZW50c10pKSxjb25zb2xlLnRyYWNlJiZjb25zb2xlLnRyYWNlKCl9ZnVuY3Rpb24gbyhyKXtyZXR1cm5cImRlYnVnXCI9PT1yJiYocj1cImxvZ1wiKSx0eXBlb2YgY29uc29sZSE9PWEmJihcInRyYWNlXCI9PT1yJiZ0P3M6dm9pZCAwIT09Y29uc29sZVtyXT9uKGNvbnNvbGUscik6dm9pZCAwIT09Y29uc29sZS5sb2c/bihjb25zb2xlLFwibG9nXCIpOmUpfWZ1bmN0aW9uIGMoYSx0KXtmb3IodmFyIG49MDtuPHIubGVuZ3RoO24rKyl7dmFyIHM9cltuXTt0aGlzW3NdPW48YT9lOnRoaXMubWV0aG9kRmFjdG9yeShzLGEsdCl9dGhpcy5sb2c9dGhpcy5kZWJ1Z31mdW5jdGlvbiBsKGUsdCxyKXtyZXR1cm4gZnVuY3Rpb24oKXt0eXBlb2YgY29uc29sZSE9PWEmJihjLmNhbGwodGhpcyx0LHIpLHRoaXNbZV0uYXBwbHkodGhpcyxhcmd1bWVudHMpKX19ZnVuY3Rpb24gaShlLGEsdCl7cmV0dXJuIG8oZSl8fGwuYXBwbHkodGhpcyxhcmd1bWVudHMpfWZ1bmN0aW9uIHUoZSx0LG4pe3ZhciBzLG89dGhpcyxsPVwibG9nbGV2ZWxcIjtmdW5jdGlvbiB1KCl7dmFyIGU7aWYodHlwZW9mIHdpbmRvdyE9PWEmJmwpe3RyeXtlPXdpbmRvdy5sb2NhbFN0b3JhZ2VbbF19Y2F0Y2goZSl7fWlmKHR5cGVvZiBlPT09YSl0cnl7dmFyIHQ9d2luZG93LmRvY3VtZW50LmNvb2tpZSxyPXQuaW5kZXhPZihlbmNvZGVVUklDb21wb25lbnQobCkrXCI9XCIpOy0xIT09ciYmKGU9L14oW147XSspLy5leGVjKHQuc2xpY2UocikpWzFdKX1jYXRjaChlKXt9cmV0dXJuIHZvaWQgMD09PW8ubGV2ZWxzW2VdJiYoZT12b2lkIDApLGV9fVwic3RyaW5nXCI9PXR5cGVvZiBlP2wrPVwiOlwiK2U6XCJzeW1ib2xcIj09dHlwZW9mIGUmJihsPXZvaWQgMCksby5uYW1lPWUsby5sZXZlbHM9e1RSQUNFOjAsREVCVUc6MSxJTkZPOjIsV0FSTjozLEVSUk9SOjQsU0lMRU5UOjV9LG8ubWV0aG9kRmFjdG9yeT1ufHxpLG8uZ2V0TGV2ZWw9ZnVuY3Rpb24oKXtyZXR1cm4gc30sby5zZXRMZXZlbD1mdW5jdGlvbih0LG4pe2lmKFwic3RyaW5nXCI9PXR5cGVvZiB0JiZ2b2lkIDAhPT1vLmxldmVsc1t0LnRvVXBwZXJDYXNlKCldJiYodD1vLmxldmVsc1t0LnRvVXBwZXJDYXNlKCldKSwhKFwibnVtYmVyXCI9PXR5cGVvZiB0JiZ0Pj0wJiZ0PD1vLmxldmVscy5TSUxFTlQpKXRocm93XCJsb2cuc2V0TGV2ZWwoKSBjYWxsZWQgd2l0aCBpbnZhbGlkIGxldmVsOiBcIit0O2lmKHM9dCwhMSE9PW4mJmZ1bmN0aW9uKGUpe3ZhciB0PShyW2VdfHxcInNpbGVudFwiKS50b1VwcGVyQ2FzZSgpO2lmKHR5cGVvZiB3aW5kb3chPT1hJiZsKXt0cnl7cmV0dXJuIHZvaWQod2luZG93LmxvY2FsU3RvcmFnZVtsXT10KX1jYXRjaChlKXt9dHJ5e3dpbmRvdy5kb2N1bWVudC5jb29raWU9ZW5jb2RlVVJJQ29tcG9uZW50KGwpK1wiPVwiK3QrXCI7XCJ9Y2F0Y2goZSl7fX19KHQpLGMuY2FsbChvLHQsZSksdHlwZW9mIGNvbnNvbGU9PT1hJiZ0PG8ubGV2ZWxzLlNJTEVOVClyZXR1cm5cIk5vIGNvbnNvbGUgYXZhaWxhYmxlIGZvciBsb2dnaW5nXCJ9LG8uc2V0RGVmYXVsdExldmVsPWZ1bmN0aW9uKGUpe3UoKXx8by5zZXRMZXZlbChlLCExKX0sby5lbmFibGVBbGw9ZnVuY3Rpb24oZSl7by5zZXRMZXZlbChvLmxldmVscy5UUkFDRSxlKX0sby5kaXNhYmxlQWxsPWZ1bmN0aW9uKGUpe28uc2V0TGV2ZWwoby5sZXZlbHMuU0lMRU5ULGUpfTt2YXIgZD11KCk7bnVsbD09ZCYmKGQ9bnVsbD09dD9cIldBUk5cIjp0KSxvLnNldExldmVsKGQsITEpfXZhciBkPW5ldyB1LHY9e307ZC5nZXRMb2dnZXI9ZnVuY3Rpb24oZSl7aWYoXCJzeW1ib2xcIiE9dHlwZW9mIGUmJlwic3RyaW5nXCIhPXR5cGVvZiBlfHxcIlwiPT09ZSl0aHJvdyBuZXcgVHlwZUVycm9yKFwiWW91IG11c3Qgc3VwcGx5IGEgbmFtZSB3aGVuIGNyZWF0aW5nIGEgbG9nZ2VyLlwiKTt2YXIgYT12W2VdO3JldHVybiBhfHwoYT12W2VdPW5ldyB1KGUsZC5nZXRMZXZlbCgpLGQubWV0aG9kRmFjdG9yeSkpLGF9O3ZhciBiPXR5cGVvZiB3aW5kb3chPT1hP3dpbmRvdy5sb2c6dm9pZCAwO3JldHVybiBkLm5vQ29uZmxpY3Q9ZnVuY3Rpb24oKXtyZXR1cm4gdHlwZW9mIHdpbmRvdyE9PWEmJndpbmRvdy5sb2c9PT1kJiYod2luZG93LmxvZz1iKSxkfSxkLmdldExvZ2dlcnM9ZnVuY3Rpb24oKXtyZXR1cm4gdn0sZC5kZWZhdWx0PWQsZH0pP3IuY2FsbChhLHQsYSxlKTpyKXx8KGUuZXhwb3J0cz1uKX0oKX19LGE9e307ZnVuY3Rpb24gdChyKXt2YXIgbj1hW3JdO2lmKHZvaWQgMCE9PW4pcmV0dXJuIG4uZXhwb3J0czt2YXIgcz1hW3JdPXtleHBvcnRzOnt9fTtyZXR1cm4gZVtyXS5jYWxsKHMuZXhwb3J0cyxzLHMuZXhwb3J0cyx0KSxzLmV4cG9ydHN9dC5uPWU9Pnt2YXIgYT1lJiZlLl9fZXNNb2R1bGU/KCk9PmUuZGVmYXVsdDooKT0+ZTtyZXR1cm4gdC5kKGEse2F9KSxhfSx0LmQ9KGUsYSk9Pntmb3IodmFyIHIgaW4gYSl0Lm8oYSxyKSYmIXQubyhlLHIpJiZPYmplY3QuZGVmaW5lUHJvcGVydHkoZSxyLHtlbnVtZXJhYmxlOiEwLGdldDphW3JdfSl9LHQubz0oZSxhKT0+T2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGUsYSk7dmFyIHI9e307cmV0dXJuKCgpPT57XCJ1c2Ugc3RyaWN0XCI7dC5kKHIse0R4ZlBhcnNlcjooKT0+VH0pO2NsYXNzIGV7Y29uc3RydWN0b3IoZSl7dGhpcy5fcG9pbnRlcj0wLHRoaXMuX2VvZj0hMSx0aGlzLl9kYXRhPWV9bmV4dCgpe2lmKCF0aGlzLmhhc05leHQoKSl0aHJvdyB0aGlzLl9lb2Y/bmV3IEVycm9yKFwiQ2Fubm90IGNhbGwgJ25leHQnIGFmdGVyIEVPRiBncm91cCBoYXMgYmVlbiByZWFkXCIpOm5ldyBFcnJvcihcIlVuZXhwZWN0ZWQgZW5kIG9mIGlucHV0OiBFT0YgZ3JvdXAgbm90IHJlYWQgYmVmb3JlIGVuZCBvZiBmaWxlLiBFbmRlZCBvbiBjb2RlIFwiK3RoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0pO2NvbnN0IGU9e2NvZGU6cGFyc2VJbnQodGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSl9O3JldHVybiB0aGlzLl9wb2ludGVyKyssZS52YWx1ZT1hKGUuY29kZSx0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdLnRyaW0oKSksdGhpcy5fcG9pbnRlcisrLDA9PT1lLmNvZGUmJlwiRU9GXCI9PT1lLnZhbHVlJiYodGhpcy5fZW9mPSEwKSx0aGlzLmxhc3RSZWFkR3JvdXA9ZSxlfXBlZWsoKXtpZighdGhpcy5oYXNOZXh0KCkpdGhyb3cgdGhpcy5fZW9mP25ldyBFcnJvcihcIkNhbm5vdCBjYWxsICduZXh0JyBhZnRlciBFT0YgZ3JvdXAgaGFzIGJlZW4gcmVhZFwiKTpuZXcgRXJyb3IoXCJVbmV4cGVjdGVkIGVuZCBvZiBpbnB1dDogRU9GIGdyb3VwIG5vdCByZWFkIGJlZm9yZSBlbmQgb2YgZmlsZS4gRW5kZWQgb24gY29kZSBcIit0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKTtjb25zdCBlPXtjb2RlOnBhcnNlSW50KHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0pfTtyZXR1cm4gZS52YWx1ZT1hKGUuY29kZSx0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXIrMV0udHJpbSgpKSxlfXJld2luZChlPTEpe3RoaXMuX3BvaW50ZXI9dGhpcy5fcG9pbnRlci0yKmV9aGFzTmV4dCgpe3JldHVybiEodGhpcy5fZW9mfHx0aGlzLl9wb2ludGVyPnRoaXMuX2RhdGEubGVuZ3RoLTIpfWlzRU9GKCl7cmV0dXJuIHRoaXMuX2VvZn19ZnVuY3Rpb24gYShlLGEpe3JldHVybiBlPD05P2E6ZT49MTAmJmU8PTU5P3BhcnNlRmxvYXQoYSk6ZT49NjAmJmU8PTk5P3BhcnNlSW50KGEpOmU+PTEwMCYmZTw9MTA5P2E6ZT49MTEwJiZlPD0xNDk/cGFyc2VGbG9hdChhKTplPj0xNjAmJmU8PTE3OT9wYXJzZUludChhKTplPj0yMTAmJmU8PTIzOT9wYXJzZUZsb2F0KGEpOmU+PTI3MCYmZTw9Mjg5P3BhcnNlSW50KGEpOmU+PTI5MCYmZTw9Mjk5P2Z1bmN0aW9uKGUpe2lmKFwiMFwiPT09ZSlyZXR1cm4hMTtpZihcIjFcIj09PWUpcmV0dXJuITA7dGhyb3cgVHlwZUVycm9yKFwiU3RyaW5nICdcIitlK1wiJyBjYW5ub3QgYmUgY2FzdCB0byBCb29sZWFuIHR5cGVcIil9KGEpOmU+PTMwMCYmZTw9MzY5P2E6ZT49MzcwJiZlPD0zODk/cGFyc2VJbnQoYSk6ZT49MzkwJiZlPD0zOTk/YTplPj00MDAmJmU8PTQwOT9wYXJzZUludChhKTplPj00MTAmJmU8PTQxOT9hOmU+PTQyMCYmZTw9NDI5P3BhcnNlSW50KGEpOmU+PTQzMCYmZTw9NDM5P2E6ZT49NDQwJiZlPD00NTk/cGFyc2VJbnQoYSk6ZT49NDYwJiZlPD00Njk/cGFyc2VGbG9hdChhKTplPj00NzAmJmU8PTQ4MXx8OTk5PT09ZXx8ZT49MWUzJiZlPD0xMDA5P2E6ZT49MTAxMCYmZTw9MTA1OT9wYXJzZUZsb2F0KGEpOmU+PTEwNjAmJmU8PTEwNzE/cGFyc2VJbnQoYSk6KGNvbnNvbGUubG9nKFwiV0FSTklORzogR3JvdXAgY29kZSBkb2VzIG5vdCBoYXZlIGEgZGVmaW5lZCB0eXBlOiAlalwiLHtjb2RlOmUsdmFsdWU6YX0pLGEpfWNvbnN0IG49WzAsMTY3MTE2ODAsMTY3NzY5NjAsNjUyODAsNjU1MzUsMjU1LDE2NzExOTM1LDE2Nzc3MjE1LDg0MjE1MDQsMTI2MzIyNTYsMTY3MTE2ODAsMTY3NDQzMTksMTMzNjkzNDQsMTMzOTU1NTgsMTAwMjcwMDgsMTAwNDY1NDAsODMyMzA3Miw4MzM5MjYzLDQ5ODA3MzYsNDk5MDUwMiwxNjcyNzgwOCwxNjc1MjUxMSwxMzM4MjQwMCwxMzQwMTk1OCwxMDAzNjczNiwxMDA1MTQwNCw4MzMxMDA4LDgzNDMzNTksNDk4NTYwMCw0OTkyODA2LDE2NzQ0MTkyLDE2NzYwNzAzLDEzMzk1NDU2LDEzNDA4NjE0LDEwMDQ2NDY0LDEwMDU2MjY4LDgzMzkyMDAsODM0NzQ1NSw0OTkwNDY0LDQ5OTUzNjYsMTY3NjA1NzYsMTY3Njg4OTUsMTM0MDg1MTIsMTM0MTUwMTQsMTAwNTYxOTIsMTAwNjExMzIsODM0NzM5Miw4MzUxNTUxLDQ5OTUzMjgsNDk5NzY3MCwxNjc3Njk2MCwxNjc3NzA4NywxMzQyMTU2OCwxMzQyMTY3MCwxMDAwMDM4NCwxMDAwMDQ2MCw4MzU1NTg0LDgzNTU2NDcsNTAwMDE5Miw1MDAwMjMwLDEyNTgyNjU2LDE0Njc5OTM1LDEwMDc5MjMyLDExNzE3NzM0LDc1MTAwMTYsODc1NTI3Niw2MjU4NDMyLDczMDcwNzEsMzc1NTAwOCw0MzQ0ODcwLDgzODgzNTIsMTI1ODI3ODMsNjczNjg5NiwxMDA3OTMzNCw1MDE5NjQ4LDc1MTAwOTIsNDE2MTI4MCw2MjU4NDk1LDI1MDk4MjQsMzc1NTA0Niw0MTk0MDQ4LDEwNDg1NjMxLDMzOTQ1NjAsODM3NTM5OCwyNTI5MjgwLDYyNjQ5MDgsMjA2NDEyOCw1MjA5OTE5LDEyNjQ2NDAsMzA5OTY4Niw2NTI4MCw4Mzg4NDc5LDUyMjI0LDY3MzY5OTgsMzg5MTIsNTAxOTcyNCwzMjUxMiw0MTYxMzQzLDE5NDU2LDI1MDk4NjIsNjUzNDMsODM4ODUxMSw1MjI3NSw2NzM3MDIzLDM4OTUwLDUwMTk3NDMsMzI1NDMsNDE2MTM1OSwxOTQ3NSwyNTA5ODcxLDY1NDA3LDgzODg1NDMsNTIzMjYsNjczNzA0OSwzODk4OCw1MDE5NzYyLDMyNTc1LDQxNjEzNzUsMTk0OTQsMjUwOTg4MSw2NTQ3MSw4Mzg4NTc1LDUyMzc3LDY3MzcwNzQsMzkwMjYsNTAxOTc4MSwzMjYwNyw0MTYxMzkxLDE5NTEzLDI1MDk4OTAsNjU1MzUsODM4ODYwNyw1MjQyOCw2NzM3MTAwLDM5MDY0LDUwMTk4MDAsMzI2MzksNDE2MTQwNywxOTUzMiwyNTA5OTAwLDQ5MTUxLDgzODA0MTUsMzkzNzIsNjczMDQ0NCwyOTMzNiw1MDE0OTM2LDI0NDQ3LDQxNTczMTEsMTQ2NjgsMjUwNzM0MCwzMjc2Nyw4MzcyMjIzLDI2MzE2LDY3MjQwNDQsMTk2MDgsNTAxMDA3MiwxNjI1NSw0MTUzMjE1LDk4MDQsMjUwNTAzNiwxNjM4Myw4MzY0MDMxLDEzMjYwLDY3MTczODgsOTg4MCw1MDA1MjA4LDgwNjMsNDE0OTExOSw0OTQwLDI1MDI0NzYsMjU1LDgzNTU4MzksMjA0LDY3MTA5ODgsMTUyLDUwMDAzNDQsMTI3LDQxNDUwMjMsNzYsMjUwMDE3Miw0MTI5MDIzLDEwNDUyOTkxLDMzNDI1NDAsODM0OTM4OCwyNDkwNTIwLDYyNDU1MjgsMjAzMTc0Myw1MTkzNTk5LDEyNDUyNjAsMzA4OTk5Niw4MzIzMzI3LDEyNTUwMTQzLDY2ODQ4NzYsMTAwNTMzMjQsNDk4MDg4OCw3NDkwNzEyLDQxMjg4OTUsNjI0MjE3NSwyNDkwNDQ0LDM3NDUzNTYsMTI1MTc2MzEsMTQ2NDcyOTUsMTAwMjcyMTIsMTE2OTE3MjQsNzQ3MTI1Niw4NzM1ODk2LDYyMjYwNDcsNzI5MDc1MSwzNzM1NjI4LDQzMzUxODAsMTY3MTE5MzUsMTY3NDQ0NDcsMTMzNjk1NDgsMTMzOTU2NjAsOTk2MTYyNCw5OTgxMDgwLDgzMjMxOTksODMzOTMyNyw0OTgwODEyLDQ5OTA1NDAsMTY3MTE4NzEsMTY3NDQ0MTUsMTMzNjk0OTcsMTMzOTU2MzQsOTk2MTU4Niw5OTgxMDYxLDgzMjMxNjcsODMzOTMxMSw0OTgwNzkzLDQ5OTA1MzAsMTY3MTE4MDcsMTY3NDQzODMsMTMzNjk0NDYsMTMzOTU2MDksOTk2MTU0OCw5OTgxMDQyLDgzMjMxMzUsODMzOTI5NSw0OTgwNzc0LDQ5OTA1MjEsMTY3MTE3NDMsMTY3NDQzNTEsMTMzNjkzOTUsMTMzOTU1ODMsOTk2MTUxMCw5OTgxMDIzLDgzMjMxMDMsODMzOTI3OSw0OTgwNzU1LDQ5OTA1MTEsMzM1NTQ0Myw1OTg3MTYzLDg2ODQ2NzYsMTEzODIxODksMTQwNzk3MDIsMTY3NzcyMTVdO2Z1bmN0aW9uIHMoZSl7Y29uc3QgYT17fTtlLnJld2luZCgpO2xldCB0PWUubmV4dCgpLHI9dC5jb2RlO2lmKGEueD10LnZhbHVlLHIrPTEwLHQ9ZS5uZXh0KCksdC5jb2RlIT1yKXRocm93IG5ldyBFcnJvcihcIkV4cGVjdGVkIGNvZGUgZm9yIHBvaW50IHZhbHVlIHRvIGJlIFwiK3IrXCIgYnV0IGdvdCBcIit0LmNvZGUrXCIuXCIpO3JldHVybiBhLnk9dC52YWx1ZSxyKz0xMCx0PWUubmV4dCgpLHQuY29kZSE9cj8oZS5yZXdpbmQoKSxhKTooYS56PXQudmFsdWUsYSl9ZnVuY3Rpb24gbyhlLGEsdCl7c3dpdGNoKGEuY29kZSl7Y2FzZSAwOmUudHlwZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNTplLmhhbmRsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNjplLmxpbmVUeXBlPWEudmFsdWU7YnJlYWs7Y2FzZSA4OmUubGF5ZXI9YS52YWx1ZTticmVhaztjYXNlIDQ4OmUubGluZVR5cGVTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNjA6ZS52aXNpYmxlPTA9PT1hLnZhbHVlO2JyZWFrO2Nhc2UgNjI6ZS5jb2xvckluZGV4PWEudmFsdWUsZS5jb2xvcj0ocj1NYXRoLmFicyhhLnZhbHVlKSxuW3JdKTticmVhaztjYXNlIDY3OmUuaW5QYXBlclNwYWNlPTAhPT1hLnZhbHVlO2JyZWFrO2Nhc2UgMTAwOmJyZWFrO2Nhc2UgMTAxOmZvcig7MCE9YS5jb2RlOylhPXQubmV4dCgpO3QucmV3aW5kKCk7YnJlYWs7Y2FzZSAzMzA6ZS5vd25lckhhbmRsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMzQ3OmUubWF0ZXJpYWxPYmplY3RIYW5kbGU9YS52YWx1ZTticmVhaztjYXNlIDM3MDplLmxpbmV3ZWlnaHQ9YS52YWx1ZTticmVhaztjYXNlIDQyMDplLmNvbG9yPWEudmFsdWU7YnJlYWs7Y2FzZSAxZTM6ZS5leHRlbmRlZERhdGE9ZS5leHRlbmRlZERhdGF8fHt9LGUuZXh0ZW5kZWREYXRhLmN1c3RvbVN0cmluZ3M9ZS5leHRlbmRlZERhdGEuY3VzdG9tU3RyaW5nc3x8W10sZS5leHRlbmRlZERhdGEuY3VzdG9tU3RyaW5ncy5wdXNoKGEudmFsdWUpO2JyZWFrO2Nhc2UgMTAwMTplLmV4dGVuZGVkRGF0YT1lLmV4dGVuZGVkRGF0YXx8e30sZS5leHRlbmRlZERhdGEuYXBwbGljYXRpb25OYW1lPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpyZXR1cm4hMX12YXIgcjtyZXR1cm4hMH1jbGFzcyBje2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiM0RGQUNFXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWUsdmVydGljZXM6W119O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDcwOnQuc2hhcGU9MT09KDEmYS52YWx1ZSksdC5oYXNDb250aW51b3VzTGluZXR5cGVQYXR0ZXJuPTEyOD09KDEyOCZhLnZhbHVlKTticmVhaztjYXNlIDEwOnQudmVydGljZXM9bChlLGEpLGE9ZS5sYXN0UmVhZEdyb3VwO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19ZnVuY3Rpb24gbChlLGEpe3ZhciB0PVtdLHI9ITEsbj0hMTtmb3IobGV0IG89MDtvPD00O28rKyl7Zm9yKHZhciBzPXt9OyFlLmlzRU9GKCkmJjAhPT1hLmNvZGUmJiFuOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDpjYXNlIDExOmNhc2UgMTI6Y2FzZSAxMzppZihyKXtuPSEwO2NvbnRpbnVlfXMueD1hLnZhbHVlLHI9ITA7YnJlYWs7Y2FzZSAyMDpjYXNlIDIxOmNhc2UgMjI6Y2FzZSAyMzpzLnk9YS52YWx1ZTticmVhaztjYXNlIDMwOmNhc2UgMzE6Y2FzZSAzMjpjYXNlIDMzOnMuej1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6cmV0dXJuIHR9YT1lLm5leHQoKX10LnB1c2gocykscj0hMSxuPSExfXJldHVybiBlLnJld2luZCgpLHR9Y2xhc3MgaXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkFSQ1wifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LmNlbnRlcj1zKGUpO2JyZWFrO2Nhc2UgNDA6dC5yYWRpdXM9YS52YWx1ZTticmVhaztjYXNlIDUwOnQuc3RhcnRBbmdsZT1NYXRoLlBJLzE4MCphLnZhbHVlO2JyZWFrO2Nhc2UgNTE6dC5lbmRBbmdsZT1NYXRoLlBJLzE4MCphLnZhbHVlLHQuYW5nbGVMZW5ndGg9dC5lbmRBbmdsZS10LnN0YXJ0QW5nbGU7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb25YPWEudmFsdWU7YnJlYWs7Y2FzZSAyMjA6dC5leHRydXNpb25EaXJlY3Rpb25ZPWEudmFsdWU7YnJlYWs7Y2FzZSAyMzA6dC5leHRydXNpb25EaXJlY3Rpb25aPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyB1e2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiQVRUREVGXCJ9cGFyc2VFbnRpdHkoZSxhKXt2YXIgdD17dHlwZTphLnZhbHVlLHNjYWxlOjEsdGV4dFN0eWxlOlwiU1RBTkRBUkRcIn07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDI6dC50YWc9YS52YWx1ZTticmVhaztjYXNlIDM6dC5wcm9tcHQ9YS52YWx1ZTticmVhaztjYXNlIDc6dC50ZXh0U3R5bGU9YS52YWx1ZTticmVhaztjYXNlIDEwOnQuc3RhcnRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5lbmRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMzk6dC50aGlja25lc3M9YS52YWx1ZTticmVhaztjYXNlIDQwOnQudGV4dEhlaWdodD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC5zY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNTE6dC5vYmxpcXVlQW5nbGU9YS52YWx1ZTticmVhaztjYXNlIDcwOnQuaW52aXNpYmxlPSEhKDEmYS52YWx1ZSksdC5jb25zdGFudD0hISgyJmEudmFsdWUpLHQudmVyaWZpY2F0aW9uUmVxdWlyZWQ9ISEoNCZhLnZhbHVlKSx0LnByZXNldD0hISg4JmEudmFsdWUpO2JyZWFrO2Nhc2UgNzE6dC5iYWNrd2FyZHM9ISEoMiZhLnZhbHVlKSx0Lm1pcnJvcmVkPSEhKDQmYS52YWx1ZSk7YnJlYWs7Y2FzZSA3Mjp0Lmhvcml6b250YWxKdXN0aWZpY2F0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mzp0LmZpZWxkTGVuZ3RoPWEudmFsdWU7YnJlYWs7Y2FzZSA3NDp0LnZlcnRpY2FsSnVzdGlmaWNhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgMTAwOmJyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjIwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWT1hLnZhbHVlO2JyZWFrO2Nhc2UgMjMwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgZHtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkNJUkNMRVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LmNlbnRlcj1zKGUpO2JyZWFrO2Nhc2UgNDA6dC5yYWRpdXM9YS52YWx1ZTticmVhaztjYXNlIDUwOnQuc3RhcnRBbmdsZT1NYXRoLlBJLzE4MCphLnZhbHVlO2JyZWFrO2Nhc2UgNTE6Y29uc3Qgcj1NYXRoLlBJLzE4MCphLnZhbHVlO3I8dC5zdGFydEFuZ2xlP3QuYW5nbGVMZW5ndGg9cisyKk1hdGguUEktdC5zdGFydEFuZ2xlOnQuYW5nbGVMZW5ndGg9ci10LnN0YXJ0QW5nbGUsdC5lbmRBbmdsZT1yO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3Mgdntjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkRJTUVOU0lPTlwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAyOnQuYmxvY2s9YS52YWx1ZTticmVhaztjYXNlIDEwOnQuYW5jaG9yUG9pbnQ9cyhlKTticmVhaztjYXNlIDExOnQubWlkZGxlT2ZUZXh0PXMoZSk7YnJlYWs7Y2FzZSAxMjp0Lmluc2VydGlvblBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMzp0LmxpbmVhck9yQW5ndWxhclBvaW50MT1zKGUpO2JyZWFrO2Nhc2UgMTQ6dC5saW5lYXJPckFuZ3VsYXJQb2ludDI9cyhlKTticmVhaztjYXNlIDE1OnQuZGlhbWV0ZXJPclJhZGl1c1BvaW50PXMoZSk7YnJlYWs7Y2FzZSAxNjp0LmFyY1BvaW50PXMoZSk7YnJlYWs7Y2FzZSA3MDp0LmRpbWVuc2lvblR5cGU9YS52YWx1ZTticmVhaztjYXNlIDcxOnQuYXR0YWNobWVudFBvaW50PWEudmFsdWU7YnJlYWs7Y2FzZSA0Mjp0LmFjdHVhbE1lYXN1cmVtZW50PWEudmFsdWU7YnJlYWs7Y2FzZSAxOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5hbmdsZT1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgYntjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkVMTElQU0VcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5jZW50ZXI9cyhlKTticmVhaztjYXNlIDExOnQubWFqb3JBeGlzRW5kUG9pbnQ9cyhlKTticmVhaztjYXNlIDQwOnQuYXhpc1JhdGlvPWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LnN0YXJ0QW5nbGU9YS52YWx1ZTticmVhaztjYXNlIDQyOnQuZW5kQW5nbGU9YS52YWx1ZTticmVhaztjYXNlIDI6dC5uYW1lPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBwe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiSU5TRVJUXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDI6dC5uYW1lPWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LnhTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDI6dC55U2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDQzOnQuelNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LnBvc2l0aW9uPXMoZSk7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSA3MDp0LmNvbHVtbkNvdW50PWEudmFsdWU7YnJlYWs7Y2FzZSA3MTp0LnJvd0NvdW50PWEudmFsdWU7YnJlYWs7Y2FzZSA0NDp0LmNvbHVtblNwYWNpbmc9YS52YWx1ZTticmVhaztjYXNlIDQ1OnQucm93U3BhY2luZz1hLnZhbHVlO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBme2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiTElORVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LnZlcnRpY2VzLnVuc2hpZnQocyhlKSk7YnJlYWs7Y2FzZSAxMTp0LnZlcnRpY2VzLnB1c2gocyhlKSk7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztjYXNlIDEwMDpicmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGt7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJMV1BPTFlMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWUsdmVydGljZXM6W119O2xldCByPTA7Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMzg6dC5lbGV2YXRpb249YS52YWx1ZTticmVhaztjYXNlIDM5OnQuZGVwdGg9YS52YWx1ZTticmVhaztjYXNlIDcwOnQuc2hhcGU9MT09KDEmYS52YWx1ZSksdC5oYXNDb250aW51b3VzTGluZXR5cGVQYXR0ZXJuPTEyOD09KDEyOCZhLnZhbHVlKTticmVhaztjYXNlIDkwOnI9YS52YWx1ZTticmVhaztjYXNlIDEwOnQudmVydGljZXM9eChyLGUpO2JyZWFrO2Nhc2UgNDM6MCE9PWEudmFsdWUmJih0LndpZHRoPWEudmFsdWUpO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjIwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWT1hLnZhbHVlO2JyZWFrO2Nhc2UgMjMwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19ZnVuY3Rpb24geChlLGEpe2lmKCFlfHxlPD0wKXRocm93IEVycm9yKFwibiBtdXN0IGJlIGdyZWF0ZXIgdGhhbiAwIHZlcnRpY2llc1wiKTtjb25zdCB0PVtdO2xldCByPSExLG49ITEscz1hLmxhc3RSZWFkR3JvdXA7Zm9yKGxldCBvPTA7bzxlO28rKyl7Y29uc3QgZT17fTtmb3IoOyFhLmlzRU9GKCkmJjAhPT1zLmNvZGUmJiFuOyl7c3dpdGNoKHMuY29kZSl7Y2FzZSAxMDppZihyKXtuPSEwO2NvbnRpbnVlfWUueD1zLnZhbHVlLHI9ITA7YnJlYWs7Y2FzZSAyMDplLnk9cy52YWx1ZTticmVhaztjYXNlIDMwOmUuej1zLnZhbHVlO2JyZWFrO2Nhc2UgNDA6ZS5zdGFydFdpZHRoPXMudmFsdWU7YnJlYWs7Y2FzZSA0MTplLmVuZFdpZHRoPXMudmFsdWU7YnJlYWs7Y2FzZSA0MjowIT1zLnZhbHVlJiYoZS5idWxnZT1zLnZhbHVlKTticmVhaztkZWZhdWx0OnJldHVybiBhLnJld2luZCgpLHImJnQucHVzaChlKSxhLnJld2luZCgpLHR9cz1hLm5leHQoKX10LnB1c2goZSkscj0hMSxuPSExfXJldHVybiBhLnJld2luZCgpLHR9Y2xhc3MgaHtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIk1URVhUXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDM6Y2FzZSAxOnQudGV4dD90LnRleHQrPWEudmFsdWU6dC50ZXh0PWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LnBvc2l0aW9uPXMoZSk7YnJlYWs7Y2FzZSAxMTp0LmRpcmVjdGlvblZlY3Rvcj1zKGUpO2JyZWFrO2Nhc2UgNDA6dC5oZWlnaHQ9YS52YWx1ZTticmVhaztjYXNlIDQxOnQud2lkdGg9YS52YWx1ZTticmVhaztjYXNlIDUwOnQucm90YXRpb249YS52YWx1ZTticmVhaztjYXNlIDcxOnQuYXR0YWNobWVudFBvaW50PWEudmFsdWU7YnJlYWs7Y2FzZSA3Mjp0LmRyYXdpbmdEaXJlY3Rpb249YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHl7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJQT0lOVFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LnBvc2l0aW9uPXMoZSk7YnJlYWs7Y2FzZSAzOTp0LnRoaWNrbmVzcz1hLnZhbHVlO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBne2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiVkVSVEVYXCJ9cGFyc2VFbnRpdHkoZSxhKXt2YXIgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0Lng9YS52YWx1ZTticmVhaztjYXNlIDIwOnQueT1hLnZhbHVlO2JyZWFrO2Nhc2UgMzA6dC56PWEudmFsdWU7YnJlYWs7Y2FzZSA0MDpjYXNlIDQxOmJyZWFrO2Nhc2UgNDI6MCE9YS52YWx1ZSYmKHQuYnVsZ2U9YS52YWx1ZSk7YnJlYWs7Y2FzZSA3MDp0LmN1cnZlRml0dGluZ1ZlcnRleD0wIT0oMSZhLnZhbHVlKSx0LmN1cnZlRml0VGFuZ2VudD0wIT0oMiZhLnZhbHVlKSx0LnNwbGluZVZlcnRleD0wIT0oOCZhLnZhbHVlKSx0LnNwbGluZUNvbnRyb2xQb2ludD0wIT0oMTYmYS52YWx1ZSksdC50aHJlZURQb2x5bGluZVZlcnRleD0wIT0oMzImYS52YWx1ZSksdC50aHJlZURQb2x5bGluZU1lc2g9MCE9KDY0JmEudmFsdWUpLHQucG9seWZhY2VNZXNoVmVydGV4PTAhPSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA1MDpicmVhaztjYXNlIDcxOnQuZmFjZUE9YS52YWx1ZTticmVhaztjYXNlIDcyOnQuZmFjZUI9YS52YWx1ZTticmVhaztjYXNlIDczOnQuZmFjZUM9YS52YWx1ZTticmVhaztjYXNlIDc0OnQuZmFjZUQ9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIEV7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJQT0xZTElORVwifXBhcnNlRW50aXR5KGUsYSl7dmFyIHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6Y2FzZSAyMDpjYXNlIDMwOmJyZWFrO2Nhc2UgMzk6dC50aGlja25lc3M9YS52YWx1ZTticmVhaztjYXNlIDQwOmNhc2UgNDE6YnJlYWs7Y2FzZSA3MDp0LnNoYXBlPTAhPSgxJmEudmFsdWUpLHQuaW5jbHVkZXNDdXJ2ZUZpdFZlcnRpY2VzPTAhPSgyJmEudmFsdWUpLHQuaW5jbHVkZXNTcGxpbmVGaXRWZXJ0aWNlcz0wIT0oNCZhLnZhbHVlKSx0LmlzM2RQb2x5bGluZT0wIT0oOCZhLnZhbHVlKSx0LmlzM2RQb2x5Z29uTWVzaD0wIT0oMTYmYS52YWx1ZSksdC5pczNkUG9seWdvbk1lc2hDbG9zZWQ9MCE9KDMyJmEudmFsdWUpLHQuaXNQb2x5ZmFjZU1lc2g9MCE9KDY0JmEudmFsdWUpLHQuaGFzQ29udGludW91c0xpbmV0eXBlUGF0dGVybj0wIT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgNzE6Y2FzZSA3MjpjYXNlIDczOmNhc2UgNzQ6Y2FzZSA3NTpicmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdC52ZXJ0aWNlcz1mdW5jdGlvbihlLGEpe2NvbnN0IHQ9bmV3IGcscj1bXTtmb3IoOyFlLmlzRU9GKCk7KWlmKDA9PT1hLmNvZGUpaWYoXCJWRVJURVhcIj09PWEudmFsdWUpci5wdXNoKHQucGFyc2VFbnRpdHkoZSxhKSksYT1lLmxhc3RSZWFkR3JvdXA7ZWxzZSBpZihcIlNFUUVORFwiPT09YS52YWx1ZSl7dyhlLGEpO2JyZWFrfXJldHVybiByfShlLGEpLHR9fWZ1bmN0aW9uIHcoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPWEuY29kZTspbyh0LGEsZSksYT1lLm5leHQoKTtyZXR1cm4gdH1jbGFzcyBte2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiU09MSURcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSxwb2ludHM6W119O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQucG9pbnRzWzBdPXMoZSk7YnJlYWs7Y2FzZSAxMTp0LnBvaW50c1sxXT1zKGUpO2JyZWFrO2Nhc2UgMTI6dC5wb2ludHNbMl09cyhlKTticmVhaztjYXNlIDEzOnQucG9pbnRzWzNdPXMoZSk7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIEZ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJTUExJTkVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5jb250cm9sUG9pbnRzfHwodC5jb250cm9sUG9pbnRzPVtdKSx0LmNvbnRyb2xQb2ludHMucHVzaChzKGUpKTticmVhaztjYXNlIDExOnQuZml0UG9pbnRzfHwodC5maXRQb2ludHM9W10pLHQuZml0UG9pbnRzLnB1c2gocyhlKSk7YnJlYWs7Y2FzZSAxMjp0LnN0YXJ0VGFuZ2VudD1zKGUpO2JyZWFrO2Nhc2UgMTM6dC5lbmRUYW5nZW50PXMoZSk7YnJlYWs7Y2FzZSA0MDp0Lmtub3RWYWx1ZXN8fCh0Lmtub3RWYWx1ZXM9W10pLHQua25vdFZhbHVlcy5wdXNoKGEudmFsdWUpO2JyZWFrO2Nhc2UgNzA6MCE9KDEmYS52YWx1ZSkmJih0LmNsb3NlZD0hMCksMCE9KDImYS52YWx1ZSkmJih0LnBlcmlvZGljPSEwKSwwIT0oNCZhLnZhbHVlKSYmKHQucmF0aW9uYWw9ITApLDAhPSg4JmEudmFsdWUpJiYodC5wbGFuYXI9ITApLDAhPSgxNiZhLnZhbHVlKSYmKHQucGxhbmFyPSEwLHQubGluZWFyPSEwKTticmVhaztjYXNlIDcxOnQuZGVncmVlT2ZTcGxpbmVDdXJ2ZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5udW1iZXJPZktub3RzPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mzp0Lm51bWJlck9mQ29udHJvbFBvaW50cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNzQ6dC5udW1iZXJPZkZpdFBvaW50cz1hLnZhbHVlO2JyZWFrO2Nhc2UgMjEwOnQubm9ybWFsVmVjdG9yPXMoZSk7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBQe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiVEVYVFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LnN0YXJ0UG9pbnQ9cyhlKTticmVhaztjYXNlIDExOnQuZW5kUG9pbnQ9cyhlKTticmVhaztjYXNlIDQwOnQudGV4dEhlaWdodD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC54U2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDUwOnQucm90YXRpb249YS52YWx1ZTticmVhaztjYXNlIDE6dC50ZXh0PWEudmFsdWU7YnJlYWs7Y2FzZSA3Mjp0LmhhbGlnbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC52YWxpZ249YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fXZhciBOPXQoNDMpLE89dC5uKE4pO08oKS5zZXRMZXZlbChcImVycm9yXCIpO2NsYXNzIFR7Y29uc3RydWN0b3IoKXt2YXIgZTt0aGlzLl9lbnRpdHlIYW5kbGVycz17fSwoZT10aGlzKS5yZWdpc3RlckVudGl0eUhhbmRsZXIoYyksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIoaSksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIodSksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIoZCksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIodiksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIoYiksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIocCksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIoZiksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIoayksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIoaCksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIoeSksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIoRSksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIobSksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIoRiksZS5yZWdpc3RlckVudGl0eUhhbmRsZXIoUCl9cGFyc2UoZSl7cmV0dXJuXCJzdHJpbmdcIj09dHlwZW9mIGU/dGhpcy5fcGFyc2UoZSk6KGNvbnNvbGUuZXJyb3IoXCJDYW5ub3QgcmVhZCBkeGYgc291cmNlIG9mIHR5cGUgYFwiK3R5cGVvZiBlKSxudWxsKX1yZWdpc3RlckVudGl0eUhhbmRsZXIoZSl7Y29uc3QgYT1uZXcgZTt0aGlzLl9lbnRpdHlIYW5kbGVyc1thLkZvckVudGl0eU5hbWVdPWF9cGFyc2VTeW5jKGUpe3JldHVybiB0aGlzLnBhcnNlKGUpfXBhcnNlU3RyZWFtKGUpe2xldCBhPVwiXCI7Y29uc3QgdD10aGlzO3JldHVybiBuZXcgUHJvbWlzZSgoKHIsbik9PntlLm9uKFwiZGF0YVwiLChlPT57YSs9ZX0pKSxlLm9uKFwiZW5kXCIsKCgpPT57dHJ5e3IodC5fcGFyc2UoYSkpfWNhdGNoKGUpe24oZSl9fSkpLGUub24oXCJlcnJvclwiLChlPT57bihlKX0pKX0pKX1fcGFyc2UoYSl7Y29uc3QgdD17fTtsZXQgcj0wO2NvbnN0IHM9YS5zcGxpdCgvXFxyXFxufFxccnxcXG4vZyksbz1uZXcgZShzKTtpZighby5oYXNOZXh0KCkpdGhyb3cgRXJyb3IoXCJFbXB0eSBmaWxlXCIpO2NvbnN0IGM9dGhpcztsZXQgbDtmdW5jdGlvbiBpKCl7bGV0IGU9bnVsbCxhPW51bGw7Y29uc3QgdD17fTtmb3IobD1vLm5leHQoKTs7KXtpZihMKGwsMCxcIkVORFNFQ1wiKSl7ZSYmKHRbZV09YSk7YnJlYWt9OT09PWwuY29kZT8oZSYmKHRbZV09YSksZT1sLnZhbHVlKToxMD09PWwuY29kZT9hPXt4OmwudmFsdWV9OjIwPT09bC5jb2RlP2EueT1sLnZhbHVlOjMwPT09bC5jb2RlP2Euej1sLnZhbHVlOmE9bC52YWx1ZSxsPW8ubmV4dCgpfXJldHVybiBsPW8ubmV4dCgpLHR9ZnVuY3Rpb24gdSgpe2NvbnN0IGU9e307Zm9yKGw9by5uZXh0KCk7XCJFT0ZcIiE9PWwudmFsdWUmJiFMKGwsMCxcIkVORFNFQ1wiKTspaWYoTChsLDAsXCJCTE9DS1wiKSl7TygpLmRlYnVnKFwiYmxvY2sge1wiKTtjb25zdCBhPWQoKTtPKCkuZGVidWcoXCJ9XCIpLGgoYSksYS5uYW1lP2VbYS5uYW1lXT1hOk8oKS5lcnJvcignYmxvY2sgd2l0aCBoYW5kbGUgXCInK2EuaGFuZGxlKydcIiBpcyBtaXNzaW5nIGEgbmFtZS4nKX1lbHNlIFMobCksbD1vLm5leHQoKTtyZXR1cm4gZX1mdW5jdGlvbiBkKCl7Y29uc3QgZT17fTtmb3IobD1vLm5leHQoKTtcIkVPRlwiIT09bC52YWx1ZTspe3N3aXRjaChsLmNvZGUpe2Nhc2UgMTplLnhyZWZQYXRoPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDI6ZS5uYW1lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDM6ZS5uYW1lMj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA1OmUuaGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDg6ZS5sYXllcj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMDplLnBvc2l0aW9uPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDY3OmUucGFwZXJTcGFjZT0hKCFsLnZhbHVlfHwxIT1sLnZhbHVlKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzA6MCE9bC52YWx1ZSYmKGUudHlwZT1sLnZhbHVlKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTAwOmw9by5uZXh0KCk7YnJlYWs7Y2FzZSAzMzA6ZS5vd25lckhhbmRsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAwOmlmKFwiRU5EQkxLXCI9PWwudmFsdWUpYnJlYWs7ZS5lbnRpdGllcz1rKCEwKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX1pZihMKGwsMCxcIkVOREJMS1wiKSl7bD1vLm5leHQoKTticmVha319cmV0dXJuIGV9ZnVuY3Rpb24gdigpe2NvbnN0IGU9e307Zm9yKGw9by5uZXh0KCk7XCJFT0ZcIiE9PWwudmFsdWUmJiFMKGwsMCxcIkVORFNFQ1wiKTspTChsLDAsXCJUQUJMRVwiKT8obD1vLm5leHQoKSxmW2wudmFsdWVdPyhPKCkuZGVidWcobC52YWx1ZStcIiBUYWJsZSB7XCIpLGVbZltsLnZhbHVlXS50YWJsZU5hbWVdPXAobCksTygpLmRlYnVnKFwifVwiKSk6TygpLmRlYnVnKFwiVW5oYW5kbGVkIFRhYmxlIFwiK2wudmFsdWUpKTpsPW8ubmV4dCgpO3JldHVybiBsPW8ubmV4dCgpLGV9Y29uc3QgYj1cIkVORFRBQlwiO2Z1bmN0aW9uIHAoZSl7Y29uc3QgYT1mW2UudmFsdWVdLHQ9e307bGV0IHI9MDtmb3IobD1vLm5leHQoKTshTChsLDAsYik7KXN3aXRjaChsLmNvZGUpe2Nhc2UgNTp0LmhhbmRsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAzMzA6dC5vd25lckhhbmRsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMDA6XCJBY0RiU3ltYm9sVGFibGVcIj09PWwudmFsdWV8fFMobCksbD1vLm5leHQoKTticmVhaztjYXNlIDcwOnI9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpsLnZhbHVlPT09YS5keGZTeW1ib2xOYW1lP3RbYS50YWJsZVJlY29yZHNQcm9wZXJ0eV09YS5wYXJzZVRhYmxlUmVjb3JkcygpOihTKGwpLGw9by5uZXh0KCkpO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfWNvbnN0IG49dFthLnRhYmxlUmVjb3Jkc1Byb3BlcnR5XTtpZihuKXtsZXQgZT1uLmNvbnN0cnVjdG9yPT09QXJyYXk/bi5sZW5ndGg6XCJvYmplY3RcIj09dHlwZW9mIG4/T2JqZWN0LmtleXMobikubGVuZ3RoOnZvaWQgMDtyIT09ZSYmTygpLndhcm4oXCJQYXJzZWQgXCIrZStcIiBcIithLmR4ZlN5bWJvbE5hbWUrXCIncyBidXQgZXhwZWN0ZWQgXCIrcil9cmV0dXJuIGw9by5uZXh0KCksdH1jb25zdCBmPXtWUE9SVDp7dGFibGVSZWNvcmRzUHJvcGVydHk6XCJ2aWV3UG9ydHNcIix0YWJsZU5hbWU6XCJ2aWV3UG9ydFwiLGR4ZlN5bWJvbE5hbWU6XCJWUE9SVFwiLHBhcnNlVGFibGVSZWNvcmRzOmZ1bmN0aW9uKCl7Y29uc3QgZT1bXTtsZXQgYT17fTtmb3IoTygpLmRlYnVnKFwiVmlld1BvcnQge1wiKSxsPW8ubmV4dCgpOyFMKGwsMCxiKTspc3dpdGNoKGwuY29kZSl7Y2FzZSAyOmEubmFtZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMDphLmxvd2VyTGVmdENvcm5lcj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTphLnVwcGVyUmlnaHRDb3JuZXI9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTI6YS5jZW50ZXI9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTM6YS5zbmFwQmFzZVBvaW50PXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDE0OmEuc25hcFNwYWNpbmc9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTU6YS5ncmlkU3BhY2luZz14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNjphLnZpZXdEaXJlY3Rpb25Gcm9tVGFyZ2V0PXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDE3OmEudmlld1RhcmdldD14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0MjphLmxlbnNMZW5ndGg9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDM6YS5mcm9udENsaXBwaW5nUGxhbmU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDQ6YS5iYWNrQ2xpcHBpbmdQbGFuZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0NTphLnZpZXdIZWlnaHQ9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNTA6YS5zbmFwUm90YXRpb25BbmdsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA1MTphLnZpZXdUd2lzdEFuZ2xlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDc5OmEub3J0aG9ncmFwaGljVHlwZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTA6YS51Y3NPcmlnaW49eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTExOmEudWNzWEF4aXM9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTEyOmEudWNzWUF4aXM9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTEwOmEudWNzT3JpZ2luPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDI4MTphLnJlbmRlck1vZGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjgxOmEuZGVmYXVsdExpZ2h0aW5nVHlwZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyOTI6YS5kZWZhdWx0TGlnaHRpbmdPbj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAzMzA6YS5vd25lckhhbmRsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA2MzpjYXNlIDQyMTpjYXNlIDQzMTphLmFtYmllbnRDb2xvcj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAwOlwiVlBPUlRcIj09PWwudmFsdWUmJihPKCkuZGVidWcoXCJ9XCIpLGUucHVzaChhKSxPKCkuZGVidWcoXCJWaWV3UG9ydCB7XCIpLGE9e30sbD1vLm5leHQoKSk7YnJlYWs7ZGVmYXVsdDpTKGwpLGw9by5uZXh0KCl9cmV0dXJuIE8oKS5kZWJ1ZyhcIn1cIiksZS5wdXNoKGEpLGV9fSxMVFlQRTp7dGFibGVSZWNvcmRzUHJvcGVydHk6XCJsaW5lVHlwZXNcIix0YWJsZU5hbWU6XCJsaW5lVHlwZVwiLGR4ZlN5bWJvbE5hbWU6XCJMVFlQRVwiLHBhcnNlVGFibGVSZWNvcmRzOmZ1bmN0aW9uKCl7Y29uc3QgZT17fTtsZXQgYSx0PXt9LHI9MDtmb3IoTygpLmRlYnVnKFwiTFR5cGUge1wiKSxsPW8ubmV4dCgpOyFMKGwsMCxcIkVORFRBQlwiKTspc3dpdGNoKGwuY29kZSl7Y2FzZSAyOnQubmFtZT1sLnZhbHVlLGE9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzp0LmRlc2NyaXB0aW9uPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDczOnI9bC52YWx1ZSxyPjAmJih0LnBhdHRlcm49W10pLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0MDp0LnBhdHRlcm5MZW5ndGg9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDk6dC5wYXR0ZXJuLnB1c2gobC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDA6TygpLmRlYnVnKFwifVwiKSxyPjAmJnIhPT10LnBhdHRlcm4ubGVuZ3RoJiZPKCkud2FybihcImxlbmd0aHMgZG8gbm90IG1hdGNoIG9uIExUWVBFIHBhdHRlcm5cIiksZVthXT10LHQ9e30sTygpLmRlYnVnKFwiTFR5cGUge1wiKSxsPW8ubmV4dCgpO2JyZWFrO2RlZmF1bHQ6bD1vLm5leHQoKX1yZXR1cm4gTygpLmRlYnVnKFwifVwiKSxlW2FdPXQsZX19LExBWUVSOnt0YWJsZVJlY29yZHNQcm9wZXJ0eTpcImxheWVyc1wiLHRhYmxlTmFtZTpcImxheWVyXCIsZHhmU3ltYm9sTmFtZTpcIkxBWUVSXCIscGFyc2VUYWJsZVJlY29yZHM6ZnVuY3Rpb24oKXtjb25zdCBlPXt9O2xldCBhLHQ9e307Zm9yKE8oKS5kZWJ1ZyhcIkxheWVyIHtcIiksbD1vLm5leHQoKTshTChsLDAsXCJFTkRUQUJcIik7KXN3aXRjaChsLmNvZGUpe2Nhc2UgMjp0Lm5hbWU9bC52YWx1ZSxhPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDYyOnQudmlzaWJsZT1sLnZhbHVlPj0wLHQuY29sb3JJbmRleD1NYXRoLmFicyhsLnZhbHVlKSx0LmNvbG9yPShyPXQuY29sb3JJbmRleCxuW3JdKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzA6dC5mcm96ZW49MCE9KDEmbC52YWx1ZSl8fDAhPSgyJmwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAwOlwiTEFZRVJcIj09PWwudmFsdWUmJihPKCkuZGVidWcoXCJ9XCIpLGVbYV09dCxPKCkuZGVidWcoXCJMYXllciB7XCIpLHQ9e30sYT12b2lkIDAsbD1vLm5leHQoKSk7YnJlYWs7ZGVmYXVsdDpTKGwpLGw9by5uZXh0KCl9dmFyIHI7cmV0dXJuIE8oKS5kZWJ1ZyhcIn1cIiksZVthXT10LGV9fX07ZnVuY3Rpb24gayhlKXtjb25zdCBhPVtdLHQ9ZT9cIkVOREJMS1wiOlwiRU5EU0VDXCI7Zm9yKGV8fChsPW8ubmV4dCgpKTs7KWlmKDA9PT1sLmNvZGUpe2lmKGwudmFsdWU9PT10KWJyZWFrO2NvbnN0IGU9Yy5fZW50aXR5SGFuZGxlcnNbbC52YWx1ZV07aWYobnVsbD09ZSl7TygpLndhcm4oXCJVbmhhbmRsZWQgZW50aXR5IFwiK2wudmFsdWUpLGw9by5uZXh0KCk7Y29udGludWV9e08oKS5kZWJ1ZyhsLnZhbHVlK1wiIHtcIik7Y29uc3QgdD1lLnBhcnNlRW50aXR5KG8sbCk7bD1vLmxhc3RSZWFkR3JvdXAsTygpLmRlYnVnKFwifVwiKSxoKHQpLGEucHVzaCh0KX19ZWxzZSBsPW8ubmV4dCgpO3JldHVyblwiRU5EU0VDXCI9PXQmJihsPW8ubmV4dCgpKSxhfWZ1bmN0aW9uIHgoZSl7Y29uc3QgYT17fTtsZXQgdD1lLmNvZGU7aWYoYS54PWUudmFsdWUsdCs9MTAsKGU9by5uZXh0KCkpLmNvZGUhPXQpdGhyb3cgbmV3IEVycm9yKFwiRXhwZWN0ZWQgY29kZSBmb3IgcG9pbnQgdmFsdWUgdG8gYmUgXCIrdCtcIiBidXQgZ290IFwiK2UuY29kZStcIi5cIik7cmV0dXJuIGEueT1lLnZhbHVlLHQrPTEwLChlPW8ubmV4dCgpKS5jb2RlIT10PyhvLnJld2luZCgpLGEpOihhLno9ZS52YWx1ZSxhKX1mdW5jdGlvbiBoKGUpe2lmKCFlKXRocm93IG5ldyBUeXBlRXJyb3IoXCJlbnRpdHkgY2Fubm90IGJlIHVuZGVmaW5lZCBvciBudWxsXCIpO2UuaGFuZGxlfHwoZS5oYW5kbGU9cisrKX1yZXR1cm4gZnVuY3Rpb24oKXtmb3IobD1vLm5leHQoKTshby5pc0VPRigpOylpZigwPT09bC5jb2RlJiZcIlNFQ1RJT05cIj09PWwudmFsdWUpe2lmKGw9by5uZXh0KCksMiE9PWwuY29kZSl7Y29uc29sZS5lcnJvcihcIlVuZXhwZWN0ZWQgY29kZSAlcyBhZnRlciAwOlNFQ1RJT05cIixEKGwpKSxsPW8ubmV4dCgpO2NvbnRpbnVlfVwiSEVBREVSXCI9PT1sLnZhbHVlPyhPKCkuZGVidWcoXCI+IEhFQURFUlwiKSx0LmhlYWRlcj1pKCksTygpLmRlYnVnKFwiPFwiKSk6XCJCTE9DS1NcIj09PWwudmFsdWU/KE8oKS5kZWJ1ZyhcIj4gQkxPQ0tTXCIpLHQuYmxvY2tzPXUoKSxPKCkuZGVidWcoXCI8XCIpKTpcIkVOVElUSUVTXCI9PT1sLnZhbHVlPyhPKCkuZGVidWcoXCI+IEVOVElUSUVTXCIpLHQuZW50aXRpZXM9ayghMSksTygpLmRlYnVnKFwiPFwiKSk6XCJUQUJMRVNcIj09PWwudmFsdWU/KE8oKS5kZWJ1ZyhcIj4gVEFCTEVTXCIpLHQudGFibGVzPXYoKSxPKCkuZGVidWcoXCI8XCIpKTpcIkVPRlwiPT09bC52YWx1ZT9PKCkuZGVidWcoXCJFT0ZcIik6TygpLndhcm4oXCJTa2lwcGluZyBzZWN0aW9uICclcydcIixsLnZhbHVlKX1lbHNlIGw9by5uZXh0KCl9KCksdH19ZnVuY3Rpb24gTChlLGEsdCl7cmV0dXJuIGUuY29kZT09PWEmJmUudmFsdWU9PT10fWZ1bmN0aW9uIFMoZSl7TygpLmRlYnVnKFwidW5oYW5kbGVkIGdyb3VwIFwiK0QoZSkpfWZ1bmN0aW9uIEQoZSl7cmV0dXJuIGUuY29kZStcIjpcIitlLnZhbHVlfX0pKCksci5EeGZQYXJzZXJ9KSgpfSkpOyIsICJpbXBvcnQgeyBhcHAsIEJyb3dzZXJXaW5kb3csIGRpYWxvZywgaXBjTWFpbiB9IGZyb20gXCJlbGVjdHJvblwiO1xuaW1wb3J0IHBhdGggZnJvbSBcIm5vZGU6cGF0aFwiO1xuaW1wb3J0IGZzIGZyb20gXCJub2RlOmZzXCI7XG5pbXBvcnQgeyBhbmFseXplRHJhd2luZywgbGlzdE1vZGVscyB9IGZyb20gXCIuL3plblwiO1xuaW1wb3J0IHsgaW5pdFVwZGF0ZXIgfSBmcm9tIFwiLi91cGRhdGVyXCI7XG5pbXBvcnQgeyBhbmFseXplRHhmIH0gZnJvbSBcIi4uL3NyYy9jb3JlL2R4ZlwiO1xuaW1wb3J0IHtcbiAgY3JlYXRlU2NoZW1hLFxuICBnZXRTZXR0aW5ncyxcbiAgc2F2ZVNldHRpbmdzLFxuICBsaXN0SGlzdG9yeSxcbiAgc2F2ZUNhbGN1bGF0aW9uLFxuICB1cGRhdGVDYWxjdWxhdGlvbixcbiAgZGVsZXRlQ2FsY3VsYXRpb24sXG4gIHR5cGUgRGIsXG59IGZyb20gXCIuLi9zcmMvY29yZS9zdG9yZVwiO1xuXG5jb25zdCBpc0RldiA9ICEhcHJvY2Vzcy5lbnYuVklURV9ERVY7XG5cbmxldCBkYjogRGIgfCBudWxsID0gbnVsbDtcbmxldCB3aW46IEJyb3dzZXJXaW5kb3cgfCBudWxsID0gbnVsbDtcblxuZnVuY3Rpb24gb3BlbkRiKCk6IERiIHtcbiAgaWYgKGRiKSByZXR1cm4gZGI7XG4gIGRiID0gcGF0aC5qb2luKGFwcC5nZXRQYXRoKFwidXNlckRhdGFcIiksIFwicmFzY2hldC5qc29uXCIpO1xuICBjcmVhdGVTY2hlbWEoZGIpO1xuICByZXR1cm4gZGI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlcklwYygpOiB2b2lkIHtcbiAgaXBjTWFpbi5oYW5kbGUoXCJzZXR0aW5nczpnZXRcIiwgKCkgPT4gZ2V0U2V0dGluZ3Mob3BlbkRiKCksIHsgbWFza0tleTogdHJ1ZSB9KSk7XG4gIGlwY01haW4uaGFuZGxlKFwic2V0dGluZ3M6c2V0XCIsIChfZSwgcykgPT4ge1xuICAgIHNhdmVTZXR0aW5ncyhvcGVuRGIoKSwgcyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6bGlzdFwiLCAoKSA9PiBsaXN0SGlzdG9yeShvcGVuRGIoKSkpO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6c2F2ZVwiLCAoX2UsIGMpID0+IHtcbiAgICBzYXZlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OnVwZGF0ZVwiLCAoX2UsIGMpID0+IHtcbiAgICB1cGRhdGVDYWxjdWxhdGlvbihvcGVuRGIoKSwgYyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6ZGVsZXRlXCIsIChfZSwgaWQpID0+IHtcbiAgICBkZWxldGVDYWxjdWxhdGlvbihvcGVuRGIoKSwgaWQpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJhaTptb2RlbHNcIiwgYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IGtleSA9IGdldFNldHRpbmdzKG9wZW5EYigpKS5hcGlLZXk7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiB7IG1vZGVsczogYXdhaXQgbGlzdE1vZGVscyhrZXkpLCBlcnJvcjogbnVsbCB9O1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgcmV0dXJuIHsgbW9kZWxzOiBbXSwgZXJyb3I6IChlcnIgYXMgRXJyb3IpLm1lc3NhZ2UgfTtcbiAgICB9XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImFpOmFuYWx5emVcIiwgYXN5bmMgKF9lLCBwYXlsb2FkOiB7IGltYWdlczogc3RyaW5nW10gfSkgPT4ge1xuICAgIGNvbnN0IHMgPSBnZXRTZXR0aW5ncyhvcGVuRGIoKSk7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBhbmFseXplRHJhd2luZyh7XG4gICAgICAgIGtleTogcy5hcGlLZXksXG4gICAgICAgIG1vZGVsOiBzLm1vZGVsLFxuICAgICAgICBpbWFnZXM6IHBheWxvYWQuaW1hZ2VzLFxuICAgICAgfSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoKGVyciBhcyBFcnJvcikubWVzc2FnZSk7XG4gICAgfVxuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJkeGY6bWV0cmljc1wiLCAoX2UsIHRleHQ6IHN0cmluZykgPT4ge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYW5hbHl6ZUR4Zih0ZXh0KTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcigoZXJyIGFzIEVycm9yKS5tZXNzYWdlKTtcbiAgICB9XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImV4cG9ydDpwZGZcIiwgYXN5bmMgKF9lLCBwYXlsb2FkOiB7IGh0bWw6IHN0cmluZzsgc3VnZ2VzdGVkTmFtZTogc3RyaW5nIH0pID0+IHtcbiAgICBpZiAoIXdpbikgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDFFXHUwNDNBXHUwNDNEXHUwNDNFIFx1MDQzRFx1MDQzNSBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0M0VcIik7XG4gICAgY29uc3Qgc2FmZSA9IHBheWxvYWQuc3VnZ2VzdGVkTmFtZS5yZXBsYWNlKC9bXFxcXC86Kj9cIjw+fF0vZywgXCIgXCIpLnRyaW0oKSB8fCBcIlx1MDQyMFx1MDQzMFx1MDQ0MVx1MDQ0N1x1MDQ1MVx1MDQ0Mi5wZGZcIjtcbiAgICBjb25zdCB7IGNhbmNlbGVkLCBmaWxlUGF0aCB9ID0gYXdhaXQgZGlhbG9nLnNob3dTYXZlRGlhbG9nKHdpbiwge1xuICAgICAgZGVmYXVsdFBhdGg6IHBhdGguam9pbihhcHAuZ2V0UGF0aChcImRvY3VtZW50c1wiKSwgYCR7c2FmZX0ucGRmYCksXG4gICAgICBmaWx0ZXJzOiBbeyBuYW1lOiBcIlBERlwiLCBleHRlbnNpb25zOiBbXCJwZGZcIl0gfV0sXG4gICAgfSk7XG4gICAgaWYgKGNhbmNlbGVkIHx8ICFmaWxlUGF0aCkgcmV0dXJuIHsgcGF0aDogbnVsbCB9O1xuICAgIGNvbnN0IHBkZldpbiA9IG5ldyBCcm93c2VyV2luZG93KHtcbiAgICAgIHNob3c6IGZhbHNlLFxuICAgICAgd2ViUHJlZmVyZW5jZXM6IHsgb2Zmc2NyZWVuOiB0cnVlIH0sXG4gICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHBkZldpbi5sb2FkVVJMKFxuICAgICAgICBgZGF0YTp0ZXh0L2h0bWw7Y2hhcnNldD11dGYtOCwke2VuY29kZVVSSUNvbXBvbmVudChwYXlsb2FkLmh0bWwpfWAsXG4gICAgICApO1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgcGRmV2luLndlYkNvbnRlbnRzLnByaW50VG9QREYoeyBwcmludEJhY2tncm91bmQ6IHRydWUsIHBhZ2VTaXplOiBcIkE0XCIgfSk7XG4gICAgICBmcy53cml0ZUZpbGVTeW5jKGZpbGVQYXRoLCBCdWZmZXIuZnJvbShyZXMpKTtcbiAgICAgIHJldHVybiB7IHBhdGg6IGZpbGVQYXRoIH07XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHBkZldpbi5kZXN0cm95KCk7XG4gICAgfVxuICB9KTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlV2luZG93KCkge1xuICB3aW4gPSBuZXcgQnJvd3NlcldpbmRvdyh7XG4gICAgd2lkdGg6IDEyODAsXG4gICAgaGVpZ2h0OiA4MDAsXG4gICAgbWluV2lkdGg6IDEwMDAsXG4gICAgbWluSGVpZ2h0OiA2NDAsXG4gICAgYmFja2dyb3VuZENvbG9yOiBcIiMxNzIzMUVcIixcbiAgICBhdXRvSGlkZU1lbnVCYXI6IHRydWUsXG4gICAgd2ViUHJlZmVyZW5jZXM6IHtcbiAgICAgIHByZWxvYWQ6IHBhdGguam9pbihfX2Rpcm5hbWUsIFwicHJlbG9hZC5janNcIiksXG4gICAgICBjb250ZXh0SXNvbGF0aW9uOiB0cnVlLFxuICAgICAgbm9kZUludGVncmF0aW9uOiBmYWxzZSxcbiAgICB9LFxuICB9KTtcblxuICBpZiAoaXNEZXYpIHtcbiAgICB3aW4ubG9hZFVSTChcImh0dHA6Ly9sb2NhbGhvc3Q6NTE3M1wiKTtcbiAgICB3aW4ud2ViQ29udGVudHMub3BlbkRldlRvb2xzKHsgbW9kZTogXCJkZXRhY2hcIiB9KTtcbiAgfSBlbHNlIHtcbiAgICB3aW4ubG9hZEZpbGUocGF0aC5qb2luKF9fZGlybmFtZSwgXCIuLlwiLCBcImRpc3RcIiwgXCJpbmRleC5odG1sXCIpKTtcbiAgfVxufVxuXG5hcHAud2hlblJlYWR5KCkudGhlbigoKSA9PiB7XG4gIHJlZ2lzdGVySXBjKCk7XG4gIGluaXRVcGRhdGVyKCk7XG4gIGNyZWF0ZVdpbmRvdygpO1xuICBhcHAub24oXCJhY3RpdmF0ZVwiLCAoKSA9PiB7XG4gICAgaWYgKEJyb3dzZXJXaW5kb3cuZ2V0QWxsV2luZG93cygpLmxlbmd0aCA9PT0gMCkgY3JlYXRlV2luZG93KCk7XG4gIH0pO1xufSk7XG5cbmFwcC5vbihcIndpbmRvdy1hbGwtY2xvc2VkXCIsICgpID0+IHtcbiAgaWYgKHByb2Nlc3MucGxhdGZvcm0gIT09IFwiZGFyd2luXCIpIGFwcC5xdWl0KCk7XG59KTtcbiIsICJpbXBvcnQgdHlwZSB7IERyYXdpbmdEYXRhIH0gZnJvbSBcIi4uL3NyYy9jb3JlL3R5cGVzXCI7XG5cbmNvbnN0IEJBU0VfVVJMID0gXCJodHRwczovL29wZW5jb2RlLmFpL3plbi9nby92MVwiO1xuY29uc3QgU0VTU0lPTl9JRCA9IFwicmFzY2hldC1hcHBcIjtcblxuZnVuY3Rpb24gaGVhZGVycyhrZXk6IHN0cmluZyk6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4ge1xuICByZXR1cm4ge1xuICAgIEF1dGhvcml6YXRpb246IGBCZWFyZXIgJHtrZXl9YCxcbiAgICBcIngtb3BlbmNvZGUtc2Vzc2lvblwiOiBTRVNTSU9OX0lELFxuICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBjYWxsPFQ+KHVybDogc3RyaW5nLCBpbml0OiBSZXF1ZXN0SW5pdCwgcmV0cmllcyA9IDEpOiBQcm9taXNlPFQ+IHtcbiAgbGV0IHJlczogUmVzcG9uc2U7XG4gIGZvciAobGV0IGF0dGVtcHQgPSAwOyA7IGF0dGVtcHQrKykge1xuICAgIHRyeSB7XG4gICAgICByZXMgPSBhd2FpdCBmZXRjaCh1cmwsIGluaXQpO1xuICAgICAgYnJlYWs7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBjb25zdCBlID0gZXJyIGFzIEVycm9yO1xuICAgICAgaWYgKGUubmFtZSA9PT0gXCJUaW1lb3V0RXJyb3JcIiB8fCBlLm5hbWUgPT09IFwiQWJvcnRFcnJvclwiKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIlx1MDQxRFx1MDQzNSBcdTA0MzRcdTA0M0VcdTA0MzZcdTA0MzRcdTA0MzBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDNFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDMwIFx1MDQxOFx1MDQxOCAoXHUwNDQyXHUwNDMwXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDQzXHUwNDQyIDIgXHUwNDNDXHUwNDM4XHUwNDNEKS4gXHUwNDFGXHUwNDNFXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMxXHUwNDQzXHUwNDM5XHUwNDQyXHUwNDM1IFx1MDQzNVx1MDQ0OVx1MDQ1MSBcdTA0NDBcdTA0MzBcdTA0MzcuXCIpO1xuICAgICAgfVxuICAgICAgaWYgKGF0dGVtcHQgPCByZXRyaWVzKSBjb250aW51ZTsgLy8gXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0NDFcdTA0MzFcdTA0M0VcdTA0MzkgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQ0Rlx1MDQzNVx1MDQzQ1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDFEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0EgXHUwNDQxXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQzIFx1MDQxOFx1MDQxOC4gXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRDXHUwNDQyXHUwNDM1IFx1MDQzOFx1MDQzRFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzNVx1MDQ0Mi5cIik7XG4gICAgfVxuICB9XG4gIGlmICghcmVzLm9rKSB7XG4gICAgbGV0IGRldGFpbCA9IFwiXCI7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGJvZHkgPSBhd2FpdCByZXMudGV4dCgpO1xuICAgICAgZGV0YWlsID0gYm9keS5zbGljZSgwLCAxMjApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLyogXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDNFIFx1MDQzRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzRlx1MDQzRFx1MDQzRSAqL1xuICAgIH1cbiAgICBjb25zdCBoaW50ID1cbiAgICAgIHJlcy5zdGF0dXMgPT09IDQwMSB8fCByZXMuc3RhdHVzID09PSA0MDNcbiAgICAgICAgPyBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0Q1x1MDQ0Mlx1MDQzNSwgXHUwNDQ3XHUwNDQyXHUwNDNFIFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0NyBcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0QgXHUwNDQ2XHUwNDM1XHUwNDNCXHUwNDM4XHUwNDNBXHUwNDNFXHUwNDNDIChcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzhcdTA0M0RcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQxIG9jX3NrXykuXCJcbiAgICAgICAgOiBcIlx1MDQxRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDJcdTA0M0FcdTA0NDMgXHUwNDNGXHUwNDNFXHUwNDM3XHUwNDM2XHUwNDM1LlwiO1xuICAgIHRocm93IG5ldyBFcnJvcihgXHUwNDFFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzMCBcdTA0MThcdTA0MTggKEhUVFAgJHtyZXMuc3RhdHVzfSkuICR7aGludH0gJHtkZXRhaWx9YC50cmltKCkpO1xuICB9XG4gIHJldHVybiAoYXdhaXQgcmVzLmpzb24oKSkgYXMgVDtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxpc3RNb2RlbHMoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHsgaWQ6IHN0cmluZzsgbmFtZTogc3RyaW5nIH1bXT4ge1xuICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbDx7IGRhdGE6IHsgaWQ6IHN0cmluZzsgbmFtZT86IHN0cmluZyB9W10gfT4oYCR7QkFTRV9VUkx9L21vZGVsc2AsIHtcbiAgICBoZWFkZXJzOiBoZWFkZXJzKGtleSksXG4gIH0pO1xuICByZXR1cm4gKGRhdGEuZGF0YSA/PyBbXSkubWFwKChtKSA9PiAoeyBpZDogbS5pZCwgbmFtZTogbS5uYW1lID8/IG0uaWQgfSkpO1xufVxuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzMFx1MDQzQlx1MDQzOFx1MDQzNFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQ0RiBcdTA0M0VcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDJcdTA0MzAgXHUwNDE4XHUwNDE4IFx1MjE5MiBEcmF3aW5nRGF0YSB8IG51bGwgKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZURyYXdpbmdEYXRhKHJhdzogc3RyaW5nKTogRHJhd2luZ0RhdGEgfCBudWxsIHtcbiAgY29uc3QgbWF0Y2ggPSByYXcubWF0Y2goL1xce1tcXHNcXFNdKlxcfS8pO1xuICBpZiAoIW1hdGNoKSByZXR1cm4gbnVsbDtcbiAgbGV0IG9iajogdW5rbm93bjtcbiAgdHJ5IHtcbiAgICBvYmogPSBKU09OLnBhcnNlKG1hdGNoWzBdKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbiAgaWYgKHR5cGVvZiBvYmogIT09IFwib2JqZWN0XCIgfHwgb2JqID09PSBudWxsKSByZXR1cm4gbnVsbDtcbiAgY29uc3QgbyA9IG9iaiBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgY29uc3QgYmVuZHMgPSB0eXBlb2Ygby5iZW5kcyA9PT0gXCJudW1iZXJcIiAmJiBvLmJlbmRzID49IDAgPyBNYXRoLnJvdW5kKG8uYmVuZHMpIDogbnVsbDtcbiAgaWYgKGJlbmRzID09PSBudWxsKSByZXR1cm4gbnVsbDtcbiAgY29uc3Qgd2VsZHM6IHsgbGVuZ3RoTTogbnVtYmVyOyBsZWdNbTogbnVtYmVyIH1bXSA9IFtdO1xuICBpZiAoQXJyYXkuaXNBcnJheShvLndlbGRzKSkge1xuICAgIGZvciAoY29uc3QgdyBvZiBvLndlbGRzIGFzIHVua25vd25bXSkge1xuICAgICAgY29uc3QgcmVjID0gdyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IG51bGw7XG4gICAgICBpZiAoXG4gICAgICAgIHR5cGVvZiByZWMgPT09IFwib2JqZWN0XCIgJiZcbiAgICAgICAgcmVjICE9PSBudWxsICYmXG4gICAgICAgIHR5cGVvZiByZWMubGVuZ3RoTSA9PT0gXCJudW1iZXJcIiAmJlxuICAgICAgICByZWMubGVuZ3RoTSA+IDAgJiZcbiAgICAgICAgdHlwZW9mIHJlYy5sZWdNbSA9PT0gXCJudW1iZXJcIiAmJlxuICAgICAgICByZWMubGVnTW0gPiAwXG4gICAgICApIHtcbiAgICAgICAgd2VsZHMucHVzaCh7IGxlbmd0aE06IHJlYy5sZW5ndGhNIGFzIG51bWJlciwgbGVnTW06IHJlYy5sZWdNbSBhcyBudW1iZXIgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiB7IGJlbmRzLCB3ZWxkcyB9O1xufVxuXG5jb25zdCBQUk9NUFQgPSBgXHUwNDIyXHUwNDRCIFx1MjAxNCBcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQyXHUwNDM1XHUwNDQ1XHUwNDNEXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDMzLVx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0N1x1MDQ1MVx1MDQ0Mlx1MDQ0N1x1MDQzOFx1MDQzQS4gXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM0IFx1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzOSBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQzOFx1MDQzNyBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwIChcdTA0MzJcdTA0M0VcdTA0MzdcdTA0M0NcdTA0M0VcdTA0MzZcdTA0M0RcdTA0M0UsIFx1MDQ0MVx1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYgXHUwNDQxIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQ0MFx1MDQ0Mlx1MDQzQVx1MDQzRVx1MDQzOSBcdTA0MzggXHUwNDQxXHUwNDM1XHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1XHUwNDNDKS4gXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0M0RcdTA0NTFcdTA0M0M6XG5cbjEuIFx1MDQxQlx1MDQxOFx1MDQxRFx1MDQxOFx1MDQxOCBcdTA0MTNcdTA0MThcdTA0MTFcdTA0MTAgXHUyMDE0IFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDBcdTA0MzBcdTA0MzcgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDIFx1MDQ0MVx1MDQzRVx1MDQzM1x1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQzMDpcbiAgIFx1MjAyMiBcdTA0MURcdTA0MzAgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMyXHUwNDUxXHUwNDQwXHUwNDQyXHUwNDNBXHUwNDM1IChcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDMwKSBcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzggXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwIFx1MjAxNCBcdTA0M0ZcdTA0NDBcdTA0NEZcdTA0M0NcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDLCBcdTA0NDdcdTA0MzBcdTA0NDFcdTA0NDJcdTA0M0UgXHUwNDQxXHUwNDNFIFx1MDQ0OFx1MDQ0Mlx1MDQ0MFx1MDQzOFx1MDQ0NVx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0M0VcdTA0NDFcdTA0MzVcdTA0MzJcdTA0M0VcdTA0MzkuXG4gICBcdTIwMjIgXHUwNDEyIFx1MDQ0MVx1MDQzNVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOC9cdTA0NDBcdTA0MzBcdTA0MzdcdTA0NDBcdTA0MzVcdTA0MzdcdTA0MzUgXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDMzXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0NEJcdTA0MzkgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQzMCBcdTA0NDEgXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQzXHUwNDQxXHUwNDNFXHUwNDNDIChSNSw1LCBSMiBcdTA0MzggXHUwNDQyLlx1MDQzRi4pIFx1MjAxNCBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDFFXHUwNDE0XHUwNDE4XHUwNDFEIFx1MDQzM1x1MDQzOFx1MDQzMS5cbiAgIFx1MjAyMiBcdTA0MThcdTA0MzdcdTA0M0VcdTA0MzNcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NEJcdTA0MzkgXHUwNDFGLSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDI4LVx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDRcdTA0MzhcdTA0M0JcdTA0NEMgPSAyIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMC4gXHUwNDIzXHUwNDMzXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNBIFx1MDQxMy1cdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0RcdTA0NEJcdTA0MzkgPSAxIFx1MDQzM1x1MDQzOFx1MDQzMS5cbiAgIFx1MDQyMVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzOSBcdTA0MzBcdTA0M0FcdTA0M0FcdTA0NDNcdTA0NDBcdTA0MzBcdTA0NDJcdTA0M0RcdTA0M0UgXHUwNDNGXHUwNDNFIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzQyBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0MzBcdTA0M0MgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDM1XHUwNDM2XHUwNDMwLlxuXG4yLiBcdTA0MjFcdTA0MTJcdTA0MTBcdTA0MjBcdTA0MURcdTA0MkJcdTA0MTUgXHUwNDI4XHUwNDEyXHUwNDJCIFx1MjAxNCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0OFx1MDQzMlx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzAgXHUwNDMyIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQ0NSBcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MDQzMiBcdTA0M0NcdTA0M0M6XG4gICBcdTIwMjIgXHUwNDFFXHUwNDMxXHUwNDNFXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzU6IFx1MDQyMjEvXHUwNDIyMy9cdTA0MjM0IFx1MDQ0MSBcdTA0MzJcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzksIFx1MDBBQlx1MjExNjFcdTAwQkIsIFx1MDBBQlx1MDQyMVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDhcdTA0MzJcdTA0NEIgXHUwNDNGXHUwNDNFIFx1MDQxM1x1MDQxRVx1MDQyMVx1MDQyMiAxNDc3MS03Nlx1MDBCQi5cbiAgIFx1MjAyMiBcdTA0MUFcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUyMDE0IFx1MDQ0Nlx1MDQzOFx1MDQ0NFx1MDQ0MFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzUgXHUwMEFCXHUwNDFBXHUwMEJCIChcdTA0MUEzLCBcdTA0MUE0LCBcdTA0MUE1KSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNDIFx1MDBBQlx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MiA0XHUwMEJCLiBcdTA0MTVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MDQzRFx1MDQzOFx1MDQzM1x1MDQzNFx1MDQzNSBcdTA0M0RcdTA0MzUgXHUwNDQzXHUwNDNBXHUwNDMwXHUwNDM3XHUwNDMwXHUwNDNEIFx1MjAxNCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzggNC5cbiAgIFx1MjAyMiBcdTA0MTRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0NDMgXHUwNDQ4XHUwNDMyXHUwNDMwIFx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBcdTA0MzhcdTA0MzcgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNDXHUwNDM1XHUwNDQwXHUwNDNFXHUwNDMyIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0ZcdTA0M0UgXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQVx1MDQ0MFx1MDQzRVx1MDQzQ1x1MDQzQVx1MDQzOC5cblxuXHUwNDFFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDRDIFx1MDQyMVx1MDQyMlx1MDQyMFx1MDQxRVx1MDQxM1x1MDQxRSBcdTA0M0VcdTA0MzRcdTA0M0RcdTA0MzhcdTA0M0MgSlNPTi1cdTA0M0VcdTA0MzFcdTA0NEFcdTA0MzVcdTA0M0FcdTA0NDJcdTA0M0VcdTA0M0MgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQ0MVx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOTpcbntcImJlbmRzXCI6IDxcdTA0NDdcdTA0MzhcdTA0NDFcdTA0M0JcdTA0M0U+LCBcIndlbGRzXCI6IFt7XCJsZW5ndGhNXCI6IDxcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NEI+LCBcImxlZ01tXCI6IDxcdTA0M0NcdTA0M0M+fV19XG5cdTA0MTRcdTA0NDBcdTA0M0VcdTA0MzFcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MjAxNCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDQzLiBcdTA0MTVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDQ4XHUwNDMyXHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTIwMTQgXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQzRlx1MDQzOFx1MDQ0MVx1MDQzRVx1MDQzQTsgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzRVx1MDQzMiBcdTIwMTQgYmVuZHM6IDAuYDtcblxuZnVuY3Rpb24gY2hhdEJvZHkobW9kZWw6IHN0cmluZywgaW1hZ2VzOiBzdHJpbmdbXSwgcmV0cnlOb3RlOiBzdHJpbmcpIHtcbiAgcmV0dXJuIHtcbiAgICBtb2RlbCxcbiAgICB0ZW1wZXJhdHVyZTogMCxcbiAgICBtZXNzYWdlczogW1xuICAgICAge1xuICAgICAgICByb2xlOiBcInVzZXJcIixcbiAgICAgICAgY29udGVudDogW1xuICAgICAgICAgIHsgdHlwZTogXCJ0ZXh0XCIsIHRleHQ6IFBST01QVCArIHJldHJ5Tm90ZSB9LFxuICAgICAgICAgIC4uLmltYWdlcy5tYXAoKHVybCkgPT4gKHsgdHlwZTogXCJpbWFnZV91cmxcIiwgaW1hZ2VfdXJsOiB7IHVybCB9IH0pKSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfTtcbn1cblxuaW50ZXJmYWNlIEFuYWx5emVBcmdzIHtcbiAga2V5OiBzdHJpbmc7XG4gIG1vZGVsOiBzdHJpbmc7XG4gIC8qKiBkYXRhOlVSTCBcdTA0MzhcdTA0MzdcdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQ2IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQzNVx1MDQzNlx1MDQzMCAoUE5HL0pQRUcpLCBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzUgXHUwNDMyIFx1MDQ0MFx1MDQzNVx1MDQzRFx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MFx1MDQzNSBcdTA0MzhcdTA0MzcgUERGICovXG4gIGltYWdlczogc3RyaW5nW107XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhbmFseXplRHJhd2luZyhhcmdzOiBBbmFseXplQXJncyk6IFByb21pc2U8RHJhd2luZ0RhdGE+IHtcbiAgY29uc3QgeyBrZXksIG1vZGVsLCBpbWFnZXMgfSA9IGFyZ3M7XG4gIGNvbnN0IGFzayA9IChyZXRyeU5vdGUgPSBcIlwiKSA9PlxuICAgIGNhbGw8eyBjaG9pY2VzOiB7IG1lc3NhZ2U6IHsgY29udGVudDogc3RyaW5nIH0gfVtdIH0+KGAke0JBU0VfVVJMfS9jaGF0L2NvbXBsZXRpb25zYCwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IGhlYWRlcnMoa2V5KSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KGNoYXRCb2R5KG1vZGVsLCBpbWFnZXMsIHJldHJ5Tm90ZSkpLFxuICAgICAgc2lnbmFsOiBBYm9ydFNpZ25hbC50aW1lb3V0KDEyMF8wMDApLFxuICAgIH0pO1xuXG4gIGNvbnN0IHJlYWQgPSAoZGF0YTogeyBjaG9pY2VzOiB7IG1lc3NhZ2U6IHsgY29udGVudDogc3RyaW5nIH0gfVtdIH0pID0+IHtcbiAgICBjb25zdCByYXcgPSBkYXRhLmNob2ljZXM/LlswXT8ubWVzc2FnZT8uY29udGVudCA/PyBcIlwiO1xuICAgIHJldHVybiBwYXJzZURyYXdpbmdEYXRhKHJhdyk7XG4gIH07XG5cbiAgbGV0IHBhcnNlZCA9IHJlYWQoYXdhaXQgYXNrKCkpO1xuICAvLyBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0NDFcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDEgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQyBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0NDNcdTA0M0JcdTA0NENcdTA0NDJcdTA0MzBcdTA0NDJcdTA0MzU6IFx1MDQzQ1x1MDQzRVx1MDQzNFx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0M0NcdTA0M0VcdTA0MzNcdTA0M0JcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQ0Qi9cdTA0NDhcdTA0MzJcdTA0NEJcbiAgaWYgKHBhcnNlZCAmJiBwYXJzZWQuYmVuZHMgPT09IDAgJiYgcGFyc2VkLndlbGRzLmxlbmd0aCA9PT0gMCkge1xuICAgIHBhcnNlZCA9IHJlYWQoYXdhaXQgYXNrKFwiXFxuXFxuXHUwNDEyXHUwNDFEXHUwNDE4XHUwNDFDXHUwNDEwXHUwNDFEXHUwNDE4XHUwNDE1OiBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NEMgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDUxXHUwNDM2IFx1MDQzNVx1MDQ0OVx1MDQ1MSBcdTA0NDBcdTA0MzBcdTA0MzcuIFx1MDQxRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzNVx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0MzAgXHUwNDM4IFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0NDhcdTA0MzJcdTA0M0VcdTA0MzIgXHUyMDE0IFx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Qy4gXHUwNDE4XHUwNDQ5XHUwNDM4IFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0MzAgXHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQ0MFx1MDQ0Mlx1MDQzQVx1MDQzNSBcdTA0MzggXHUwNDMyIFx1MDQ0MVx1MDQzNVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOC5cIikpO1xuICB9XG4gIGlmICghcGFyc2VkKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDE4XHUwNDE4IFx1MDQzRFx1MDQzNSBcdTA0NDFcdTA0M0NcdTA0M0VcdTA0MzMgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQ1MVx1MDQzNi4gXHUwNDEyXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQ0QiBcdTA0MzggXHUwNDQ4XHUwNDMyXHUwNDRCIFx1MDQzMlx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzRFx1MDQ0M1x1MDQ0RS5cIik7XG4gIH1cbiAgcmV0dXJuIHBhcnNlZDtcbn1cbiIsICJpbXBvcnQgeyBhcHAsIEJyb3dzZXJXaW5kb3csIGlwY01haW4sIHNoZWxsIH0gZnJvbSBcImVsZWN0cm9uXCI7XG5pbXBvcnQgeyBhdXRvVXBkYXRlciB9IGZyb20gXCJlbGVjdHJvbi11cGRhdGVyXCI7XG5pbXBvcnQgeyBpc05ld2VyVmVyc2lvbiwgdHlwZSBVcGRhdGVTdGF0ZSB9IGZyb20gXCIuLi9zcmMvY29yZS91cGRhdGVcIjtcblxuY29uc3QgUkVQTyA9IFwiS2hvZDAxL3Jhc2NoZXRcIjtcbmNvbnN0IENIRUNLX0lOVEVSVkFMID0gNCAqIDYwICogNjAgKiAxMDAwOyAvLyBcdTA0NDBcdTA0MzBcdTA0MzcgXHUwNDMyIDQgXHUwNDQ3XHUwNDMwXHUwNDQxXHUwNDMwXG5cbmxldCBzdGF0ZTogVXBkYXRlU3RhdGUgPSB7IHN0YXR1czogXCJpZGxlXCIsIGN1cnJlbnRWZXJzaW9uOiBcIjAuMC4wXCIsIG1vZGU6IFwiYXV0b1wiIH07XG5sZXQgaW5pdGlhbGl6ZWQgPSBmYWxzZTtcblxuZnVuY3Rpb24gc2V0U3RhdGUocGF0Y2g6IFBhcnRpYWw8VXBkYXRlU3RhdGU+KTogdm9pZCB7XG4gIHN0YXRlID0geyAuLi5zdGF0ZSwgLi4ucGF0Y2ggfTtcbiAgZm9yIChjb25zdCB3IG9mIEJyb3dzZXJXaW5kb3cuZ2V0QWxsV2luZG93cygpKSB7XG4gICAgaWYgKCF3LmlzRGVzdHJveWVkKCkpIHcud2ViQ29udGVudHMuc2VuZChcInVwZGF0ZXI6c3RhdGVcIiwgc3RhdGUpO1xuICB9XG59XG5cbi8qKiBcdTA0MUZcdTA0M0VcdTA0NDBcdTA0NDJcdTA0MzBcdTA0NDJcdTA0MzhcdTA0MzJcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDMwOiBlbGVjdHJvbi11cGRhdGVyIFx1MDQzNVx1MDQ1MSBcdTA0M0RcdTA0MzUgXHUwNDNFXHUwNDMxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNCXHUwNDRGXHUwNDM1XHUwNDQyIFx1MjAxNCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0MzVcdTA0M0MgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDM4XHUwNDM5IFx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQzOFx1MDQzNyBcdTA0M0RcdTA0MzAgR2l0SHViICovXG5hc3luYyBmdW5jdGlvbiBjaGVja1BvcnRhYmxlKCk6IFByb21pc2U8dm9pZD4ge1xuICB0cnkge1xuICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGBodHRwczovL2FwaS5naXRodWIuY29tL3JlcG9zLyR7UkVQT30vcmVsZWFzZXMvbGF0ZXN0YCwge1xuICAgICAgaGVhZGVyczogeyBBY2NlcHQ6IFwiYXBwbGljYXRpb24vdm5kLmdpdGh1Yitqc29uXCIsIFwiVXNlci1BZ2VudFwiOiBcInJhc2NoZXQtYXBwXCIgfSxcbiAgICAgIHNpZ25hbDogQWJvcnRTaWduYWwudGltZW91dCgyMF8wMDApLFxuICAgIH0pO1xuICAgIGlmICghcmVzLm9rKSByZXR1cm47XG4gICAgY29uc3QgcmVsID0gKGF3YWl0IHJlcy5qc29uKCkpIGFzIHsgdGFnX25hbWU/OiBzdHJpbmc7IGh0bWxfdXJsPzogc3RyaW5nIH07XG4gICAgY29uc3QgdmVyID0gU3RyaW5nKHJlbC50YWdfbmFtZSA/PyBcIlwiKS5yZXBsYWNlKC9edi9pLCBcIlwiKTtcbiAgICBpZiAodmVyICYmIGlzTmV3ZXJWZXJzaW9uKHZlciwgYXBwLmdldFZlcnNpb24oKSkpIHtcbiAgICAgIC8vIFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQzMlx1MDQzMFx1MDQzNVx1MDQzQyBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQ2XHUwNDQzIFx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzMCBcdTA0M0RcdTA0MzAgR2l0SHViXG4gICAgICBjb25zdCByYXdVcmwgPSB0eXBlb2YgcmVsLmh0bWxfdXJsID09PSBcInN0cmluZ1wiID8gcmVsLmh0bWxfdXJsIDogXCJcIjtcbiAgICAgIGNvbnN0IHVybCA9IHJhd1VybC5zdGFydHNXaXRoKFwiaHR0cHM6Ly9naXRodWIuY29tL1wiKSA/IHJhd1VybCA6IGBodHRwczovL2dpdGh1Yi5jb20vJHtSRVBPfS9yZWxlYXNlc2A7XG4gICAgICBzZXRTdGF0ZSh7IHN0YXR1czogXCJhdmFpbGFibGVcIiwgdmVyc2lvbjogdmVyLCBtb2RlOiBcIm1hbnVhbFwiLCB1cmwsIGVycm9yOiB1bmRlZmluZWQgfSk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvKiBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDM1XHUwNDQyXHUwNDM4IFx1MjAxNCBcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzAsIFx1MDQzRlx1MDQzRVx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMVx1MDQ0M1x1MDQzNVx1MDQzQyBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDQzXHUwNDRFXHUwNDQ5XHUwNDM1XHUwNDM5IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzQVx1MDQzNSAqL1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpbml0VXBkYXRlcigpOiB2b2lkIHtcbiAgaWYgKGluaXRpYWxpemVkKSByZXR1cm47XG4gIGluaXRpYWxpemVkID0gdHJ1ZTtcbiAgc3RhdGUgPSB7IC4uLnN0YXRlLCBjdXJyZW50VmVyc2lvbjogYXBwLmdldFZlcnNpb24oKSB9O1xuXG4gIGlwY01haW4uaGFuZGxlKFwidXBkYXRlcjpzdGF0ZVwiLCAoKSA9PiBzdGF0ZSk7XG4gIGlwY01haW4uaGFuZGxlKFwidXBkYXRlcjphY3Rpb25cIiwgYXN5bmMgKCkgPT4ge1xuICAgIGlmIChzdGF0ZS5zdGF0dXMgPT09IFwiYXZhaWxhYmxlXCIpIHtcbiAgICAgIGlmIChzdGF0ZS5tb2RlID09PSBcIm1hbnVhbFwiKSB7XG4gICAgICAgIGlmIChzdGF0ZS51cmwpIGF3YWl0IHNoZWxsLm9wZW5FeHRlcm5hbChzdGF0ZS51cmwpO1xuICAgICAgICByZXR1cm4gc3RhdGU7XG4gICAgICB9XG4gICAgICBzZXRTdGF0ZSh7IHN0YXR1czogXCJkb3dubG9hZGluZ1wiLCBwZXJjZW50OiAwLCBlcnJvcjogdW5kZWZpbmVkIH0pO1xuICAgICAgYXV0b1VwZGF0ZXIuZG93bmxvYWRVcGRhdGUoKS5jYXRjaCgoZXJyOiB1bmtub3duKSA9PiB7XG4gICAgICAgIHNldFN0YXRlKHsgc3RhdHVzOiBcImF2YWlsYWJsZVwiLCBlcnJvcjogU3RyaW5nKChlcnIgYXMgRXJyb3IpPy5tZXNzYWdlID8/IGVycikgfSk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybiBzdGF0ZTtcbiAgICB9XG4gICAgaWYgKHN0YXRlLnN0YXR1cyA9PT0gXCJkb3dubG9hZGVkXCIpIHtcbiAgICAgIC8vIFx1MDQ0Mlx1MDQzOFx1MDQ0NVx1MDQzMFx1MDQ0RiBcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0FcdTA0MzAgXHUwNDM4IFx1MDQzMFx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0EgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQzOFxuICAgICAgYXV0b1VwZGF0ZXIucXVpdEFuZEluc3RhbGwodHJ1ZSwgdHJ1ZSk7XG4gICAgfVxuICAgIHJldHVybiBzdGF0ZTtcbiAgfSk7XG5cbiAgLy8gXHUwNDMyIFx1MDQ0MFx1MDQzNVx1MDQzNlx1MDQzOFx1MDQzQ1x1MDQzNSBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0NDBcdTA0MzBcdTA0MzFcdTA0M0VcdTA0NDJcdTA0M0FcdTA0MzggXHUwNDNFXHUwNDMxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzRFx1MDQzNSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0MzVcdTA0M0NcbiAgaWYgKCFhcHAuaXNQYWNrYWdlZCkgcmV0dXJuO1xuXG4gIGlmIChwcm9jZXNzLmVudi5QT1JUQUJMRV9FWEVDVVRBQkxFX0RJUikge1xuICAgIHNldFN0YXRlKHsgbW9kZTogXCJtYW51YWxcIiB9KTtcbiAgICB2b2lkIGNoZWNrUG9ydGFibGUoKTtcbiAgICBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIGNoZWNrUG9ydGFibGUoKSwgQ0hFQ0tfSU5URVJWQUwpO1xuICAgIHJldHVybjtcbiAgfVxuXG4gIGF1dG9VcGRhdGVyLmF1dG9Eb3dubG9hZCA9IGZhbHNlO1xuICBhdXRvVXBkYXRlci5hdXRvSW5zdGFsbE9uQXBwUXVpdCA9IHRydWU7XG5cbiAgYXV0b1VwZGF0ZXIub24oXCJ1cGRhdGUtYXZhaWxhYmxlXCIsIChpbmZvKSA9PiB7XG4gICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiYXZhaWxhYmxlXCIsIHZlcnNpb246IGluZm8udmVyc2lvbiwgbW9kZTogXCJhdXRvXCIsIGVycm9yOiB1bmRlZmluZWQgfSk7XG4gIH0pO1xuICBhdXRvVXBkYXRlci5vbihcInVwZGF0ZS1ub3QtYXZhaWxhYmxlXCIsICgpID0+IHtcbiAgICBpZiAoc3RhdGUuc3RhdHVzICE9PSBcImRvd25sb2FkaW5nXCIgJiYgc3RhdGUuc3RhdHVzICE9PSBcImRvd25sb2FkZWRcIikgc2V0U3RhdGUoeyBzdGF0dXM6IFwiaWRsZVwiIH0pO1xuICB9KTtcbiAgYXV0b1VwZGF0ZXIub24oXCJkb3dubG9hZC1wcm9ncmVzc1wiLCAocCkgPT4ge1xuICAgIHNldFN0YXRlKHtcbiAgICAgIHN0YXR1czogXCJkb3dubG9hZGluZ1wiLFxuICAgICAgcGVyY2VudDogTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKHAucGVyY2VudCkpKSxcbiAgICB9KTtcbiAgfSk7XG4gIGF1dG9VcGRhdGVyLm9uKFwidXBkYXRlLWRvd25sb2FkZWRcIiwgKGluZm8pID0+IHtcbiAgICBzZXRTdGF0ZSh7IHN0YXR1czogXCJkb3dubG9hZGVkXCIsIHZlcnNpb246IGluZm8udmVyc2lvbiwgcGVyY2VudDogMTAwIH0pO1xuICB9KTtcbiAgYXV0b1VwZGF0ZXIub24oXCJlcnJvclwiLCAoZXJyKSA9PiB7XG4gICAgLy8gXHUwNDNFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzQVx1MDQzOCAoXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzNVx1MDQ0Mlx1MDQzOCwgXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDM3XHUwNDMwIFx1MDQzNVx1MDQ0OVx1MDQ1MSBcdTA0M0RcdTA0MzVcdTA0NDIpIFx1MjAxNCBcdTA0M0RcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDM3XHUwNDRCXHUwNDMyXHUwNDMwXHUwNDM1XHUwNDNDOyBcdTA0M0VcdTA0NDhcdTA0MzhcdTA0MzFcdTA0M0FcdTA0NDMgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDM4XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGIFx1MjAxNCBcdTA0MzRcdTA0MzBcdTA0NTFcdTA0M0MgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDQyXHUwNDRDXG4gICAgaWYgKHN0YXRlLnN0YXR1cyA9PT0gXCJkb3dubG9hZGluZ1wiKSB7XG4gICAgICBzZXRTdGF0ZSh7IHN0YXR1czogXCJhdmFpbGFibGVcIiwgZXJyb3I6IFN0cmluZygoZXJyIGFzIEVycm9yKT8ubWVzc2FnZSA/PyBlcnIpIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgY2hlY2sgPSAoKSA9PiB7XG4gICAgYXV0b1VwZGF0ZXIuY2hlY2tGb3JVcGRhdGVzKCkuY2F0Y2goKCkgPT4ge1xuICAgICAgLyogXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzNVx1MDQ0Mlx1MDQzOCBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDMyIFx1MjAxNCBcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzAgKi9cbiAgICB9KTtcbiAgfTtcbiAgY2hlY2soKTtcbiAgc2V0SW50ZXJ2YWwoY2hlY2ssIENIRUNLX0lOVEVSVkFMKTtcbn1cbiIsICIvKiogXHUwNDIxXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDRGXHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzMFx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQzRVx1MDQzMVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiwgXHUwNDNFXHUwNDMxXHUwNDQ5XHUwNDM1XHUwNDM1IFx1MDQzNFx1MDQzQlx1MDQ0RiBtYWluLVx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0Nlx1MDQzNVx1MDQ0MVx1MDQ0MVx1MDQzMCBcdTA0MzggXHUwNDM4XHUwNDNEXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDQ0XHUwNDM1XHUwNDM5XHUwNDQxXHUwNDMwICovXG5leHBvcnQgdHlwZSBVcGRhdGVTdGF0dXMgPSBcImlkbGVcIiB8IFwiYXZhaWxhYmxlXCIgfCBcImRvd25sb2FkaW5nXCIgfCBcImRvd25sb2FkZWRcIjtcblxuZXhwb3J0IGludGVyZmFjZSBVcGRhdGVTdGF0ZSB7XG4gIHN0YXR1czogVXBkYXRlU3RhdHVzO1xuICAvKiogXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDQzXHUwNDQ5XHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYgKi9cbiAgY3VycmVudFZlcnNpb246IHN0cmluZztcbiAgLyoqIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQ0RiwgXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzMiBcdTA0NDBcdTA0MzVcdTA0M0JcdTA0MzhcdTA0MzdcdTA0MzUgR2l0SHViICovXG4gIHZlcnNpb24/OiBzdHJpbmc7XG4gIC8qKiBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzNcdTA0NDBcdTA0MzVcdTA0NDFcdTA0NDEgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDQwXHUwNDQzXHUwNDM3XHUwNDNBXHUwNDM4IDBcdTIwMTMxMDAgKi9cbiAgcGVyY2VudD86IG51bWJlcjtcbiAgLyoqIGF1dG8gXHUyMDE0IFx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0OVx1MDQzOFx1MDQzQSBcdTA0NDFcdTA0MzBcdTA0M0MgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzOCBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDI7IG1hbnVhbCBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDM4XHUwNDMyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQ0RiwgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDMyXHUwNDMwXHUwNDM1XHUwNDNDIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Nlx1MDQ0MyBcdTA0NDBcdTA0MzVcdTA0M0JcdTA0MzhcdTA0MzdcdTA0MzAgKi9cbiAgbW9kZTogXCJhdXRvXCIgfCBcIm1hbnVhbFwiO1xuICB1cmw/OiBzdHJpbmc7XG4gIGVycm9yPzogc3RyaW5nO1xufVxuXG4vKiogXHUwNDIxXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNEXHUwNDM4XHUwNDMyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQzOCBcdTAwQUIxLjIuM1x1MDBCQiAvIFx1MDBBQnYxLjIuM1x1MDBCQjogdHJ1ZSwgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IGNhbmRpZGF0ZSBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzVcdTA0MzUgY3VycmVudCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGlzTmV3ZXJWZXJzaW9uKGNhbmRpZGF0ZTogc3RyaW5nLCBjdXJyZW50OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgY29uc3QgcGFyc2UgPSAodjogc3RyaW5nKTogbnVtYmVyW10gPT5cbiAgICB2XG4gICAgICAudHJpbSgpXG4gICAgICAucmVwbGFjZSgvXnYvaSwgXCJcIilcbiAgICAgIC5zcGxpdChcIi1cIilbMF1cbiAgICAgIC5zcGxpdChcIi5cIilcbiAgICAgIC5tYXAoKHgpID0+IHBhcnNlSW50KHgsIDEwKSB8fCAwKTtcbiAgY29uc3QgYSA9IHBhcnNlKGNhbmRpZGF0ZSk7XG4gIGNvbnN0IGIgPSBwYXJzZShjdXJyZW50KTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBNYXRoLm1heChhLmxlbmd0aCwgYi5sZW5ndGgpOyBpKyspIHtcbiAgICBjb25zdCB4ID0gYVtpXSA/PyAwO1xuICAgIGNvbnN0IHkgPSBiW2ldID8/IDA7XG4gICAgaWYgKHggIT09IHkpIHJldHVybiB4ID4geTtcbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG4iLCAiaW1wb3J0IER4ZlBhcnNlciBmcm9tIFwiZHhmLXBhcnNlclwiO1xuaW1wb3J0IHR5cGUgeyBEeGZHZW9tZXRyeSB9IGZyb20gXCIuL3R5cGVzXCI7XG5cbmludGVyZmFjZSBTZWcge1xuICB4MTogbnVtYmVyO1xuICB5MTogbnVtYmVyO1xuICB4MjogbnVtYmVyO1xuICB5MjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQ2lyY2xlIHtcbiAgY3g6IG51bWJlcjtcbiAgY3k6IG51bWJlcjtcbiAgcjogbnVtYmVyO1xufVxuXG5jb25zdCBFUFMgPSAxZS02O1xuXG5mdW5jdGlvbiB1bml0c1NjYWxlKGhlYWRlcjogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmRlZmluZWQpOiBudW1iZXIge1xuICBjb25zdCB2ID0gaGVhZGVyPy5bXCIkSU5TVU5JVFNcIl0gYXMgbnVtYmVyIHwgdW5kZWZpbmVkO1xuICAvLyAwLzQvXHUwNDNGXHUwNDNFIFx1MDQ0M1x1MDQzQ1x1MDQzRVx1MDQzQlx1MDQ0N1x1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RSBcdTIwMTQgXHUwNDNDXHUwNDNDOyAxIFx1MjAxNCBcdTA0MzRcdTA0NEVcdTA0MzlcdTA0M0MsIDIgXHUyMDE0IFx1MDQ0NFx1MDQ0M1x1MDQ0MiwgNSBcdTIwMTQgXHUwNDQxXHUwNDNDLCA2IFx1MjAxNCBcdTA0M0NcbiAgc3dpdGNoICh2KSB7XG4gICAgY2FzZSAxOlxuICAgICAgcmV0dXJuIDI1LjQ7XG4gICAgY2FzZSAyOlxuICAgICAgcmV0dXJuIDMwNC44O1xuICAgIGNhc2UgNTpcbiAgICAgIHJldHVybiAxMDtcbiAgICBjYXNlIDY6XG4gICAgICByZXR1cm4gMTAwMDtcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIDE7XG4gIH1cbn1cblxuLyoqIFx1MDQxN1x1MDQzMFx1MDQzQ1x1MDQ0Qlx1MDQzQVx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzggXHUwNDMyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQ0QiBcdTA0MzggXHUwNDQxXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0OVx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0MzNcdTA0M0UgKFx1MDQ0NFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQzQlx1MDQzMCBcdTA0NDhcdTA0M0RcdTA0NDNcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEYpLiAqL1xuZnVuY3Rpb24gY2hhaW5Mb29wcyhzZWdzOiBTZWdbXSk6IHsgYXJlYTogbnVtYmVyOyBwZXJpbWV0ZXI6IG51bWJlcjsgdzogbnVtYmVyOyBoOiBudW1iZXIgfVtdIHtcbiAgY29uc3QgcmVtYWluaW5nID0gWy4uLnNlZ3NdO1xuICBjb25zdCBsb29wczogeyBhcmVhOiBudW1iZXI7IHBlcmltZXRlcjogbnVtYmVyOyB3OiBudW1iZXI7IGg6IG51bWJlciB9W10gPSBbXTtcblxuICB3aGlsZSAocmVtYWluaW5nLmxlbmd0aCA+IDApIHtcbiAgICBjb25zdCBsb29wOiBTZWdbXSA9IFtyZW1haW5pbmcucG9wKCkhXTtcbiAgICBsZXQgY2xvc2VkID0gZmFsc2U7XG4gICAgd2hpbGUgKCFjbG9zZWQgJiYgcmVtYWluaW5nLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IHRhaWwgPSBsb29wW2xvb3AubGVuZ3RoIC0gMV0ueDI7XG4gICAgICBjb25zdCB0YWlsWSA9IGxvb3BbbG9vcC5sZW5ndGggLSAxXS55MjtcbiAgICAgIGxldCBpZHggPSByZW1haW5pbmcuZmluZEluZGV4KFxuICAgICAgICAocykgPT5cbiAgICAgICAgICAoTWF0aC5hYnMocy54MSAtIHRhaWwpIDwgRVBTICYmIE1hdGguYWJzKHMueTEgLSB0YWlsWSkgPCBFUFMpIHx8XG4gICAgICAgICAgKE1hdGguYWJzKHMueDIgLSB0YWlsKSA8IEVQUyAmJiBNYXRoLmFicyhzLnkyIC0gdGFpbFkpIDwgRVBTKSxcbiAgICAgICk7XG4gICAgICBpZiAoaWR4ID09PSAtMSkgYnJlYWs7XG4gICAgICBjb25zdCBzZWcgPSByZW1haW5pbmcuc3BsaWNlKGlkeCwgMSlbMF07XG4gICAgICBpZiAoTWF0aC5hYnMoc2VnLngyIC0gdGFpbCkgPCBFUFMgJiYgTWF0aC5hYnMoc2VnLnkyIC0gdGFpbFkpIDwgRVBTKSB7XG4gICAgICAgIGxvb3AucHVzaCh7IHgxOiBzZWcueDIsIHkxOiBzZWcueTIsIHgyOiBzZWcueDEsIHkyOiBzZWcueTEgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBsb29wLnB1c2goc2VnKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGhlYWQgPSBsb29wWzBdLngxO1xuICAgICAgY29uc3QgaGVhZFkgPSBsb29wWzBdLnkxO1xuICAgICAgY29uc3QgbGFzdCA9IGxvb3BbbG9vcC5sZW5ndGggLSAxXTtcbiAgICAgIGlmIChNYXRoLmFicyhsYXN0LngyIC0gaGVhZCkgPCBFUFMgJiYgTWF0aC5hYnMobGFzdC55MiAtIGhlYWRZKSA8IEVQUykgY2xvc2VkID0gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKCFjbG9zZWQpIGNvbnRpbnVlOyAvLyBcdTA0M0RcdTA0MzVcdTA0MzdcdTA0MzBcdTA0M0NcdTA0M0FcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDQzXHUwNDQyXHUwNDM4IFx1MDQzRFx1MDQzNSBcdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0MzdcdTA0NDNcdTA0NEVcdTA0NDIgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDXG5cbiAgICBsZXQgYXJlYSA9IDA7XG4gICAgbGV0IHBlcmltZXRlciA9IDA7XG4gICAgbGV0IG1pblggPSBJbmZpbml0eTtcbiAgICBsZXQgbWluWSA9IEluZmluaXR5O1xuICAgIGxldCBtYXhYID0gLUluZmluaXR5O1xuICAgIGxldCBtYXhZID0gLUluZmluaXR5O1xuICAgIGZvciAoY29uc3QgcyBvZiBsb29wKSB7XG4gICAgICBhcmVhICs9IHMueDEgKiBzLnkyIC0gcy54MiAqIHMueTE7XG4gICAgICBwZXJpbWV0ZXIgKz0gTWF0aC5oeXBvdChzLngyIC0gcy54MSwgcy55MiAtIHMueTEpO1xuICAgICAgbWluWCA9IE1hdGgubWluKG1pblgsIHMueDEsIHMueDIpO1xuICAgICAgbWluWSA9IE1hdGgubWluKG1pblksIHMueTEsIHMueTIpO1xuICAgICAgbWF4WCA9IE1hdGgubWF4KG1heFgsIHMueDEsIHMueDIpO1xuICAgICAgbWF4WSA9IE1hdGgubWF4KG1heFksIHMueTEsIHMueTIpO1xuICAgIH1cbiAgICBsb29wcy5wdXNoKHsgYXJlYTogTWF0aC5hYnMoYXJlYSkgLyAyLCBwZXJpbWV0ZXIsIHc6IG1heFggLSBtaW5YLCBoOiBtYXhZIC0gbWluWSB9KTtcbiAgfVxuICByZXR1cm4gbG9vcHM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhbmFseXplRHhmKHRleHQ6IHN0cmluZyk6IER4Zkdlb21ldHJ5IHtcbiAgY29uc3QgcGFyc2VyID0gbmV3IER4ZlBhcnNlcigpO1xuICBsZXQgcGFyc2VkOiB7IGVudGl0aWVzPzogdW5rbm93bltdOyBoZWFkZXI/OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB9O1xuICB0cnkge1xuICAgIHBhcnNlZCA9IHBhcnNlci5wYXJzZVN5bmModGV4dCkgYXMgdHlwZW9mIHBhcnNlZDtcbiAgfSBjYXRjaCB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDFEXHUwNDM1IFx1MDQ0M1x1MDQzNFx1MDQzMFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0NDJcdTA0NEMgRFhGLVx1MDQ0NFx1MDQzMFx1MDQzOVx1MDQzQlwiKTtcbiAgfVxuICBjb25zdCBzY2FsZSA9IHVuaXRzU2NhbGUocGFyc2VkPy5oZWFkZXIpO1xuXG4gIGNvbnN0IHNlZ3M6IFNlZ1tdID0gW107XG4gIGNvbnN0IGNpcmNsZXM6IENpcmNsZVtdID0gW107XG4gIGNvbnN0IHByZXZpZXdTZWdzOiBudW1iZXJbXVtdID0gW107XG4gIGNvbnN0IGFyY1BpZWNlczogeyBjeDogbnVtYmVyOyBjeTogbnVtYmVyOyByOiBudW1iZXI7IHN3ZWVwOiBudW1iZXI7IGNob3JkU3RhcnQ6IG51bWJlcjsgY2hvcmRFbmQ6IG51bWJlciB9W10gPSBbXTtcbiAgbGV0IG1pblggPSBJbmZpbml0eTtcbiAgbGV0IG1pblkgPSBJbmZpbml0eTtcbiAgbGV0IG1heFggPSAtSW5maW5pdHk7XG4gIGxldCBtYXhZID0gLUluZmluaXR5O1xuICBsZXQgY3V0TSA9IDA7XG5cbiAgY29uc3QgdHJhY2sgPSAoeDogbnVtYmVyLCB5OiBudW1iZXIpID0+IHtcbiAgICBpZiAoeCA8IG1pblgpIG1pblggPSB4O1xuICAgIGlmICh5IDwgbWluWSkgbWluWSA9IHk7XG4gICAgaWYgKHggPiBtYXhYKSBtYXhYID0geDtcbiAgICBpZiAoeSA+IG1heFkpIG1heFkgPSB5O1xuICB9O1xuXG4gIGZvciAoY29uc3QgZSBvZiAocGFyc2VkPy5lbnRpdGllcyA/PyBbXSkgYXMgUmVjb3JkPHN0cmluZywgbmV2ZXI+W10pIHtcbiAgICBjb25zdCB0eXBlID0gZS50eXBlIGFzIHN0cmluZztcbiAgICBpZiAodHlwZSA9PT0gXCJMSU5FXCIpIHtcbiAgICAgIGNvbnN0IHYgPSBlIGFzIHVua25vd24gYXMgeyB2ZXJ0aWNlczogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W10gfTtcbiAgICAgIGNvbnN0IFthLCBiXSA9IHYudmVydGljZXMgPz8gW107XG4gICAgICBpZiAoIWEgfHwgIWIpIGNvbnRpbnVlO1xuICAgICAgc2Vncy5wdXNoKHsgeDE6IGEueCAqIHNjYWxlLCB5MTogYS55ICogc2NhbGUsIHgyOiBiLnggKiBzY2FsZSwgeTI6IGIueSAqIHNjYWxlIH0pO1xuICAgICAgdHJhY2soYS54ICogc2NhbGUsIGEueSAqIHNjYWxlKTtcbiAgICAgIHRyYWNrKGIueCAqIHNjYWxlLCBiLnkgKiBzY2FsZSk7XG4gICAgICBwcmV2aWV3U2Vncy5wdXNoKFthLnggKiBzY2FsZSwgYS55ICogc2NhbGUsIGIueCAqIHNjYWxlLCBiLnkgKiBzY2FsZV0pO1xuICAgICAgY3V0TSArPSBNYXRoLmh5cG90KChiLnggLSBhLngpICogc2NhbGUsIChiLnkgLSBhLnkpICogc2NhbGUpIC8gMTAwMDtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiQ0lSQ0xFXCIpIHtcbiAgICAgIGNvbnN0IGMgPSBlIGFzIHVua25vd24gYXMgeyBjZW50ZXI6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfTsgcmFkaXVzOiBudW1iZXIgfTtcbiAgICAgIGlmICghYz8uY2VudGVyIHx8IGMucmFkaXVzID09IG51bGwpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgciA9IGMucmFkaXVzICogc2NhbGU7XG4gICAgICBjaXJjbGVzLnB1c2goeyBjeDogYy5jZW50ZXIueCAqIHNjYWxlLCBjeTogYy5jZW50ZXIueSAqIHNjYWxlLCByIH0pO1xuICAgICAgdHJhY2soYy5jZW50ZXIueCAqIHNjYWxlIC0gciwgYy5jZW50ZXIueSAqIHNjYWxlIC0gcik7XG4gICAgICB0cmFjayhjLmNlbnRlci54ICogc2NhbGUgKyByLCBjLmNlbnRlci55ICogc2NhbGUgKyByKTtcbiAgICAgIGN1dE0gKz0gKDIgKiBNYXRoLlBJICogcikgLyAxMDAwO1xuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gXCJMV1BPTFlMSU5FXCIgfHwgdHlwZSA9PT0gXCJQT0xZTElORVwiKSB7XG4gICAgICBjb25zdCB2ID0gZSBhcyB1bmtub3duIGFzIHsgdmVydGljZXM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfVtdOyBzaGFwZT86IGJvb2xlYW47IGNsb3NlZD86IGJvb2xlYW4gfTtcbiAgICAgIGNvbnN0IHB0cyA9ICh2LnZlcnRpY2VzID8/IFtdKS5tYXAoKHApID0+ICh7IHg6IHAueCAqIHNjYWxlLCB5OiBwLnkgKiBzY2FsZSB9KSk7XG4gICAgICBpZiAocHRzLmxlbmd0aCA8IDIpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgY2xvc2VkRmxhZyA9IHR5cGUgPT09IFwiTFdQT0xZTElORVwiID8gQm9vbGVhbih2LnNoYXBlKSA6IEJvb2xlYW4odi5jbG9zZWQpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwdHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29uc3QgYSA9IHB0c1tpXTtcbiAgICAgICAgY29uc3QgaXNDbG9zaW5nID0gaSA9PT0gcHRzLmxlbmd0aCAtIDE7XG4gICAgICAgIGlmIChpc0Nsb3NpbmcgJiYgIWNsb3NlZEZsYWcpIGJyZWFrO1xuICAgICAgICBjb25zdCBiID0gcHRzWyhpICsgMSkgJSBwdHMubGVuZ3RoXTtcbiAgICAgICAgc2Vncy5wdXNoKHsgeDE6IGEueCwgeTE6IGEueSwgeDI6IGIueCwgeTI6IGIueSB9KTtcbiAgICAgICAgcHJldmlld1NlZ3MucHVzaChbYS54LCBhLnksIGIueCwgYi55XSk7XG4gICAgICAgIHRyYWNrKGEueCwgYS55KTtcbiAgICAgICAgdHJhY2soYi54LCBiLnkpO1xuICAgICAgICBjdXRNICs9IE1hdGguaHlwb3QoYi54IC0gYS54LCBiLnkgLSBhLnkpIC8gMTAwMDtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiQVJDXCIpIHtcbiAgICAgIGNvbnN0IGMgPSBlIGFzIHVua25vd24gYXMge1xuICAgICAgICBjZW50ZXI6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfTtcbiAgICAgICAgcmFkaXVzOiBudW1iZXI7XG4gICAgICAgIHN0YXJ0QW5nbGU/OiBudW1iZXI7XG4gICAgICAgIGVuZEFuZ2xlPzogbnVtYmVyO1xuICAgICAgICBhbmdsZUxlbmd0aD86IG51bWJlcjtcbiAgICAgIH07XG4gICAgICBpZiAoIWM/LmNlbnRlciB8fCBjLnJhZGl1cyA9PSBudWxsKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHIgPSBjLnJhZGl1cyAqIHNjYWxlO1xuICAgICAgY29uc3QgY3ggPSBjLmNlbnRlci54ICogc2NhbGU7XG4gICAgICBjb25zdCBjeSA9IGMuY2VudGVyLnkgKiBzY2FsZTtcbiAgICAgIGNvbnN0IGEwID0gYy5zdGFydEFuZ2xlID8/IDA7XG4gICAgICBjb25zdCBzd2VlcCA9XG4gICAgICAgIGMuYW5nbGVMZW5ndGggIT0gbnVsbCAmJiBjLmFuZ2xlTGVuZ3RoID4gMFxuICAgICAgICAgID8gYy5hbmdsZUxlbmd0aFxuICAgICAgICAgIDogKGMuZW5kQW5nbGUgPz8gMCkgLSBhMCArICgoYy5lbmRBbmdsZSA/PyAwKSA8PSBhMCA/IDIgKiBNYXRoLlBJIDogMCk7XG4gICAgICBjdXRNICs9IChyICogc3dlZXApIC8gMTAwMDtcbiAgICAgIC8vIFx1MDQzNFx1MDQ0M1x1MDQzM1x1MDQzMCBcdTA0MzBcdTA0M0ZcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0NDFcdTA0MzhcdTA0M0NcdTA0MzhcdTA0NDBcdTA0NDNcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQ1XHUwNDNFXHUwNDQwXHUwNDM0XHUwNDMwXHUwNDNDXHUwNDM4IFx1MjAxNCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQ5XHUwNDMwXHUwNDM0XHUwNDM4LCBcdTA0MzdcdTA0MzBcdTA0M0NcdTA0NEJcdTA0M0FcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDMwIFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDFcdTA0M0NcdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzBcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoNiwgTWF0aC5jZWlsKChzd2VlcCAvICgyICogTWF0aC5QSSkpICogMzIpKTtcbiAgICAgIGNvbnN0IGNob3JkU3RhcnQgPSBzZWdzLmxlbmd0aDtcbiAgICAgIGxldCBwcmV2ID0geyB4OiBjeCArIHIgKiBNYXRoLmNvcyhhMCksIHk6IGN5ICsgciAqIE1hdGguc2luKGEwKSB9O1xuICAgICAgdHJhY2socHJldi54LCBwcmV2LnkpO1xuICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPD0gc3RlcHM7IGkrKykge1xuICAgICAgICBjb25zdCBhbmcgPSBhMCArIChzd2VlcCAqIGkpIC8gc3RlcHM7XG4gICAgICAgIGNvbnN0IHB0ID0geyB4OiBjeCArIHIgKiBNYXRoLmNvcyhhbmcpLCB5OiBjeSArIHIgKiBNYXRoLnNpbihhbmcpIH07XG4gICAgICAgIHNlZ3MucHVzaCh7IHgxOiBwcmV2LngsIHkxOiBwcmV2LnksIHgyOiBwdC54LCB5MjogcHQueSB9KTtcbiAgICAgICAgcHJldmlld1NlZ3MucHVzaChbcHJldi54LCBwcmV2LnksIHB0LngsIHB0LnldKTtcbiAgICAgICAgdHJhY2socHQueCwgcHQueSk7XG4gICAgICAgIHByZXYgPSBwdDtcbiAgICAgIH1cbiAgICAgIGFyY1BpZWNlcy5wdXNoKHsgY3gsIGN5LCByLCBzd2VlcCwgY2hvcmRTdGFydCwgY2hvcmRFbmQ6IHNlZ3MubGVuZ3RoIH0pO1xuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gXCJFTExJUFNFXCIpIHtcbiAgICAgIGNvbnN0IGMgPSBlIGFzIHVua25vd24gYXMge1xuICAgICAgICBjZW50ZXI6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfTtcbiAgICAgICAgbWFqb3JBeGlzRW5kUG9pbnQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfTtcbiAgICAgICAgYXhpc1JhdGlvPzogbnVtYmVyO1xuICAgICAgICBzdGFydEFuZ2xlRGVncmVlcz86IG51bWJlcjtcbiAgICAgICAgZW5kQW5nbGVEZWdyZWVzPzogbnVtYmVyO1xuICAgICAgfTtcbiAgICAgIGlmICghYz8uY2VudGVyIHx8ICFjLm1ham9yQXhpc0VuZFBvaW50KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHJ4ID0gTWF0aC5oeXBvdChjLm1ham9yQXhpc0VuZFBvaW50LngsIGMubWFqb3JBeGlzRW5kUG9pbnQueSkgKiBzY2FsZTtcbiAgICAgIGNvbnN0IHJ5ID0gcnggKiAoYy5heGlzUmF0aW8gPz8gMSk7XG4gICAgICBjb25zdCByb3QgPSBNYXRoLmF0YW4yKGMubWFqb3JBeGlzRW5kUG9pbnQueSwgYy5tYWpvckF4aXNFbmRQb2ludC54KTtcbiAgICAgIGNvbnN0IGEwID0gYy5zdGFydEFuZ2xlRGVncmVlcyA/PyAwO1xuICAgICAgY29uc3QgYTEgPSBjLmVuZEFuZ2xlRGVncmVlcyA/PyAyICogTWF0aC5QSTtcbiAgICAgIGxldCBwcmV2OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IDQ4OyBpKyspIHtcbiAgICAgICAgY29uc3QgdCA9IGEwICsgKChhMSAtIGEwKSAqIGkpIC8gNDg7XG4gICAgICAgIGNvbnN0IGV4ID0gcnggKiBNYXRoLmNvcyh0KTtcbiAgICAgICAgY29uc3QgZXkgPSByeSAqIE1hdGguc2luKHQpO1xuICAgICAgICBjb25zdCBwdCA9IHtcbiAgICAgICAgICB4OiBjLmNlbnRlci54ICogc2NhbGUgKyBleCAqIE1hdGguY29zKHJvdCkgLSBleSAqIE1hdGguc2luKHJvdCksXG4gICAgICAgICAgeTogYy5jZW50ZXIueSAqIHNjYWxlICsgZXggKiBNYXRoLnNpbihyb3QpICsgZXkgKiBNYXRoLmNvcyhyb3QpLFxuICAgICAgICB9O1xuICAgICAgICB0cmFjayhwdC54LCBwdC55KTtcbiAgICAgICAgaWYgKHByZXYpIHtcbiAgICAgICAgICBzZWdzLnB1c2goeyB4MTogcHJldi54LCB5MTogcHJldi55LCB4MjogcHQueCwgeTI6IHB0LnkgfSk7XG4gICAgICAgICAgcHJldmlld1NlZ3MucHVzaChbcHJldi54LCBwcmV2LnksIHB0LngsIHB0LnldKTtcbiAgICAgICAgICBjdXRNICs9IE1hdGguaHlwb3QocHQueCAtIHByZXYueCwgcHQueSAtIHByZXYueSkgLyAxMDAwO1xuICAgICAgICB9XG4gICAgICAgIHByZXYgPSBwdDtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiU1BMSU5FXCIpIHtcbiAgICAgIC8vIFx1MDQzMFx1MDQzRlx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQ0MVx1MDQzOFx1MDQzQ1x1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQ0RiBcdTA0M0ZcdTA0M0UgXHUwNDNFXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDNDIFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQzMFx1MDQzQyBcdTIwMTQgXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDM3XHUwNDNBXHUwNDNFIFx1MDQzQSBcdTA0NDBcdTA0MzVcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0M0NcdTA0NDMgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDQzIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzMFxuICAgICAgY29uc3QgdiA9IGUgYXMgdW5rbm93biBhcyB7IGNvbnRyb2xQb2ludHM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfVtdOyBjbG9zZWQ/OiBib29sZWFuIH07XG4gICAgICBjb25zdCBwdHMgPSAodi5jb250cm9sUG9pbnRzID8/IFtdKS5tYXAoKHApID0+ICh7IHg6IHAueCAqIHNjYWxlLCB5OiBwLnkgKiBzY2FsZSB9KSk7XG4gICAgICBpZiAocHRzLmxlbmd0aCA8IDIpIGNvbnRpbnVlO1xuICAgICAgaWYgKHYuY2xvc2VkICYmIHB0cy5sZW5ndGggPiAyKSBwdHMucHVzaChwdHNbMF0pO1xuICAgICAgbGV0IHByZXY6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICAgICAgZm9yIChjb25zdCBwdCBvZiBwdHMpIHtcbiAgICAgICAgdHJhY2socHQueCwgcHQueSk7XG4gICAgICAgIGlmIChwcmV2KSB7XG4gICAgICAgICAgc2Vncy5wdXNoKHsgeDE6IHByZXYueCwgeTE6IHByZXYueSwgeDI6IHB0LngsIHkyOiBwdC55IH0pO1xuICAgICAgICAgIHByZXZpZXdTZWdzLnB1c2goW3ByZXYueCwgcHJldi55LCBwdC54LCBwdC55XSk7XG4gICAgICAgICAgY3V0TSArPSBNYXRoLmh5cG90KHB0LnggLSBwcmV2LngsIHB0LnkgLSBwcmV2LnkpIC8gMTAwMDtcbiAgICAgICAgfVxuICAgICAgICBwcmV2ID0gcHQ7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gXHUwNDE0XHUwNDQzXHUwNDMzXHUwNDM4LCBcdTA0MzIgXHUwNDQxXHUwNDQzXHUwNDNDXHUwNDNDXHUwNDM1IFx1MDQ0MVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzQlx1MDQ0Rlx1MDQ0RVx1MDQ0OVx1MDQzOFx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDIChcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0UgXHUwNDM4IFx1MDQ0Mlx1MDQzRSBcdTA0MzZcdTA0MzUgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDNFKSBcdTIwMTQgXHUwNDREXHUwNDQyXHUwNDNFIFx1MDQzRVx1MDQ0Mlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNSxcbiAgLy8gXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDM4XHUwNDQxXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Rlx1MDQzQ1x1MDQzODogXHUwNDQzXHUwNDMxXHUwNDM4XHUwNDQwXHUwNDMwXHUwNDM1XHUwNDNDIFx1MDQzOFx1MDQ0NSBcdTA0NDVcdTA0M0VcdTA0NDBcdTA0MzRcdTA0NEIgXHUwNDM4IFx1MDQ0MFx1MDQzNVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQzNVx1MDQzQyBcdTA0M0FcdTA0MzBcdTA0M0EgQ0lSQ0xFXG4gIGNvbnN0IGdyb3VwcyA9IG5ldyBNYXA8c3RyaW5nLCB0eXBlb2YgYXJjUGllY2VzPigpO1xuICBmb3IgKGNvbnN0IGEgb2YgYXJjUGllY2VzKSB7XG4gICAgY29uc3Qga2V5ID0gYCR7YS5jeC50b0ZpeGVkKDEpfXwke2EuY3kudG9GaXhlZCgxKX18JHthLnIudG9GaXhlZCgxKX1gO1xuICAgIGNvbnN0IGFyciA9IGdyb3Vwcy5nZXQoa2V5KSA/PyBbXTtcbiAgICBhcnIucHVzaChhKTtcbiAgICBncm91cHMuc2V0KGtleSwgYXJyKTtcbiAgfVxuICBjb25zdCByZW1vdmVJZHggPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgY29uc3QgZHJvcFByZXZpZXcgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgZm9yIChjb25zdCBbLCBhcnJdIG9mIGdyb3Vwcykge1xuICAgIGNvbnN0IHN3ZWVwID0gYXJyLnJlZHVjZSgocywgYSkgPT4gcyArIE1hdGguYWJzKGEuc3dlZXApLCAwKTtcbiAgICBpZiAoc3dlZXAgPj0gMiAqIE1hdGguUEkgLSAwLjA1KSB7XG4gICAgICBjb25zdCB7IGN4LCBjeSwgciB9ID0gYXJyWzBdO1xuICAgICAgY2lyY2xlcy5wdXNoKHsgY3gsIGN5LCByIH0pO1xuICAgICAgZm9yIChjb25zdCBhIG9mIGFycikge1xuICAgICAgICBmb3IgKGxldCBpID0gYS5jaG9yZFN0YXJ0OyBpIDwgYS5jaG9yZEVuZDsgaSsrKSB7XG4gICAgICAgICAgcmVtb3ZlSWR4LmFkZChpKTtcbiAgICAgICAgICBkcm9wUHJldmlldy5hZGQoaSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgaWYgKHJlbW92ZUlkeC5zaXplKSB7XG4gICAgZm9yIChsZXQgaSA9IHNlZ3MubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGlmIChyZW1vdmVJZHguaGFzKGkpKSB7XG4gICAgICAgIHNlZ3Muc3BsaWNlKGksIDEpO1xuICAgICAgICBwcmV2aWV3U2Vncy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgbG9vcHMgPSBjaGFpbkxvb3BzKHNlZ3MpO1xuICBjb25zdCB3ID0gbWF4WCA+IG1pblggPyBtYXhYIC0gbWluWCA6IDA7XG4gIGNvbnN0IGggPSBtYXhZID4gbWluWSA/IG1heFkgLSBtaW5ZIDogMDtcblxuICAvLyBcdTA0MTJcdTA0M0RcdTA0MzVcdTA0NDhcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwIFx1MjAxNCBcdTA0M0ZcdTA0MzVcdTA0NDJcdTA0M0JcdTA0NEYgXHUwNDQxIFx1MDQzRFx1MDQzMFx1MDQzOFx1MDQzMVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzNVx1MDQzOSBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDlcdTA0MzBcdTA0MzRcdTA0NENcdTA0NEU7IFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0MzVcdTA0NDJcdTA0M0JcdTA0MzggXHUyMDE0IFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOC9cdTA0M0ZcdTA0MzBcdTA0MzdcdTA0NEJcbiAgbGV0IG91dGVyQXJlYSA9IDA7XG4gIGxldCBob2xlc0FyZWEgPSAwO1xuICBjb25zdCBjdXRvdXRzOiB7IGFyZWFNMjogbnVtYmVyOyB3TW06IG51bWJlcjsgaE1tOiBudW1iZXIgfVtdID0gW107XG4gIGNvbnN0IG91dGVySWR4ID0gbG9vcHMucmVkdWNlKChtaSwgbCwgaSkgPT4gKGwuYXJlYSA+IGxvb3BzW21pXS5hcmVhID8gaSA6IG1pKSwgMCk7XG4gIGxvb3BzLmZvckVhY2goKGwsIGkpID0+IHtcbiAgICBpZiAoaSA9PT0gb3V0ZXJJZHgpIHtcbiAgICAgIG91dGVyQXJlYSA9IGwuYXJlYTtcbiAgICB9IGVsc2Uge1xuICAgICAgaG9sZXNBcmVhICs9IGwuYXJlYTtcbiAgICAgIGN1dG91dHMucHVzaCh7IGFyZWFNMjogcm91bmQ5KGwuYXJlYSAvIDFlNiksIHdNbTogcm91bmQxKGwudyksIGhNbTogcm91bmQxKGwuaCkgfSk7XG4gICAgfVxuICB9KTtcbiAgY29uc3QgaG9sZUxpbWl0ID0gTWF0aC5taW4odywgaCkgLyAyIHx8IEluZmluaXR5O1xuICBjb25zdCBob2xlc0J5RCA9IG5ldyBNYXA8bnVtYmVyLCBudW1iZXI+KCk7XG4gIGZvciAoY29uc3QgYyBvZiBjaXJjbGVzKSB7XG4gICAgY3V0TSArPSAwOyAvLyBcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzAgXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4IFx1MDQ0M1x1MDQzNlx1MDQzNSBcdTA0NDNcdTA0NDdcdTA0NDJcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzNSBcdTA0NDFcdTA0NDNcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzVcdTA0MzlcbiAgICBpZiAoYy5yICogMiA8IGhvbGVMaW1pdCkge1xuICAgICAgaG9sZXNBcmVhICs9IE1hdGguUEkgKiBjLnIgKiogMjtcbiAgICAgIGNvbnN0IGQgPSByb3VuZDEoYy5yICogMik7XG4gICAgICBob2xlc0J5RC5zZXQoZCwgKGhvbGVzQnlELmdldChkKSA/PyAwKSArIDEpO1xuICAgIH1cbiAgfVxuICBjb25zdCBob2xlcyA9IFsuLi5ob2xlc0J5RC5lbnRyaWVzKCldLm1hcCgoW2QsIG5dKSA9PiAoeyBkLCBuIH0pKTtcblxuICByZXR1cm4ge1xuICAgIGN1dExlbmd0aE06IHJvdW5kNChjdXRNKSxcbiAgICBob2xlcyxcbiAgICBhcmVhTTI6IHJvdW5kOShvdXRlckFyZWEgLyAxZTYpLFxuICAgIGhvbGVzQXJlYU0yOiByb3VuZDkoaG9sZXNBcmVhIC8gMWU2KSxcbiAgICBib3VuZHNNbTogeyB3OiByb3VuZDEodyksIGg6IHJvdW5kMShoKSB9LFxuICAgIGNvbnRvdXJzOiBsb29wcy5sZW5ndGggKyBjaXJjbGVzLmxlbmd0aCxcbiAgICBwcmV2aWV3OiB7XG4gICAgICBzZWdzOiBwcmV2aWV3U2VncyxcbiAgICAgIGNpcmNsZXM6IGNpcmNsZXMubWFwKChjKSA9PiBbYy5jeCwgYy5jeSwgYy5yXSksXG4gICAgfSxcbiAgICBjdXRvdXRzLFxuICB9O1xufVxuXG5jb25zdCByb3VuZDQgPSAoeDogbnVtYmVyKSA9PiBNYXRoLnJvdW5kKHggKiAxMDAwMCkgLyAxMDAwMDtcbmNvbnN0IHJvdW5kOSA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoeCAqIDFlOSkgLyAxZTk7XG5jb25zdCByb3VuZDEgPSAoeDogbnVtYmVyKSA9PiBNYXRoLnJvdW5kKHggKiAxMCkgLyAxMDtcbiIsICJpbXBvcnQgZnMgZnJvbSBcIm5vZGU6ZnNcIjtcbmltcG9ydCBwYXRoIGZyb20gXCJub2RlOnBhdGhcIjtcbmltcG9ydCB0eXBlIHsgTWF0ZXJpYWwsIFRhcmlmZnMgfSBmcm9tIFwiLi90eXBlc1wiO1xuaW1wb3J0IHsgZGVmYXVsdFRhcmlmZnMsIGRlZmF1bHRNYXRlcmlhbHMsIGRlZmF1bHRTaGVldCwgREVGQVVMVF9NT0RFTCB9IGZyb20gXCIuL2RlZmF1bHRzXCI7XG5pbXBvcnQgeyBlbmNyeXB0U2VjcmV0LCBkZWNyeXB0U2VjcmV0IH0gZnJvbSBcIi4vY3J5cHRvXCI7XG5pbXBvcnQge1xuICBTQ0hFTUFfVkVSU0lPTixcbiAgaGFzTGVnYWN5VGFyaWZmcyxcbiAgbWlncmF0ZU1hdGVyaWFscyxcbiAgbWlncmF0ZVRhcmlmZnMsXG4gIG1pZ3JhdGVTZXR0aW5nc1NuYXBzaG90LFxuICBtaWdyYXRlTWF0ZXJpYWxTbmFwc2hvdCxcbiAgdHlwZSBNaWdyYXRlZFNldHRpbmdzU25hcHNob3QsXG59IGZyb20gXCIuL21pZ3JhdGVcIjtcblxuLy8gXHUwNDQwXHUwNDM1XHUwNDREXHUwNDNBXHUwNDQxXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDQxXHUwNDNFXHUwNDMyXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDM4XHUwNDNDXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4IChcdTA0NDJcdTA0MzVcdTA0NDFcdTA0NDJcdTA0NEIgXHUwNDM4IHJlbmRlcmVyKVxuZXhwb3J0IHsgREVGQVVMVF9NT0RFTCwgU0NIRU1BX1ZFUlNJT04sIG1pZ3JhdGVTZXR0aW5nc1NuYXBzaG90LCBtaWdyYXRlTWF0ZXJpYWxTbmFwc2hvdCB9O1xuZXhwb3J0IHR5cGUgeyBNaWdyYXRlZFNldHRpbmdzU25hcHNob3QgfTtcblxuLyoqIFx1MDQxQ1x1MDQzMFx1MDQ0MVx1MDQzQVx1MDQzMCBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0MzAsIFx1MDQzQVx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQ0M1x1MDQ0RSBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDM4XHUwNDNEXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDQ0XHUwNDM1XHUwNDM5XHUwNDQxIFx1MDQzMlx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzRSBcdTA0NDBcdTA0MzVcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3XHUwNDMwICovXG5leHBvcnQgY29uc3QgS0VZX01BU0sgPSBcIlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlwiO1xuXG4vKiogXHUwNDI1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDNCXHUwNDM4XHUwNDQ5XHUwNDM1IFx1MjAxNCBKU09OLVx1MDQ0NFx1MDQzMFx1MDQzOVx1MDQzQiBcdTA0MzIgdXNlckRhdGEgKFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0M0RcdTA0MzBcdTA0NDJcdTA0MzhcdTA0MzJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNDXHUwNDNFXHUwNDM0XHUwNDQzXHUwNDNCXHUwNDM1XHUwNDM5LCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDlcdTA0MzUgXHUwNDQxXHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDMwIC5leGUpICovXG5leHBvcnQgdHlwZSBEYiA9IHN0cmluZztcblxuZXhwb3J0IGludGVyZmFjZSBTZXR0aW5ncyB7XG4gIGFwaUtleTogc3RyaW5nO1xuICBtb2RlbDogc3RyaW5nO1xuICAvKiogXHUwNDEyXHUwNDM1XHUwNDQwXHUwNDQxXHUwNDM4XHUwNDRGIFx1MDQ0NFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzMCBcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzhcdTA0NDRcdTA0M0VcdTA0MzI6IDMgXHUyMDE0IFx1MDQzRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzOCBcdTA0M0VcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzksIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NDMsIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzOCBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0NDMsIFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzMCBcdTA0MzIgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDM1ICovXG4gIHNjaGVtYT86IG51bWJlcjtcbiAgdGFyaWZmczogVGFyaWZmcztcbiAgbWF0ZXJpYWxzOiBNYXRlcmlhbFtdO1xuICAvKiogXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0MiBcdTA0M0ZcdTA0M0UgXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFICovXG4gIHNoZWV0OiB7IHc6IG51bWJlcjsgaDogbnVtYmVyOyBrZXJmOiBudW1iZXIgfTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDYWxjdWxhdGlvbiB7XG4gIGlkOiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIHN0YXR1czogXCJkcmFmdFwiIHwgXCJyZWFkeVwiO1xuICBjcmVhdGVkQXQ6IHN0cmluZztcbiAgdG90YWw6IG51bWJlcjtcbiAgcXR5OiBudW1iZXI7XG4gIHBheWxvYWQ6IHN0cmluZztcbn1cblxuaW50ZXJmYWNlIFN0b3JlIHtcbiAgc2V0dGluZ3M/OiBTZXR0aW5ncztcbiAgaGlzdG9yeTogQ2FsY3VsYXRpb25bXTtcbn1cblxuZnVuY3Rpb24gbG9hZChmaWxlOiBEYik6IFN0b3JlIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4geyBoaXN0b3J5OiBbXSwgLi4uKEpTT04ucGFyc2UoZnMucmVhZEZpbGVTeW5jKGZpbGUsIFwidXRmOFwiKSkgYXMgT21pdDxTdG9yZSwgXCJoaXN0b3J5XCI+ICYgUGFydGlhbDxTdG9yZT4pIH07XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB7IGhpc3Rvcnk6IFtdIH07XG4gIH1cbn1cblxuZnVuY3Rpb24gcGVyc2lzdChmaWxlOiBEYiwgc3RvcmU6IFN0b3JlKTogdm9pZCB7XG4gIGZzLm1rZGlyU3luYyhwYXRoLmRpcm5hbWUoZmlsZSksIHsgcmVjdXJzaXZlOiB0cnVlIH0pO1xuICBmcy53cml0ZUZpbGVTeW5jKGZpbGUsIEpTT04uc3RyaW5naWZ5KHN0b3JlLCBudWxsLCAxKSwgXCJ1dGY4XCIpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlU2NoZW1hKGRiOiBEYik6IHZvaWQge1xuICBwZXJzaXN0KGRiLCBsb2FkKGRiKSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRTZXR0aW5ncyhkYjogRGIsIG9wdHM/OiB7IG1hc2tLZXk/OiBib29sZWFuIH0pOiBTZXR0aW5ncyB7XG4gIGNvbnN0IGQgPSBkZWZhdWx0VGFyaWZmcygpO1xuICBjb25zdCBzOiBQYXJ0aWFsPFNldHRpbmdzPiA9XG4gICAgbG9hZChkYikuc2V0dGluZ3MgPz8ge1xuICAgICAgYXBpS2V5OiBcIlwiLFxuICAgICAgbW9kZWw6IERFRkFVTFRfTU9ERUwsXG4gICAgICB0YXJpZmZzOiBkLFxuICAgICAgbWF0ZXJpYWxzOiBkZWZhdWx0TWF0ZXJpYWxzKCksXG4gICAgICBzaGVldDogZGVmYXVsdFNoZWV0KCksXG4gICAgfTtcbiAgY29uc3QgcHJldlNjaGVtYSA9IHR5cGVvZiBzLnNjaGVtYSA9PT0gXCJudW1iZXJcIiAmJiBOdW1iZXIuaXNGaW5pdGUocy5zY2hlbWEpID8gcy5zY2hlbWEgOiAwO1xuICBjb25zdCB0YXJpZmZzID0gbWlncmF0ZVRhcmlmZnMocy50YXJpZmZzLCBkLCBwcmV2U2NoZW1hKTtcbiAgY29uc3QgZnVsbDogU2V0dGluZ3MgPSB7XG4gICAgLi4uKHMgYXMgU2V0dGluZ3MpLFxuICAgIC8vIFx1MDQ0N1x1MDQ0Mlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0MzRcdTA0MzAgXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDMyXHUwNDQwXHUwNDMwXHUwNDQ5XHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQ0QiBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDMwIChzY2hlbWEgMylcbiAgICBzY2hlbWE6IFNDSEVNQV9WRVJTSU9OLFxuICAgIC8vIFx1MDQzQ1x1MDQzRVx1MDQzNFx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MzdcdTA0MzBcdTA0NDRcdTA0MzhcdTA0M0FcdTA0NDFcdTA0MzhcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzA6IFx1MDQzMlx1MDQ0Qlx1MDQzMVx1MDQzRVx1MDQ0MCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEUgXHUwNDNEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDM1XHUwNDNEXG4gICAgbW9kZWw6IERFRkFVTFRfTU9ERUwsXG4gICAgc2hlZXQ6IHMuc2hlZXQgPz8gZGVmYXVsdFNoZWV0KCksXG4gICAgdGFyaWZmcyxcbiAgICBtYXRlcmlhbHM6IG1pZ3JhdGVNYXRlcmlhbHMocy5tYXRlcmlhbHMgPz8gZGVmYXVsdE1hdGVyaWFscygpLCB0YXJpZmZzLCBwcmV2U2NoZW1hKSxcbiAgfTtcbiAgZnVsbC5hcGlLZXkgPSBkZWNyeXB0U2VjcmV0KGZ1bGwuYXBpS2V5KTtcbiAgaWYgKG9wdHM/Lm1hc2tLZXkgJiYgZnVsbC5hcGlLZXkpIGZ1bGwuYXBpS2V5ID0gS0VZX01BU0s7XG4gIHJldHVybiBmdWxsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZVNldHRpbmdzKGRiOiBEYiwgczogU2V0dGluZ3MpOiB2b2lkIHtcbiAgLy8gXHUwNDNDXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDMwIFx1MjAxNCBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDcgXHUwNDNEXHUwNDM1IFx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzMFx1MDQzNVx1MDQzQzsgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzQSBcdTA0M0NcdTA0MzBcdTA0NDFcdTA0M0FcdTA0MzUgXHUwNDM0XHUwNDNFXHUwNDNGXHUwNDM4XHUwNDQxXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQ0MVx1MDQzOFx1MDQzQ1x1MDQzMlx1MDQzRVx1MDQzQlx1MDQ0QiBcdTA0MzIgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDM1LCBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDMyXHUwNDQxXHUwNDUxIFx1MDQzNVx1MDQ0OVx1MDQ1MVxuICAvLyBcdTA0M0RcdTA0MzUgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0NyAoXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1IFx1MDQ0MVx1MDQzQlx1MDQ0M1x1MDQ0N1x1MDQzMFx1MDQzOVx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0MzBcdTA0MzJcdTA0M0FcdTA0MzAgXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwIFx1MDQzN1x1MDQzMFx1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQzQlx1MDQzMCBcdTA0MzFcdTA0NEIgXHUwNDQxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDUxXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0NylcbiAgY29uc3Qgc3RvcmVkOiBTZXR0aW5ncyA9IHMuYXBpS2V5LmluY2x1ZGVzKEtFWV9NQVNLKVxuICAgID8geyAuLi5zLCBhcGlLZXk6IGdldFNldHRpbmdzKGRiKS5hcGlLZXkgfVxuICAgIDogcztcbiAgLy8gc2NoZW1hIDMgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDM4XHUwNDNDLCBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzNFx1MDQzMFx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDNcdTA0MzZcdTA0MzUgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0NFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzMCAoXHUwNDM4XHUwNDM3IGdldFNldHRpbmdzKSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDMyIFx1MDQzRFx1MDQzOFx1MDQ0NSBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDQ1IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzNVx1MDQzOTtcbiAgLy8gXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzMFx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzNSwgXHUwNDQxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDUxXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQ0Rlx1MDQzQ1x1MDQ0M1x1MDQ0RSwgXHUwNDNEXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzQ1x1MDQzNVx1MDQ0N1x1MDQzMFx1MDQzNVx1MDQzQyBcdTIwMTQgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQ0M1x1MDQ0RVx1MDQ0OVx1MDQzNVx1MDQzQyBcdTA0NDdcdTA0NDJcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzggXHUwNDNFXHUwNDNEXHUwNDM4IFx1MDQzQ1x1MDQzOFx1MDQzM1x1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0RVx1MDQ0MlxuICBjb25zdCBuZXh0U2NoZW1hID1cbiAgICBzdG9yZWQuc2NoZW1hID09PSBTQ0hFTUFfVkVSU0lPTiB8fCAoc3RvcmVkLnNjaGVtYSA9PSBudWxsICYmICFoYXNMZWdhY3lUYXJpZmZzKHN0b3JlZCkpXG4gICAgICA/IFNDSEVNQV9WRVJTSU9OXG4gICAgICA6IHN0b3JlZC5zY2hlbWE7XG4gIGNvbnN0IG91dDogU2V0dGluZ3MgPSB7XG4gICAgLi4uc3RvcmVkLFxuICAgIHNjaGVtYTogbmV4dFNjaGVtYSxcbiAgICBtb2RlbDogREVGQVVMVF9NT0RFTCxcbiAgICBhcGlLZXk6IHN0b3JlZC5hcGlLZXkgPyBlbmNyeXB0U2VjcmV0KHN0b3JlZC5hcGlLZXkpIDogXCJcIixcbiAgfTtcbiAgY29uc3Qgc3RvcmUgPSBsb2FkKGRiKTtcbiAgc3RvcmUuc2V0dGluZ3MgPSBvdXQ7XG4gIHBlcnNpc3QoZGIsIHN0b3JlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGxpc3RIaXN0b3J5KGRiOiBEYik6IENhbGN1bGF0aW9uW10ge1xuICByZXR1cm4gbG9hZChkYikuaGlzdG9yeTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVDYWxjdWxhdGlvbihkYjogRGIsIGM6IENhbGN1bGF0aW9uKTogdm9pZCB7XG4gIGNvbnN0IHN0b3JlID0gbG9hZChkYik7XG4gIHN0b3JlLmhpc3RvcnkucHVzaChjKTtcbiAgcGVyc2lzdChkYiwgc3RvcmUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdXBkYXRlQ2FsY3VsYXRpb24oZGI6IERiLCBjOiBDYWxjdWxhdGlvbik6IHZvaWQge1xuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xuICBzdG9yZS5oaXN0b3J5ID0gc3RvcmUuaGlzdG9yeS5tYXAoKHgpID0+ICh4LmlkID09PSBjLmlkID8gYyA6IHgpKTtcbiAgcGVyc2lzdChkYiwgc3RvcmUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGVsZXRlQ2FsY3VsYXRpb24oZGI6IERiLCBpZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IHN0b3JlID0gbG9hZChkYik7XG4gIHN0b3JlLmhpc3RvcnkgPSBzdG9yZS5oaXN0b3J5LmZpbHRlcigoeCkgPT4geC5pZCAhPT0gaWQpO1xuICBwZXJzaXN0KGRiLCBzdG9yZSk7XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBNYXRlcmlhbCwgVGFyaWZmcywgV2VsZFByaWNlVGllciB9IGZyb20gXCIuL3R5cGVzXCI7XG5cbi8qKiBcdTA0MUNcdTA0M0VcdTA0MzRcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDE4XHUwNDE4IFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgKFx1MDQzMVx1MDQ0Qlx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQ0RiwgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDNFIFx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzgpICovXG5leHBvcnQgY29uc3QgREVGQVVMVF9NT0RFTCA9IFwiZ3B0LTYtbHVuYVwiO1xuXG4vKiogXHUwNDE0XHUwNDM1XHUwNDQ0XHUwNDNFXHUwNDNCXHUwNDQyXHUwNDNEXHUwNDMwXHUwNDRGIChcdTA0NDFcdTA0MzhcdTA0M0RcdTA0NDJcdTA0MzVcdTA0NDJcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYpIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0NDZcdTA0MzVcdTA0M0QgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0M0MgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNSBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzAgXHUyMDE0IFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQzMFx1MDQ0RiBcdTA0MzggXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQ0NSBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0M0VcdTA0MzIgKi9cbmZ1bmN0aW9uIGRlZmF1bHRXZWxkVGllcnMoKTogV2VsZFByaWNlVGllcltdIHtcbiAgcmV0dXJuIFtcbiAgICB7IHRoaWNrbmVzc01tOiAxLCBwcmljZVBlck1ldGVyOiA1MDAgfSxcbiAgICB7IHRoaWNrbmVzc01tOiAxLjUsIHByaWNlUGVyTWV0ZXI6IDUyMCB9LFxuICAgIHsgdGhpY2tuZXNzTW06IDIsIHByaWNlUGVyTWV0ZXI6IDU2MCB9LFxuICAgIHsgdGhpY2tuZXNzTW06IDMsIHByaWNlUGVyTWV0ZXI6IDY0MCB9LFxuICAgIHsgdGhpY2tuZXNzTW06IDQsIHByaWNlUGVyTWV0ZXI6IDgwMCB9LFxuICAgIHsgdGhpY2tuZXNzTW06IDUsIHByaWNlUGVyTWV0ZXI6IDEwNDAgfSxcbiAgICB7IHRoaWNrbmVzc01tOiA2LCBwcmljZVBlck1ldGVyOiAxMzYwIH0sXG4gICAgeyB0aGlja25lc3NNbTogOCwgcHJpY2VQZXJNZXRlcjogMTYwMCB9LFxuICAgIHsgdGhpY2tuZXNzTW06IDEwLCBwcmljZVBlck1ldGVyOiAxOTAwIH0sXG4gICAgeyB0aGlja25lc3NNbTogMTIsIHByaWNlUGVyTWV0ZXI6IDIyMDAgfSxcbiAgICB7IHRoaWNrbmVzc01tOiAxNiwgcHJpY2VQZXJNZXRlcjogMjcwMCB9LFxuICAgIHsgdGhpY2tuZXNzTW06IDIwLCBwcmljZVBlck1ldGVyOiAzMjAwIH0sXG4gIF07XG59XG5cbi8qKlxuICogXHUwNDIxXHUwNDM4XHUwNDNEXHUwNDQyXHUwNDM1XHUwNDQyXHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDM4XHUwNDM1IFx1MDQzNFx1MDQzNVx1MDQ0NFx1MDQzRVx1MDQzQlx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzhcdTA0NDRcdTA0NEIgKFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MFx1MDQ0QiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0RiwgXHUwNDNEXHUwNDM1IFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQzRVx1MDQ0N1x1MDQzOFx1MDQzOSBcdTA0M0ZcdTA0NDBcdTA0MzBcdTA0MzlcdTA0NDEpLFxuICogXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDMwXHUwNDNBXHUwNDQyXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzMiBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzlcdTA0M0FcdTA0MzBcdTA0NDUuIFx1MDQyMFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzMCBcdTA0MzggXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwIFx1MDQzN1x1MDQzMFx1MDQzNFx1MDQzMFx1MDQzRFx1MDQ0QiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDNBXHUwNDQwXHUwNDM1XHUwNDQyXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRCAoXHUwNDNDXHUwNDNDKSxcbiAqIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMCBcdTIwMTQgXHUwNDNGXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQ0MyBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzguIFx1MDQxRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzOCBcdTA0M0VcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzkgXHUwNDNGXHUwNDNFIFx1MDQ0M1x1MDQzQ1x1MDQzRVx1MDQzQlx1MDQ0N1x1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RSAwICUuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBkZWZhdWx0VGFyaWZmcygpOiBUYXJpZmZzIHtcbiAgcmV0dXJuIHtcbiAgICB3YXN0ZVJhdGU6IDAuMTUsXG4gICAgYmVuZFByaWNlUmFuZ2VzOiBbXG4gICAgICB7XG4gICAgICAgIG1heEhhbGZQZXJpbU1tOiA0OTksXG4gICAgICAgIHRpZXJzOiBbXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogMSwgcHJpY2VFYWNoOiAyNSB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDEuNSwgcHJpY2VFYWNoOiAyOCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDIsIHByaWNlRWFjaDogMzAgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiAzLCBwcmljZUVhY2g6IDQwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogNCwgcHJpY2VFYWNoOiA1MCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDUsIHByaWNlRWFjaDogNjAgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiA2LCBwcmljZUVhY2g6IDcwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogOCwgcHJpY2VFYWNoOiA5MCB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbWF4SGFsZlBlcmltTW06IDE1MDAsXG4gICAgICAgIHRpZXJzOiBbXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogMSwgcHJpY2VFYWNoOiA1MCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDEuNSwgcHJpY2VFYWNoOiA1NiB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDIsIHByaWNlRWFjaDogNjAgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiAzLCBwcmljZUVhY2g6IDgwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogNCwgcHJpY2VFYWNoOiAxMDAgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiA1LCBwcmljZUVhY2g6IDEyMCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDYsIHByaWNlRWFjaDogMTQwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogOCwgcHJpY2VFYWNoOiAxODAgfSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIG1heEhhbGZQZXJpbU1tOiAzMDAwLFxuICAgICAgICB0aWVyczogW1xuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDEsIHByaWNlRWFjaDogNzUgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiAxLjUsIHByaWNlRWFjaDogODQgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiAyLCBwcmljZUVhY2g6IDkwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogMywgcHJpY2VFYWNoOiAxMjAgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiA0LCBwcmljZUVhY2g6IDE1MCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDUsIHByaWNlRWFjaDogMTgwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogNiwgcHJpY2VFYWNoOiAyMTAgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiA4LCBwcmljZUVhY2g6IDI3MCB9LFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICBdLFxuICAgIHppbmNQZXJUb246IDM2MDAwLFxuICAgIG1hcmt1cFBjdDogMCxcbiAgICBjdXRNYXJrdXBQY3Q6IDAsXG4gICAgYmVuZE1hcmt1cFBjdDogMCxcbiAgICB3ZWxkTWFya3VwUGN0OiAwLFxuICAgIHppbmNNYXJrdXBQY3Q6IDAsXG4gICAgcGllcmNlRWFjaDogMTAsXG4gICAgZ2FwQnlUaGlja25lc3M6IFtcbiAgICAgIHsgdGhpY2tuZXNzTW06IDEsIGdhcE1tOiAzIH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAxLjUsIGdhcE1tOiAzIH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAyLCBnYXBNbTogMyB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMywgZ2FwTW06IDUgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDQsIGdhcE1tOiA1IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiA1LCBnYXBNbTogNSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogNiwgZ2FwTW06IDUgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDgsIGdhcE1tOiA2IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAxMCwgZ2FwTW06IDYgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDEyLCBnYXBNbTogNiB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMTYsIGdhcE1tOiA4IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAyMCwgZ2FwTW06IDggfSxcbiAgICBdLFxuICAgIGN1dFBlck1ldGVyOiAzNSxcbiAgICBjdXRQcmljZVRpZXJzOiBbXG4gICAgICB7IHRoaWNrbmVzc01tOiAxLCBwcmljZVBlck1ldGVyOiAyOCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMS41LCBwcmljZVBlck1ldGVyOiAyOCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMiwgcHJpY2VQZXJNZXRlcjogMjggfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDMsIHByaWNlUGVyTWV0ZXI6IDM1IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiA0LCBwcmljZVBlck1ldGVyOiAzNSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogNSwgcHJpY2VQZXJNZXRlcjogMzUgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDYsIHByaWNlUGVyTWV0ZXI6IDM1IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiA4LCBwcmljZVBlck1ldGVyOiA0OSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMTAsIHByaWNlUGVyTWV0ZXI6IDQ5IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAxMiwgcHJpY2VQZXJNZXRlcjogNDkgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDE2LCBwcmljZVBlck1ldGVyOiA3MCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMjAsIHByaWNlUGVyTWV0ZXI6IDcwIH0sXG4gICAgXSxcbiAgICB3ZWxkUGVyTWV0ZXI6IDgwMCxcbiAgICB3ZWxkUHJpY2VUaWVyczogZGVmYXVsdFdlbGRUaWVycygpLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGVmYXVsdE1hdGVyaWFscygpOiBNYXRlcmlhbFtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogXCJzdDNcIixcbiAgICAgIG5hbWU6IFwiXHUwNDIxXHUwNDQyMyAoXHUwNDQ3XHUwNDUxXHUwNDQwXHUwNDNEXHUwNDMwXHUwNDRGKVwiLFxuICAgICAgZGVuc2l0eTogNzg1MCxcbiAgICAgIHByaWNlUGVyVG9uOiA3NTAwMCxcbiAgICAgIHByaWNlVGllcnM6IFtcbiAgICAgICAgeyB0aGlja25lc3NNbTogMSwgcHJpY2VQZXJUb246IDgwMDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDEuNSwgcHJpY2VQZXJUb246IDgwMDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDIsIHByaWNlUGVyVG9uOiA4MDAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiAzLCBwcmljZVBlclRvbjogNzUwMDAgfSxcbiAgICAgICAgeyB0aGlja25lc3NNbTogNCwgcHJpY2VQZXJUb246IDc1MDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDUsIHByaWNlUGVyVG9uOiA3MjAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiA2LCBwcmljZVBlclRvbjogNzIwMDAgfSxcbiAgICAgICAgeyB0aGlja25lc3NNbTogOCwgcHJpY2VQZXJUb246IDcyMDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDEwLCBwcmljZVBlclRvbjogNzAwMDAgfSxcbiAgICAgICAgeyB0aGlja25lc3NNbTogMTIsIHByaWNlUGVyVG9uOiA3MDAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiAxNiwgcHJpY2VQZXJUb246IDcwMDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDIwLCBwcmljZVBlclRvbjogNzAwMDAgfSxcbiAgICAgIF0sXG4gICAgICBub1ppbmM6IGZhbHNlLFxuICAgICAgcGllcmNlRWFjaDogMTAsXG4gICAgICB3ZWxkUHJpY2VUaWVyczogZGVmYXVsdFdlbGRUaWVycygpLFxuICAgIH0sXG4gICAgeyBpZDogXCIwOWcyc1wiLCBuYW1lOiBcIjA5XHUwNDEzMlx1MDQyMSAoXHUwNDNEXHUwNDM4XHUwNDM3XHUwNDNBXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDMzXHUwNDM4XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGKVwiLCBkZW5zaXR5OiA3ODUwLCBwcmljZVBlclRvbjogODIwMDAsIG5vWmluYzogZmFsc2UsIHBpZXJjZUVhY2g6IDEwLCB3ZWxkUHJpY2VUaWVyczogZGVmYXVsdFdlbGRUaWVycygpIH0sXG4gICAgeyBpZDogXCJpbm94XCIsIG5hbWU6IFwiXHUwNDFEXHUwNDM1XHUwNDQwXHUwNDM2XHUwNDMwXHUwNDMyXHUwNDM1XHUwNDM5XHUwNDNBXHUwNDMwIEFJU0kgMzA0XCIsIGRlbnNpdHk6IDc5MDAsIHByaWNlUGVyVG9uOiAyNjAwMDAsIG5vWmluYzogdHJ1ZSwgcGllcmNlRWFjaDogMTUsIHdlbGRQcmljZVRpZXJzOiBkZWZhdWx0V2VsZFRpZXJzKCkgfSxcbiAgICB7IGlkOiBcImFsdVwiLCBuYW1lOiBcIlx1MDQxMFx1MDQzQlx1MDQ0RVx1MDQzQ1x1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0MTBcdTA0MUNcdTA0MzNcIiwgZGVuc2l0eTogMjcwMCwgcHJpY2VQZXJUb246IDMyMDAwMCwgbm9aaW5jOiB0cnVlLCBwaWVyY2VFYWNoOiAxMiwgd2VsZFByaWNlVGllcnM6IGRlZmF1bHRXZWxkVGllcnMoKSB9LFxuICBdO1xufVxuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0MiBcdTA0M0ZcdTA0M0UgXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFLCBcdTA0M0NcdTA0M0MgKi9cbmV4cG9ydCBmdW5jdGlvbiBkZWZhdWx0U2hlZXQoKSB7XG4gIHJldHVybiB7IHc6IDEyNTAsIGg6IDI1MDAsIGtlcmY6IDMgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVDaXBoZXJpdiwgY3JlYXRlRGVjaXBoZXJpdiwgcmFuZG9tQnl0ZXMsIGNyZWF0ZUhhc2ggfSBmcm9tIFwibm9kZTpjcnlwdG9cIjtcblxuY29uc3QgU0VDUkVUID0gXCJyYXNjaGV0LWFwcDo6b2Mtc2s6OnYxXCI7XG5cbmZ1bmN0aW9uIGtleUJ5dGVzKCk6IEJ1ZmZlciB7XG4gIHJldHVybiBjcmVhdGVIYXNoKFwic2hhMjU2XCIpLnVwZGF0ZShTRUNSRVQpLmRpZ2VzdCgpO1xufVxuXG4vKiogXHUwNDI4XHUwNDM4XHUwNDQ0XHUwNDQwXHUwNDQzXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzNVx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQ0MiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0MzhcdTA0NDFcdTA0M0FcdTA0MzU6IFx1MDBBQmVuYzpcdTAwQkIgKyBiYXNlNjQoaXYgKyBjaXBoZXJ0ZXh0KSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGVuY3J5cHRTZWNyZXQocGxhaW46IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IGl2ID0gcmFuZG9tQnl0ZXMoMTIpO1xuICBjb25zdCBjaXBoZXIgPSBjcmVhdGVDaXBoZXJpdihcImFlcy0yNTYtZ2NtXCIsIGtleUJ5dGVzKCksIGl2KTtcbiAgY29uc3QgZW5jID0gQnVmZmVyLmNvbmNhdChbY2lwaGVyLnVwZGF0ZShwbGFpbiwgXCJ1dGY4XCIpLCBjaXBoZXIuZmluYWwoKV0pO1xuICBjb25zdCB0YWcgPSBjaXBoZXIuZ2V0QXV0aFRhZygpO1xuICByZXR1cm4gYGVuYzoke0J1ZmZlci5jb25jYXQoW2l2LCB0YWcsIGVuY10pLnRvU3RyaW5nKFwiYmFzZTY0XCIpfWA7XG59XG5cbi8qKiBcdTA0MjBcdTA0MzBcdTA0NDFcdTA0NDhcdTA0MzhcdTA0NDRcdTA0NDBcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwMEFCZW5jOlx1MjAyNlx1MDBCQjsgXHUwNDNFXHUwNDMxXHUwNDRCXHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQ0MVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNBXHUwNDMwXHUwNDNBIFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0QyAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlY3J5cHRTZWNyZXQoc3RvcmVkOiBzdHJpbmcpOiBzdHJpbmcge1xuICBpZiAoIXN0b3JlZC5zdGFydHNXaXRoKFwiZW5jOlwiKSkgcmV0dXJuIHN0b3JlZDtcbiAgY29uc3QgYnVmID0gQnVmZmVyLmZyb20oc3RvcmVkLnNsaWNlKDQpLCBcImJhc2U2NFwiKTtcbiAgY29uc3QgaXYgPSBidWYuc3ViYXJyYXkoMCwgMTIpO1xuICBjb25zdCB0YWcgPSBidWYuc3ViYXJyYXkoMTIsIDI4KTtcbiAgY29uc3QgZW5jID0gYnVmLnN1YmFycmF5KDI4KTtcbiAgY29uc3QgZGVjaXBoZXIgPSBjcmVhdGVEZWNpcGhlcml2KFwiYWVzLTI1Ni1nY21cIiwga2V5Qnl0ZXMoKSwgaXYpO1xuICBkZWNpcGhlci5zZXRBdXRoVGFnKHRhZyk7XG4gIHJldHVybiBCdWZmZXIuY29uY2F0KFtkZWNpcGhlci51cGRhdGUoZW5jKSwgZGVjaXBoZXIuZmluYWwoKV0pLnRvU3RyaW5nKFwidXRmOFwiKTtcbn1cbiIsICJleHBvcnQgdHlwZSBPcGVyYXRpb25LZXkgPSBcImN1dFwiIHwgXCJiZW5kXCIgfCBcIndlbGRcIiB8IFwiemluY1wiO1xuXG5leHBvcnQgaW50ZXJmYWNlIE1hdGVyaWFsIHtcbiAgaWQ6IHN0cmluZztcbiAgbmFtZTogc3RyaW5nO1xuICAvKiogXHUwNDNBXHUwNDMzL1x1MDQzQ1x1MDBCMyAqL1xuICBkZW5zaXR5OiBudW1iZXI7XG4gIC8qKiBcdTIwQkQgXHUwNDM3XHUwNDMwIFx1MDQ0Mlx1MDQzRVx1MDQzRFx1MDQzRFx1MDQ0MyBcdTIwMTQgXHUwNDMxXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCAoXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IHByaWNlVGllcnMgXHUwNDNEXHUwNDM1IFx1MDQzN1x1MDQzMFx1MDQzNFx1MDQzMFx1MDQzRFx1MDQ0QikgKi9cbiAgcHJpY2VQZXJUb246IG51bWJlcjtcbiAgLyoqIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzdcdTA0MzAgXHUwNDQyXHUwNDNFXHUwNDNEXHUwNDNEXHUwNDQzIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0FcdTA0NDBcdTA0MzVcdTA0NDJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEOyBcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDNEXHUwNDM1IFx1MDQzN1x1MDQzMFx1MDQzNFx1MDQzMFx1MDQzRFx1MDQ0QiBcdTIwMTQgcHJpY2VQZXJUb24gKi9cbiAgcHJpY2VUaWVycz86IFByaWNlVGllcltdO1xuICBub1ppbmM6IGJvb2xlYW47XG4gIC8qKiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQzMCAoXHUwNDMyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4KSBcdTA0M0JcdTA0MzBcdTA0MzdcdTA0MzVcdTA0NDBcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQ0RFx1MDQ0Mlx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzAsIFx1MjBCRC9cdTA0NDhcdTA0NDI7IFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0M0RcdTA0MzUgXHUwNDM3XHUwNDMwXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDMwIFx1MjAxNCB0YXJpZmZzLnBpZXJjZUVhY2ggKi9cbiAgcGllcmNlRWFjaD86IG51bWJlcjtcbiAgLyoqIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzQyBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDREXHUwNDQyXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQzMDsgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzRFx1MDQzNSBcdTA0MzdcdTA0MzBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzAgXHUyMDE0IFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDM4XHUwNDM3IFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0NFx1MDQzRVx1MDQzMiAqL1xuICB3ZWxkUHJpY2VUaWVycz86IFdlbGRQcmljZVRpZXJbXTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBHYXBDb2VmZiB7XG4gIC8qKiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwLCBcdTA0M0NcdTA0M0MgKi9cbiAgdGhpY2tuZXNzTW06IG51bWJlcjtcbiAgZ2FwTW06IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBQcmljZVRpZXIge1xuICAvKiogXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMCwgXHUwNDNDXHUwNDNDICovXG4gIHRoaWNrbmVzc01tOiBudW1iZXI7XG4gIHByaWNlUGVyVG9uOiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQ3V0UHJpY2VUaWVyIHtcbiAgLyoqIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzAsIFx1MDQzQ1x1MDQzQyAqL1xuICB0aGlja25lc3NNbTogbnVtYmVyO1xuICAvKiogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDNDICovXG4gIHByaWNlUGVyTWV0ZXI6IG51bWJlcjtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzM1x1MDQzOFx1MDQzMSBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDNBXHUwNDQwXHUwNDM1XHUwNDQyXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQ0QiBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzAgKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmVuZFByaWNlVGllciB7XG4gIC8qKiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwLCBcdTA0M0NcdTA0M0MgKi9cbiAgdGhpY2tuZXNzTW06IG51bWJlcjtcbiAgLyoqIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzM1x1MDQzOFx1MDQzMSAqL1xuICBwcmljZUVhY2g6IG51bWJlcjtcbn1cblxuLyoqIFx1MDQxNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzAgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IChcdTA0NDhcdTA0MzhcdTA0NDBcdTA0MzhcdTA0M0RcdTA0MzAgKyBcdTA0MzJcdTA0NEJcdTA0NDFcdTA0M0VcdTA0NDJcdTA0MzApOiBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0NEYgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MDQ0Nlx1MDQzNVx1MDQzRCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDMwXHUwNDNDICovXG5leHBvcnQgaW50ZXJmYWNlIEJlbmRSYW5nZVByaWNlIHtcbiAgLyoqIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0NVx1MDQzRFx1MDQ0Rlx1MDQ0RiBcdTA0MzNcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDQzXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDQwXHUwNDMwIFx1MDQzMlx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRSwgXHUwNDNDXHUwNDNDICovXG4gIG1heEhhbGZQZXJpbU1tOiBudW1iZXI7XG4gIC8qKiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0MzNcdTA0MzhcdTA0MzEgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNSBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzAgKi9cbiAgdGllcnM6IEJlbmRQcmljZVRpZXJbXTtcbn1cblxuLyoqIFx1MDQyNFx1MDQzOFx1MDQzQVx1MDQ0MVx1MDQzOFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0NEIgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDQzXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDQwXHUwNDMwIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0Mzg6IFx1MDQzNFx1MDQzRSA0OTksIDUwMFx1MjAxMzE1MDAsIFx1MDQ0MVx1MDQzMlx1MDQ0Qlx1MDQ0OFx1MDQzNSAxNTAwIFx1MDQzNFx1MDQzRSAzMDAwIFx1MDQzQ1x1MDQzQyAqL1xuZXhwb3J0IGNvbnN0IEJFTkRfUkFOR0VTOiB7IG1heEhhbGZQZXJpbU1tOiBudW1iZXI7IGxhYmVsOiBzdHJpbmcgfVtdID0gW1xuICB7IG1heEhhbGZQZXJpbU1tOiA0OTksIGxhYmVsOiBcIlx1MDQzNFx1MDQzRSA0OTkgXHUwNDNDXHUwNDNDXCIgfSxcbiAgeyBtYXhIYWxmUGVyaW1NbTogMTUwMCwgbGFiZWw6IFwiNTAwXHUyMDEzMTUwMCBcdTA0M0NcdTA0M0NcIiB9LFxuICB7IG1heEhhbGZQZXJpbU1tOiAzMDAwLCBsYWJlbDogXCJcdTA0NDFcdTA0MzJcdTA0NEJcdTA0NDhcdTA0MzUgMTUwMCBcdTA0MzRcdTA0M0UgMzAwMCBcdTA0M0NcdTA0M0NcIiB9LFxuXTtcblxuZXhwb3J0IGludGVyZmFjZSBXZWxkUHJpY2VUaWVyIHtcbiAgLyoqIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzAsIFx1MDQzQ1x1MDQzQyAqL1xuICB0aGlja25lc3NNbTogbnVtYmVyO1xuICAvKiogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDNDICovXG4gIHByaWNlUGVyTWV0ZXI6IG51bWJlcjtcbiAgLyoqIFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MiBcdTA0NDhcdTA0MzJcdTA0MzAgXHUyMDE0IFx1MDQ0MVx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0ZcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDM4IChcdTA0M0RcdTA0MzBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDAgXHUwMEFCMlx1MjAxMzNcdTAwQkIpLCBcdTA0M0RcdTA0MzAgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDQzIFx1MDQzRFx1MDQzNSBcdTA0MzJcdTA0M0JcdTA0MzhcdTA0NEZcdTA0MzVcdTA0NDIgKi9cbiAgbGVnTGFiZWw/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgVGFyaWZmcyB7XG4gIHdhc3RlUmF0ZTogbnVtYmVyO1xuICAvKiogXHUwNDMxXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzM1x1MDQzOFx1MDQzMSAoXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIGZhbGxiYWNrIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0VcdTA0NDdcdTA0MzVcdTA0M0RcdTA0NEMgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDQ1IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzOFx1MDQzQVx1MDQzRVx1MDQzMiBcdTA0MzFcdTA0MzVcdTA0MzcgYmVuZFByaWNlUmFuZ2VzKSAqL1xuICBiZW5kRWFjaD86IG51bWJlcjtcbiAgLyoqIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzM1x1MDQzOFx1MDQzMSBcdTA0M0ZcdTA0M0UgXHUwNDM0XHUwNDM4XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDNEXHUwNDMwXHUwNDNDIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzMCBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzggKi9cbiAgYmVuZFByaWNlUmFuZ2VzOiBCZW5kUmFuZ2VQcmljZVtdO1xuICB6aW5jUGVyVG9uOiBudW1iZXI7XG4gIC8qKiBcdTA0MzhcdTA0NDJcdTA0M0VcdTA0MzNcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0QiwgJSAqL1xuICBtYXJrdXBQY3Q6IG51bWJlcjtcbiAgLyoqIFx1MDQzRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0M0VcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzggXHUwMEFCXHUwNDFCXHUwNDMwXHUwNDM3XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzMFx1MDBCQiwgJSBcdTIwMTQgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzQSBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0NDMgXHUwNDM4IFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzNSAqL1xuICBjdXRNYXJrdXBQY3Q6IG51bWJlcjtcbiAgLyoqIFx1MDQzRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0M0VcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzggXHUwMEFCXHUwNDEzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwXHUwMEJCLCAlICovXG4gIGJlbmRNYXJrdXBQY3Q6IG51bWJlcjtcbiAgLyoqIFx1MDQzRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0M0VcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzggXHUwMEFCXHUwNDIxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwXHUwMEJCLCAlICovXG4gIHdlbGRNYXJrdXBQY3Q6IG51bWJlcjtcbiAgLyoqIFx1MDQzRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0M0VcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzggXHUwMEFCXHUwNDI2XHUwNDM4XHUwNDNEXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDM1XHUwMEJCLCAlICovXG4gIHppbmNNYXJrdXBQY3Q6IG51bWJlcjtcbiAgLyoqIFx1MjBCRCBcdTA0MzdcdTA0MzAgXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDNEIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQiAoXHUwNDMyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDQzKSBcdTA0M0JcdTA0MzBcdTA0MzdcdTA0MzVcdTA0NDBcdTA0MzAgXHUyMDE0IFx1MDQzN1x1MDQzMFx1MDQzRlx1MDQzMFx1MDQ0MVx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAsIFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0NDMgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzRFx1MDQzNSBcdTA0MzdcdTA0MzBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDRGICovXG4gIHBpZXJjZUVhY2g6IG51bWJlcjtcbiAgLyoqIFx1MDQzN1x1MDQzMFx1MDQzN1x1MDQzRVx1MDQ0MCBcdTA0M0NcdTA0MzVcdTA0MzZcdTA0MzRcdTA0NDMgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRGXHUwNDNDXHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzUgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNSBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzAgKi9cbiAgZ2FwQnlUaGlja25lc3M6IEdhcENvZWZmW107XG4gIC8qKiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0M0MgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNSAoXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzAgXHUyMDE0IGN1dFBlck1ldGVyKSAqL1xuICBjdXRQcmljZVRpZXJzOiBDdXRQcmljZVRpZXJbXTtcbiAgLyoqIFx1MDQzMVx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0M0MgKGZhbGxiYWNrKSAqL1xuICBjdXRQZXJNZXRlcjogbnVtYmVyO1xuICAvKiogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDNDIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwIChcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzMCBcdTIwMTQgd2VsZFBlck1ldGVyKSAqL1xuICB3ZWxkUHJpY2VUaWVyczogV2VsZFByaWNlVGllcltdO1xuICAvKiogXHUwNDMxXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzQyAoZmFsbGJhY2spICovXG4gIHdlbGRQZXJNZXRlcjogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFdlbGQge1xuICBsZW5ndGhNOiBudW1iZXI7XG4gIC8qKiBcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUwNDQ4XHUwNDMyXHUwNDMwIFx1MDQzOFx1MDQzNyBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEJcdTA0NDUgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDNBXHUwNDNFXHUwNDMyL1BERjsgXHUwNDNEXHUwNDMwIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQ0MyBcdTA0M0RcdTA0MzUgXHUwNDMyXHUwNDNCXHUwNDM4XHUwNDRGXHUwNDM1XHUwNDQyIFx1MjAxNCBcdTA0M0VcdTA0M0RcdTA0MzAgXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDUxXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwICovXG4gIGxlZ01tPzogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNtZXRhSW5wdXQge1xuICBjdXRMZW5ndGhNOiBudW1iZXI7XG4gIGhvbGVzOiB7IGQ6IG51bWJlcjsgbjogbnVtYmVyIH1bXTtcbiAgYXJlYU0yOiBudW1iZXI7XG4gIGhvbGVzQXJlYU0yOiBudW1iZXI7XG4gIC8qKiBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDAgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IChcdTA0NDhcdTA0MzhcdTA0NDBcdTA0MzhcdTA0M0RcdTA0MzAgKyBcdTA0MzJcdTA0NEJcdTA0NDFcdTA0M0VcdTA0NDJcdTA0MzAgXHUwNDNGXHUwNDNFIERYRiBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDMyXHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDNEXHUwNDQzXHUwNDRFKSwgXHUwNDNDXHUwNDNDIFx1MjAxNCBcdTA0M0ZcdTA0M0UgXHUwNDNEXHUwNDM1XHUwNDNDXHUwNDQzIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzggKi9cbiAgaGFsZlBlcmltTW06IG51bWJlcjtcbiAgdGhpY2tuZXNzTW06IG51bWJlcjtcbiAgYmVuZHM6IG51bWJlcjtcbiAgd2VsZHM6IFdlbGRbXTtcbiAgbWF0ZXJpYWw6IE1hdGVyaWFsIHwgbnVsbDtcbiAgcXR5OiBudW1iZXI7XG4gIG9wZXJhdGlvbnM6IE9wZXJhdGlvbktleVtdO1xuICAvKiogXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCIFx1MDQzN1x1MDQzMFx1MDQzQVx1MDQzMFx1MDQzN1x1MDQ0N1x1MDQzOFx1MDQzQVx1MDQzMCAoXHUwNDM0XHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDNFXHUwNDM1KSBcdTIwMTQgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCBcdTA0MzhcdTA0NDFcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgKi9cbiAgY3VzdG9tZXJNZXRhbDogYm9vbGVhbjtcbiAgLyoqIFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQzQlx1MDQzRSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzIgKFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzRVx1MDQzQSkgXHUwNDNCXHUwNDMwXHUwNDM3XHUwNDM1XHUwNDQwXHUwNDMwICovXG4gIHBpZXJjaW5nczogbnVtYmVyO1xuICAvKiogXHUwNDQ4XHUwNDQyXHUwNDQzXHUwNDNBIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzNVx1MDQzOSBcdTA0MzIgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDM1OyAwID0gXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDNBXHUwNDMwIFx1MDQzRFx1MDQzNSBcdTA0MzdcdTA0MzBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzAgKi9cbiAgcGFydHNQZXJTaGVldDogbnVtYmVyO1xuICAvKiogXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNDXHUwNDM1XHUwNDQwIFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMCBcdTA0MzIgXHUwNDNDXHUwNDNDICovXG4gIHNoZWV0OiB7IHc6IG51bWJlcjsgaDogbnVtYmVyIH0gfCBudWxsO1xuICAvKiogXHUwNDMyXHUwNDM1XHUwNDQxIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCBcdTA0MzJcdTA0NDBcdTA0NDNcdTA0NDdcdTA0M0RcdTA0NDNcdTA0NEUgKFx1MDQzQVx1MDQzRVx1MDQzM1x1MDQzNFx1MDQzMCBEWEYgXHUwNDNEXHUwNDM1XHUwNDQyLCBcdTA0MzAgXHUwNDMyXHUwNDM1XHUwNDQxIFx1MDQzRFx1MDQ0M1x1MDQzNlx1MDQzNVx1MDQzRCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwL1x1MDQ0Nlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RikgKi9cbiAgbWFudWFsV2VpZ2h0S2c/OiBudW1iZXIgfCBudWxsO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNtZXRhUm93IHtcbiAga2V5OiBPcGVyYXRpb25LZXkgfCBcIm1ldGFsXCI7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIGFtb3VudDogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIE1ldGFsSW5mbyB7XG4gIHNoZWV0czogbnVtYmVyO1xuICBwYXJ0c1BlclNoZWV0OiBudW1iZXI7XG4gIHNoZWV0V2VpZ2h0S2c6IG51bWJlcjtcbiAgc2hlZXRDb3N0OiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU21ldGFSZXN1bHQge1xuICByb3dzOiBTbWV0YVJvd1tdO1xuICB0b3RhbDogbnVtYmVyO1xuICB1bml0VG90YWw6IG51bWJlcjtcbiAgd2VpZ2h0S2c6IG51bWJlcjtcbiAgbWV0YWxJbmZvOiBNZXRhbEluZm8gfCBudWxsO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIER4Zkdlb21ldHJ5IHtcbiAgY3V0TGVuZ3RoTTogbnVtYmVyO1xuICBob2xlczogeyBkOiBudW1iZXI7IG46IG51bWJlciB9W107XG4gIGFyZWFNMjogbnVtYmVyO1xuICBob2xlc0FyZWFNMjogbnVtYmVyO1xuICBib3VuZHNNbTogeyB3OiBudW1iZXI7IGg6IG51bWJlciB9O1xuICAvKiogXHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDNFIFx1MDQzN1x1MDQzMFx1MDQzQ1x1MDQzQVx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0Qlx1MDQ0NSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0M0VcdTA0MzIgPSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzIgKFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzRVx1MDQzQSkgXHUwNDNCXHUwNDMwXHUwNDM3XHUwNDM1XHUwNDQwXHUwNDMwICovXG4gIGNvbnRvdXJzOiBudW1iZXI7XG4gIHByZXZpZXc6IHtcbiAgICBzZWdzOiBudW1iZXJbXVtdO1xuICAgIGNpcmNsZXM6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdO1xuICB9O1xuICAvKiogXHUwNDMyXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzN1x1MDQzMFx1MDQzQ1x1MDQzQVx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0Qlx1MDQzNSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0NEIgXHUyMDE0IFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTA0MzggXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDRCIChcdTA0MzJcdTA0NEJcdTA0NDdcdTA0NDJcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDM4XHUwNDM3IFx1MDQzMlx1MDQzNVx1MDQ0MVx1MDQzMCwgXHUwNDM0XHUwNDNFXHUwNDMxXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzQSBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0NDMpICovXG4gIGN1dG91dHM6IHsgYXJlYU0yOiBudW1iZXI7IHdNbTogbnVtYmVyOyBoTW06IG51bWJlciB9W107XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgRHJhd2luZ0RhdGEge1xuICBiZW5kczogbnVtYmVyO1xuICB3ZWxkczogV2VsZFtdO1xufVxuXG5leHBvcnQgY29uc3Qgcm91bmQyID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCgoeCArIE51bWJlci5FUFNJTE9OKSAqIDEwMCkgLyAxMDA7XG4iLCAiaW1wb3J0IHsgcm91bmQyLCB0eXBlIE1hdGVyaWFsLCB0eXBlIE1ldGFsSW5mbywgdHlwZSBPcGVyYXRpb25LZXksIHR5cGUgU21ldGFJbnB1dCwgdHlwZSBTbWV0YVJlc3VsdCwgdHlwZSBTbWV0YVJvdywgdHlwZSBUYXJpZmZzIH0gZnJvbSBcIi4vdHlwZXNcIjtcblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NEIgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwLCBcdTA0M0NcdTA0M0MgXHUyMDE0IFx1MDQ0OFx1MDQzMFx1MDQzMyBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDQ1IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQSBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDYgXHUwNDQ2XHUwNDM1XHUwNDNEICovXG5leHBvcnQgY29uc3QgU1REX1RISUNLTkVTU0VTID0gWzEsIDEuNSwgMiwgMywgNCwgNSwgNiwgOCwgMTAsIDEyLCAxNiwgMjBdO1xuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0QiBcdTA0NDhcdTA0MzJcdTA0MzAgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDQ1IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQzOSwgXHUwNDNDXHUwNDNDIFx1MjAxNCBcdTA0M0RcdTA0NDNcdTA0MzZcdTA0M0RcdTA0NEIgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0NcdTA0MzhcdTA0MzNcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzggXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDRCIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCAqL1xuZXhwb3J0IGNvbnN0IFNURF9MRUdTID0gWzMsIDQsIDUsIDYsIDgsIDEwXTtcblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NEIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0NiBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzgsIFx1MDQzQ1x1MDQzQyAoOCBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzksIFx1MDQzQVx1MDQzMFx1MDQzQSBcdTA0MzIgXHUwNDQyXHUwNDM4XHUwNDNGXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDQ1IFx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzOVx1MDQ0MVx1MDQzMFx1MDQ0NSkgKi9cbmV4cG9ydCBjb25zdCBTVERfQkVORF9USElDS05FU1NFUyA9IFsxLCAxLjUsIDIsIDMsIDQsIDUsIDYsIDhdO1xuXG4vKipcbiAqIFx1MDQxN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzhcdTA0MzcgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDRCIFx1MDBBQlx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCBcdTIxOTIgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwXHUwMEJCOiBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDNFXHUwNDMyXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1LFxuICogXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1IFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzOVx1MDQ0OFx1MDQzNVx1MDQzNSBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgKFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0NDBcdTA0MzBcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDFcdTA0NDJcdTA0MzJcdTA0MzUgXHUyMDE0IFx1MDQzMVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzNVx1MDQzNSwgXHUwNDQyLlx1MDQzNS4gXHUwNDMxXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDM1IFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0MVx1MDQ0Mlx1MDQ0Qlx1MDQzOSBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gbG9va3VwQnlLZXk8VD4ocm93czogVFtdIHwgdW5kZWZpbmVkLCBrZXk6IGtleW9mIFQsIHZhbHVlOiBudW1iZXIpOiBUIHwgbnVsbCB7XG4gIGlmICghcm93cz8ubGVuZ3RoKSByZXR1cm4gbnVsbDtcbiAgbGV0IGJlc3Q6IFQgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJlc3RLZXkgPSAwO1xuICBsZXQgYmVzdERpZmYgPSBJbmZpbml0eTtcbiAgZm9yIChjb25zdCByIG9mIHJvd3MpIHtcbiAgICBjb25zdCBrID0gTnVtYmVyKHJba2V5XSk7XG4gICAgaWYgKCFOdW1iZXIuaXNGaW5pdGUoaykpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGRpZmYgPSBNYXRoLmFicyhrIC0gdmFsdWUpO1xuICAgIGlmIChkaWZmIDwgYmVzdERpZmYgLSAxZS05IHx8IChNYXRoLmFicyhkaWZmIC0gYmVzdERpZmYpIDw9IDFlLTkgJiYgayA+IGJlc3RLZXkpKSB7XG4gICAgICBiZXN0ID0gcjtcbiAgICAgIGJlc3RLZXkgPSBrO1xuICAgICAgYmVzdERpZmYgPSBkaWZmO1xuICAgIH1cbiAgfVxuICByZXR1cm4gYmVzdDtcbn1cblxuLyoqIFx1MDQxN1x1MDQzMFx1MDQzN1x1MDQzRVx1MDQ0MCBcdTA0M0NcdTA0MzVcdTA0MzZcdTA0MzRcdTA0NDMgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRGXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEICovXG5leHBvcnQgZnVuY3Rpb24gZ2FwRm9yKHRhcmlmZnM6IFRhcmlmZnMsIHRoaWNrbmVzc01tOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gbG9va3VwQnlLZXkodGFyaWZmcy5nYXBCeVRoaWNrbmVzcywgXCJ0aGlja25lc3NNbVwiLCB0aGlja25lc3NNbSk/LmdhcE1tID8/IDM7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgTmVzdFBvc2l0aW9uIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIE5lc3RSZXN1bHQge1xuICBjb3VudDogbnVtYmVyO1xuICBwb3NpdGlvbnM6IE5lc3RQb3NpdGlvbltdO1xufVxuXG4vKipcbiAqIFx1MDQxQVx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQzNFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0RcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzhcdTA0M0RcdTA0MzMgXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDNEXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDQ1IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzNVx1MDQzOTogXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDRCIFx1MDQ0MSBcdTA0MzJcdTA0NEJcdTA0MzFcdTA0M0VcdTA0NDBcdTA0M0VcdTA0M0MgXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4LFxuICogXHUwNDNFXHUwNDQyXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGIFx1MDQzRVx1MDQ0MiBcdTA0M0FcdTA0NDBcdTA0MzBcdTA0NEYgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwIFx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0MzdcdTA0M0VcdTA0NDAgXHUwNDNDXHUwNDM1XHUwNDM2XHUwNDM0XHUwNDQzIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0Rlx1MDQzQ1x1MDQzOCBcdTIwMTQgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDM0XHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFLiBcdTA0MTRcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDBcdTA0M0NcdTA0MzhcdTA0M0RcdTA0MzhcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0QuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBuZXN0T25TaGVldChcbiAgc2hlZXRXOiBudW1iZXIsXG4gIHNoZWV0SDogbnVtYmVyLFxuICBidzogbnVtYmVyLFxuICBiaDogbnVtYmVyLFxuICBtYXJnaW46IG51bWJlcixcbiAgZ2FwOiBudW1iZXIsXG4pOiBOZXN0UmVzdWx0IHtcbiAgY29uc3QgcG9zaXRpb25zOiBOZXN0UG9zaXRpb25bXSA9IFtdO1xuICBpZiAoIShzaGVldFcgPiAwICYmIHNoZWV0SCA+IDAgJiYgYncgPiAwICYmIGJoID4gMCkpIHJldHVybiB7IGNvdW50OiAwLCBwb3NpdGlvbnMgfTtcbiAgY29uc3QgZnJlZVcgPSBzaGVldFcgLSAyICogbWFyZ2luO1xuICBjb25zdCBmcmVlSCA9IHNoZWV0SCAtIDIgKiBtYXJnaW47XG4gIGlmIChmcmVlVyA8PSAwIHx8IGZyZWVIIDw9IDApIHJldHVybiB7IGNvdW50OiAwLCBwb3NpdGlvbnMgfTtcblxuICBjb25zdCBvcmllbnRhdGlvbnM6IFtudW1iZXIsIG51bWJlcl1bXSA9IFtcbiAgICBbYncsIGJoXSxcbiAgICBbYmgsIGJ3XSxcbiAgXTtcblxuICBsZXQgeSA9IG1hcmdpbjtcbiAgLy8gXHUwNDM3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0MzFcdTA0MzVcdTA0NDFcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzVcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQ2XHUwNDM4XHUwNDNBXHUwNDNCXHUwNDMwOiBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMsIFx1MDQzRFx1MDQzNSBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0MzdcdTA0MzBcdTA0NEVcdTA0NDlcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFIFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQ0Mlx1MDQzNSBcdTA0M0RcdTA0MzggXHUwNDMyIFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0VcdTA0NDBcdTA0MzhcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzhcbiAgY29uc3QgbWluSCA9IE1hdGgubWluKGJ3LCBiaCk7XG4gIHdoaWxlIChmcmVlSCAtICh5IC0gbWFyZ2luKSA+PSBtaW5IKSB7XG4gICAgLy8gXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDNFXHUwNDQwIFx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0MzA6IFx1MDQzM1x1MDQzNFx1MDQzNSBcdTA0MzIgXHUwNDQwXHUwNDRGXHUwNDM0IFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzN1x1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzFcdTA0M0VcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzUgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM1XHUwNDM5XG4gICAgbGV0IGJlc3Q6IHsgbjogbnVtYmVyOyB3OiBudW1iZXI7IGg6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gICAgZm9yIChjb25zdCBbcHcsIHBoXSBvZiBvcmllbnRhdGlvbnMpIHtcbiAgICAgIGlmIChwdyA+IGZyZWVXIHx8IHBoID4gZnJlZUggLSAoeSAtIG1hcmdpbikpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgbiA9IE1hdGguZmxvb3IoKGZyZWVXICsgZ2FwKSAvIChwdyArIGdhcCkpO1xuICAgICAgaWYgKG4gPiAwICYmICghYmVzdCB8fCBuID4gYmVzdC5uKSkgYmVzdCA9IHsgbiwgdzogcHcsIGg6IHBoIH07XG4gICAgfVxuICAgIGlmICghYmVzdCkgYnJlYWs7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBiZXN0Lm47IGkrKykge1xuICAgICAgcG9zaXRpb25zLnB1c2goeyB4OiBtYXJnaW4gKyBpICogKGJlc3QudyArIGdhcCksIHksIHc6IGJlc3QudywgaDogYmVzdC5oIH0pO1xuICAgIH1cbiAgICB5ICs9IGJlc3QuaCArIGdhcDtcbiAgfVxuXG4gIHJldHVybiB7IGNvdW50OiBwb3NpdGlvbnMubGVuZ3RoLCBwb3NpdGlvbnMgfTtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzAgXHUyMEJEL1x1MDQ0MiBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMCAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1hdGVyaWFsUHJpY2UobWF0ZXJpYWw6IE1hdGVyaWFsLCB0aGlja25lc3NNbTogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIGxvb2t1cEJ5S2V5KG1hdGVyaWFsLnByaWNlVGllcnMsIFwidGhpY2tuZXNzTW1cIiwgdGhpY2tuZXNzTW0pPy5wcmljZVBlclRvbiA/PyBtYXRlcmlhbC5wcmljZVBlclRvbjtcbn1cblxuLyoqIFx1MDQxRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0MzIgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDMwXHUwNDQ1IFx1MDQzQSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzUgKDAsIFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NDIgXHUwNDNEXHUwNDM1IFx1MDQzN1x1MDQzMFx1MDQzNFx1MDQzMFx1MDQzRC9cdTA0MzFcdTA0MzhcdTA0NDJcdTA0NEJcdTA0MzkpICovXG5leHBvcnQgZnVuY3Rpb24gd2l0aE1hcmt1cChwcmljZTogbnVtYmVyLCBtYXJrdXBQY3Q6IG51bWJlciB8IHVuZGVmaW5lZCk6IG51bWJlciB7XG4gIGNvbnN0IHAgPSBOdW1iZXIuaXNGaW5pdGUoTnVtYmVyKG1hcmt1cFBjdCkpID8gTnVtYmVyKG1hcmt1cFBjdCkgOiAwO1xuICBjb25zdCBiYXNlID0gTnVtYmVyLmlzRmluaXRlKHByaWNlKSA/IHByaWNlIDogMDtcbiAgcmV0dXJuIGJhc2UgKiAoMSArIHAgLyAxMDApO1xufVxuXG4vKiogXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDNDIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwIChcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDM4KSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGN1dEJhc2VQcmljZSh0YXJpZmZzOiBUYXJpZmZzLCB0aGlja25lc3NNbTogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIGxvb2t1cEJ5S2V5KHRhcmlmZnMuY3V0UHJpY2VUaWVycywgXCJ0aGlja25lc3NNbVwiLCB0aGlja25lc3NNbSk/LnByaWNlUGVyTWV0ZXIgPz8gdGFyaWZmcy5jdXRQZXJNZXRlcjtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzQyBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMCBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzRVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOCBcdTAwQUJcdTA0MUJcdTA0MzBcdTA0MzdcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwXHUwMEJCICovXG5leHBvcnQgZnVuY3Rpb24gY3V0UHJpY2UodGFyaWZmczogVGFyaWZmcywgdGhpY2tuZXNzTW06IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiB3aXRoTWFya3VwKGN1dEJhc2VQcmljZSh0YXJpZmZzLCB0aGlja25lc3NNbSksIHRhcmlmZnMuY3V0TWFya3VwUGN0KTtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzggKFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQzMCkgXHUyMEJEL1x1MDQ0OFx1MDQ0MiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0Mzg6IFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQ0RiBcdTA0NDMgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwLCBcdTA0MzhcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzUgXHUwNDNFXHUwNDMxXHUwNDQ5XHUwNDMwXHUwNDRGIFx1MDQzOFx1MDQzNyBcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzhcdTA0NDRcdTA0M0VcdTA0MzIgKi9cbmV4cG9ydCBmdW5jdGlvbiBwaWVyY2VCYXNlUHJpY2UodGFyaWZmczogVGFyaWZmcywgbWF0ZXJpYWw/OiBNYXRlcmlhbCB8IG51bGwpOiBudW1iZXIge1xuICBjb25zdCBvd24gPSBtYXRlcmlhbD8ucGllcmNlRWFjaDtcbiAgaWYgKG93biAhPSBudWxsICYmIE51bWJlci5pc0Zpbml0ZShOdW1iZXIob3duKSkpIHJldHVybiBOdW1iZXIob3duKTtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh0YXJpZmZzLnBpZXJjZUVhY2gpID8gdGFyaWZmcy5waWVyY2VFYWNoIDogMDtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzggKFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQzMCkgXHUyMEJEL1x1MDQ0OFx1MDQ0MiBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzRVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOCBcdTAwQUJcdTA0MUJcdTA0MzBcdTA0MzdcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwXHUwMEJCICovXG5leHBvcnQgZnVuY3Rpb24gcGllcmNlUHJpY2UodGFyaWZmczogVGFyaWZmcywgbWF0ZXJpYWw/OiBNYXRlcmlhbCB8IG51bGwpOiBudW1iZXIge1xuICByZXR1cm4gd2l0aE1hcmt1cChwaWVyY2VCYXNlUHJpY2UodGFyaWZmcywgbWF0ZXJpYWwpLCB0YXJpZmZzLmN1dE1hcmt1cFBjdCk7XG59XG5cbi8qKlxuICogXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDMzXHUwNDM4XHUwNDMxIChcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDM4KTogXHUwNDQxXHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzMlx1MDQ0Qlx1MDQzMVx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0QgXHUwNDNGXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQ0MyBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzhcbiAqIChcdTA0MzRcdTA0M0UgNDk5IFx1MDQzQ1x1MDQzQywgNTAwXHUyMDEzMTUwMCBcdTA0M0NcdTA0M0MsIFx1MDQ0MVx1MDQzMlx1MDQ0Qlx1MDQ0OFx1MDQzNSAxNTAwIFx1MDQzNFx1MDQzRSAzMDAwIFx1MDQzQ1x1MDQzQzsgXHUwNDMxXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDQ4XHUwNDM1IDMwMDAgXHUyMDE0IFx1MDQzRlx1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzVcdTA0M0NcdTA0NDMpLFxuICogXHUwNDM3XHUwNDMwXHUwNDQyXHUwNDM1XHUwNDNDIFx1MDQzMlx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0MFx1MDQzOCBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0MzAgXHUyMDE0IFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDRCIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDM1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQzMC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJlbmRCYXNlUHJpY2UodGFyaWZmczogVGFyaWZmcywgdGhpY2tuZXNzTW06IG51bWJlciwgaGFsZlBlcmltTW06IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IHJhbmdlcyA9IEFycmF5LmlzQXJyYXkodGFyaWZmcy5iZW5kUHJpY2VSYW5nZXMpXG4gICAgPyB0YXJpZmZzLmJlbmRQcmljZVJhbmdlcy5maWx0ZXIoXG4gICAgICAgIChyKSA9PlxuICAgICAgICAgIE51bWJlci5pc0Zpbml0ZShOdW1iZXIoci5tYXhIYWxmUGVyaW1NbSkpICYmXG4gICAgICAgICAgQXJyYXkuaXNBcnJheShyLnRpZXJzKSAmJlxuICAgICAgICAgIHIudGllcnMubGVuZ3RoID4gMCxcbiAgICAgIClcbiAgICA6IFtdO1xuICBpZiAoIXJhbmdlcy5sZW5ndGgpIHJldHVybiB0YXJpZmZzLmJlbmRFYWNoID8/IDQwO1xuICBjb25zdCBzb3J0ZWQgPSBbLi4ucmFuZ2VzXS5zb3J0KChhLCBiKSA9PiBhLm1heEhhbGZQZXJpbU1tIC0gYi5tYXhIYWxmUGVyaW1NbSk7XG4gIGNvbnN0IGggPSBOdW1iZXIuaXNGaW5pdGUoaGFsZlBlcmltTW0pID8gaGFsZlBlcmltTW0gOiAwO1xuICBjb25zdCByYW5nZSA9IHNvcnRlZC5maW5kKChyKSA9PiBoIDw9IHIubWF4SGFsZlBlcmltTW0pID8/IHNvcnRlZFtzb3J0ZWQubGVuZ3RoIC0gMV07XG4gIGNvbnN0IGhpdCA9IGxvb2t1cEJ5S2V5KHJhbmdlLnRpZXJzLCBcInRoaWNrbmVzc01tXCIsIHRoaWNrbmVzc01tKTtcbiAgcmV0dXJuIGhpdCA/IE51bWJlcihoaXQucHJpY2VFYWNoKSA6ICh0YXJpZmZzLmJlbmRFYWNoID8/IDQwKTtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzM1x1MDQzOFx1MDQzMSBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NDMgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQ0MSBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDNFXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4IFx1MDBBQlx1MDQxM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMFx1MDBCQiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJlbmRQcmljZSh0YXJpZmZzOiBUYXJpZmZzLCB0aGlja25lc3NNbTogbnVtYmVyLCBoYWxmUGVyaW1NbTogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIHdpdGhNYXJrdXAoYmVuZEJhc2VQcmljZSh0YXJpZmZzLCB0aGlja25lc3NNbSwgaGFsZlBlcmltTW0pLCB0YXJpZmZzLmJlbmRNYXJrdXBQY3QpO1xufVxuXG4vKipcbiAqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzQyBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAoXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzOCk6IFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwLFxuICogXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1IFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDM4XHUwNDM3IFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0NFx1MDQzRVx1MDQzMiwgXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1IFx1MDQzMVx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM3XHUwNDMwIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHdlbGRCYXNlUHJpY2UoXG4gIHRhcmlmZnM6IFRhcmlmZnMsXG4gIHRoaWNrbmVzc01tOiBudW1iZXIsXG4gIG1hdGVyaWFsPzogTWF0ZXJpYWwgfCBudWxsLFxuKTogbnVtYmVyIHtcbiAgY29uc3Qgb3duID0gbWF0ZXJpYWw/LndlbGRQcmljZVRpZXJzO1xuICBpZiAoQXJyYXkuaXNBcnJheShvd24pICYmIG93bi5sZW5ndGgpIHtcbiAgICBjb25zdCBoaXQgPSBsb29rdXBCeUtleShvd24sIFwidGhpY2tuZXNzTW1cIiwgdGhpY2tuZXNzTW0pO1xuICAgIGlmIChoaXQpIHJldHVybiBOdW1iZXIoaGl0LnByaWNlUGVyTWV0ZXIpO1xuICB9XG4gIHJldHVybiBsb29rdXBCeUtleSh0YXJpZmZzLndlbGRQcmljZVRpZXJzLCBcInRoaWNrbmVzc01tXCIsIHRoaWNrbmVzc01tKT8ucHJpY2VQZXJNZXRlciA/PyB0YXJpZmZzLndlbGRQZXJNZXRlcjtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzQyBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzRVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOCBcdTAwQUJcdTA0MjFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzBcdTAwQkIgKi9cbmV4cG9ydCBmdW5jdGlvbiB3ZWxkUHJpY2UoXG4gIHRhcmlmZnM6IFRhcmlmZnMsXG4gIHRoaWNrbmVzc01tOiBudW1iZXIsXG4gIG1hdGVyaWFsPzogTWF0ZXJpYWwgfCBudWxsLFxuKTogbnVtYmVyIHtcbiAgcmV0dXJuIHdpdGhNYXJrdXAod2VsZEJhc2VQcmljZSh0YXJpZmZzLCB0aGlja25lc3NNbSwgbWF0ZXJpYWwpLCB0YXJpZmZzLndlbGRNYXJrdXBQY3QpO1xufVxuXG4vKiogXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0Nlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RiBcdTIwQkQvXHUwNDQyIFx1MDQ0MSBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDNFXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4IFx1MDBBQlx1MDQyNlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzNVx1MDBCQiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHppbmNQcmljZSh0YXJpZmZzOiBUYXJpZmZzKTogbnVtYmVyIHtcbiAgcmV0dXJuIHdpdGhNYXJrdXAodGFyaWZmcy56aW5jUGVyVG9uLCB0YXJpZmZzLnppbmNNYXJrdXBQY3QpO1xufVxuXG4vKiogXHUwNDIxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDQzXHUwNDRFXHUwNDQ5XHUwNDM1XHUwNDM1IFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzOCBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NEI6IFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzOVx1MDQ0OFx1MDQzOFx1MDQzOSBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQ4XHUwNDMwXHUwNDMzIFx1MDQzMVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzNSBcdTA0M0NcdTA0MzBcdTA0M0FcdTA0NDFcdTA0MzhcdTA0M0NcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgKi9cbmV4cG9ydCBmdW5jdGlvbiBuZXh0Um93VmFsdWUoZXhpc3Rpbmc6IG51bWJlcltdLCBzdGFuZGFyZDogbnVtYmVyW10pOiBudW1iZXIge1xuICBjb25zdCBtYXggPSBleGlzdGluZy5sZW5ndGggPyBNYXRoLm1heCguLi5leGlzdGluZykgOiAwO1xuICByZXR1cm4gc3RhbmRhcmQuZmluZCgodikgPT4gdiA+IG1heCkgPz8gTWF0aC5yb3VuZCgobWF4ICsgMSkgKiAxMCkgLyAxMDtcbn1cblxuLyoqIFx1MDQxRFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzAgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDRCIFx1MDBBQlx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMC9cdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUyMTkyIFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNVx1MDBCQjogXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDQzXHUwNDRFXHUwNDQ5XHUwNDM1XHUwNDM1IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUsIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0MzBcdTA0M0EgXHUwNDQzIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRFx1MDQzNVx1MDQzOSBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzggKi9cbmV4cG9ydCBmdW5jdGlvbiBhZGRUaWVyUm93PFQgZXh0ZW5kcyBvYmplY3Q+KHJvd3M6IFRbXSwga2V5OiBrZXlvZiBULCBzdGFuZGFyZDogbnVtYmVyW10pOiBUW10ge1xuICBpZiAoIXJvd3MubGVuZ3RoKSByZXR1cm4gcm93cztcbiAgY29uc3QgbGFzdCA9IHJvd3Nbcm93cy5sZW5ndGggLSAxXTtcbiAgcmV0dXJuIFsuLi5yb3dzLCB7IC4uLmxhc3QsIFtrZXldOiBuZXh0Um93VmFsdWUocm93cy5tYXAoKHIpID0+IE51bWJlcihyW2tleV0pKSwgc3RhbmRhcmQpIH0gYXMgVF07XG59XG5cbi8qKiBcdTA0MjNcdTA0MzRcdTA0MzBcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQ0QjsgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDRFXHUwNDRFIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQ0MyBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0NEZcdTA0MzVcdTA0M0MgKi9cbmV4cG9ydCBmdW5jdGlvbiByZW1vdmVUaWVyUm93PFQ+KHJvd3M6IFRbXSwgaTogbnVtYmVyKTogVFtdIHtcbiAgcmV0dXJuIHJvd3MubGVuZ3RoIDw9IDEgPyByb3dzIDogcm93cy5maWx0ZXIoKF8sIGlkeCkgPT4gaWR4ICE9PSBpKTtcbn1cblxuLyoqIFx1MDQxNFx1MDQzRVx1MDQzMVx1MDQzMFx1MDQzMlx1MDQzQlx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NDMgXHUwNDMyIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQ0MyBcdTA0NDZcdTA0MzVcdTA0M0QgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwOiBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwIFx1MjAxNCAyIFx1MDQzQ1x1MDQzQywgXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDRDXHUwNDQ4XHUwNDM1IFx1MjAxNCBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0NDNcdTA0NEVcdTA0NDlcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFkZFByaWNlVGllcihcbiAgdGllcnM6IHsgdGhpY2tuZXNzTW06IG51bWJlcjsgcHJpY2VQZXJUb246IG51bWJlciB9W10gfCB1bmRlZmluZWQsXG4gIGJhc2VQcmljZVBlclRvbjogbnVtYmVyLFxuKTogeyB0aGlja25lc3NNbTogbnVtYmVyOyBwcmljZVBlclRvbjogbnVtYmVyIH1bXSB7XG4gIGlmICghdGllcnM/Lmxlbmd0aCkge1xuICAgIHJldHVybiBbeyB0aGlja25lc3NNbTogMiwgcHJpY2VQZXJUb246IGJhc2VQcmljZVBlclRvbiB9XTtcbiAgfVxuICBjb25zdCBsYXN0ID0gdGllcnNbdGllcnMubGVuZ3RoIC0gMV07XG4gIHJldHVybiBbLi4udGllcnMsIHsgLi4ubGFzdCwgdGhpY2tuZXNzTW06IG5leHRSb3dWYWx1ZSh0aWVycy5tYXAoKHQpID0+IHQudGhpY2tuZXNzTW0pLCBTVERfVEhJQ0tORVNTRVMpIH1dO1xufVxuXG4vKiogXHUwNDEyXHUwNDM1XHUwNDQxIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCwgXHUwNDNBXHUwNDMzOiBcdTA0NDBcdTA0NDNcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDMyXHUwNDMyXHUwNDNFXHUwNDM0LCBcdTA0M0JcdTA0MzhcdTA0MzFcdTA0M0UgKFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0OVx1MDQzMFx1MDQzNFx1MDQ0QyBcdTIyMTIgXHUwNDNFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDRGKSBcdTAwRDcgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDMwIFx1MDBENyBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJ0V2VpZ2h0S2coaW5wdXQ6IFNtZXRhSW5wdXQpOiBudW1iZXIge1xuICBpZiAoaW5wdXQubWFudWFsV2VpZ2h0S2cgIT0gbnVsbCAmJiBpbnB1dC5tYW51YWxXZWlnaHRLZyA+IDApIHJldHVybiBpbnB1dC5tYW51YWxXZWlnaHRLZztcbiAgY29uc3QgeyBhcmVhTTIsIGhvbGVzQXJlYU0yLCB0aGlja25lc3NNbSwgbWF0ZXJpYWwgfSA9IGlucHV0O1xuICBpZiAoIW1hdGVyaWFsKSByZXR1cm4gMDtcbiAgcmV0dXJuIChhcmVhTTIgLSBob2xlc0FyZWFNMikgKiAodGhpY2tuZXNzTW0gLyAxMDAwKSAqIG1hdGVyaWFsLmRlbnNpdHk7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2hlZXRNZXRhbEJyZWFrZG93biB7XG4gIC8qKiBcdTA0NDFcdTA0M0FcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDQ2XHUwNDM1XHUwNDNCXHUwNDRCXHUwNDQ1IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzMiBcdTA0M0RcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0UgXHUwNDNEXHUwNDMwIFx1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQzNiAqL1xuICBzaGVldHM6IG51bWJlcjtcbiAgLyoqIFx1MDQzMlx1MDQzNVx1MDQ0MSBcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwLCBcdTA0M0FcdTA0MzMgKFx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzM1x1MDQzQlx1MDQ1MVx1MDQzRCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDM3XHUwNDMwLCBcdTA0M0FcdTA0MzBcdTA0M0EgXHUwNDMyIG1ldGFsSW5mbykgKi9cbiAgc2hlZXRXZWlnaHRLZzogbnVtYmVyO1xuICAvKiogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzAsIFx1MjBCRCAqL1xuICBzaGVldENvc3Q6IG51bWJlcjtcbiAgLyoqIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQiBcdTA0M0RcdTA0MzAgXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDQzIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QywgXHUyMEJEIChcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzNcdTA0M0JcdTA0NTFcdTA0M0QsIFx1MDQzQVx1MDQzMFx1MDQzQSBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzAgXHUwMEFCXHUwNDFDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwMEJCIFx1MDQzMiBcdTA0NDFcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzUpICovXG4gIG1ldGFsQW1vdW50UGVyUGFydDogbnVtYmVyO1xuICAvKiogXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCIFx1MDQzRFx1MDQzMCBcdTA0MzJcdTA0MzVcdTA0NDFcdTA0NEMgXHUwNDQyXHUwNDM4XHUwNDQwXHUwNDMwXHUwNDM2LCBcdTIwQkQgKFx1MDQ0MSBcdTA0NDNcdTA0NDdcdTA0NTFcdTA0NDJcdTA0M0VcdTA0M0MgXHUwNDNGXHUwNDNFXHUwNDQ4XHUwNDQyXHUwNDQzXHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzM1x1MDQzQlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0NDFcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NEIpICovXG4gIG1ldGFsVG90YWw6IG51bWJlcjtcbn1cblxuLyoqXG4gKiBcdTA0MUNcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IgXHUwNDNGXHUwNDNFIFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQyBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDNBXHUwNDM4OiBcdTA0MzJcdTA0MzVcdTA0NDEgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwIChcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzAgXHUwNDMyIFx1MDQzQ1x1MDQzQyBcdTIxOTIgXHUwNDNDKSwgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMCxcbiAqIFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQzQlx1MDQzRSBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzIgXHUwNDM4IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQiBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDL1x1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQzNi4gXHUwNDFFXHUwNDMxXHUwNDQ5XHUwNDM4XHUwNDM5IFx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0N1x1MDQ1MVx1MDQ0MiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQxXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDRCIFx1MDQzOCBcdTA0M0ZcdTA0MzBcdTA0M0RcdTA0MzVcdTA0M0JcdTA0MzhcbiAqIFx1MDBBQlx1MDQyMFx1MDQzMFx1MDQ0MVx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMCBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwMEJCLCBcdTA0NDdcdTA0NDJcdTA0M0VcdTA0MzFcdTA0NEIgXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDNEXHUwNDM4XHUwNDQ2XHUwNDRCIFx1MDQzOFx1MDQzN1x1MDQzQ1x1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0MzggXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDMzXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzRFx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDVcdTA0M0VcdTA0MzRcdTA0MzhcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NEMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzaGVldE1ldGFsQnJlYWtkb3duKFxuICBzaGVldDogeyB3OiBudW1iZXI7IGg6IG51bWJlciB9LFxuICB0aGlja25lc3NNbTogbnVtYmVyLFxuICBkZW5zaXR5S2dNMzogbnVtYmVyLFxuICBwcmljZVBlclRvbjogbnVtYmVyLFxuICBxdHk6IG51bWJlcixcbiAgcGFydHNQZXJTaGVldDogbnVtYmVyLFxuKTogU2hlZXRNZXRhbEJyZWFrZG93biB8IG51bGwge1xuICBpZiAoXG4gICAgIShzaGVldC53ID4gMCAmJiBzaGVldC5oID4gMCAmJiB0aGlja25lc3NNbSA+IDAgJiYgZGVuc2l0eUtnTTMgPiAwICYmIHBhcnRzUGVyU2hlZXQgPiAwKSB8fFxuICAgICFOdW1iZXIuaXNGaW5pdGUocHJpY2VQZXJUb24pIHx8XG4gICAgcHJpY2VQZXJUb24gPCAwXG4gICkge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIGNvbnN0IHEgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHF0eSkgfHwgMSk7XG4gIGNvbnN0IHNoZWV0TTIgPSAoc2hlZXQudyAqIHNoZWV0LmgpIC8gMWU2O1xuICBjb25zdCB3ZWlnaHRLZyA9IHNoZWV0TTIgKiAodGhpY2tuZXNzTW0gLyAxMDAwKSAqIGRlbnNpdHlLZ00zO1xuICBjb25zdCBzaGVldENvc3QgPSByb3VuZDIoKHdlaWdodEtnIC8gMTAwMCkgKiBwcmljZVBlclRvbik7XG4gIGNvbnN0IHNoZWV0cyA9IE1hdGguY2VpbChxIC8gcGFydHNQZXJTaGVldCk7XG4gIGNvbnN0IG1ldGFsQW1vdW50UGVyUGFydCA9IHJvdW5kMigoc2hlZXRzICogc2hlZXRDb3N0KSAvIHEpO1xuICByZXR1cm4ge1xuICAgIHNoZWV0cyxcbiAgICBzaGVldFdlaWdodEtnOiByb3VuZDIod2VpZ2h0S2cpLFxuICAgIHNoZWV0Q29zdCxcbiAgICBtZXRhbEFtb3VudFBlclBhcnQsXG4gICAgbWV0YWxUb3RhbDogcm91bmQyKG1ldGFsQW1vdW50UGVyUGFydCAqIHEpLFxuICB9O1xufVxuXG5jb25zdCBsYWJlbHM6IFJlY29yZDxPcGVyYXRpb25LZXkgfCBcIm1ldGFsXCIsIHN0cmluZz4gPSB7XG4gIG1ldGFsOiBcIlx1MDQxQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlwiLFxuICBjdXQ6IFwiXHUwNDFCXHUwNDMwXHUwNDM3XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzMFwiLFxuICBiZW5kOiBcIlx1MDQxM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMFwiLFxuICB3ZWxkOiBcIlx1MDQyMVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzMFwiLFxuICB6aW5jOiBcIlx1MDQyNlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzNVwiLFxufTtcblxuLyoqXG4gKiBcdTA0MTRcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDBcdTA0M0NcdTA0MzhcdTA0M0RcdTA0MzhcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQ3XHUwNDUxXHUwNDQyIFx1MDQ0MVx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0QiBcdTA0MzIgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQwXHUwNDM1XHUwNDM3XHUwNDM1IDEgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4LlxuICogcXR5ID4gMSBcdTA0NDNcdTA0M0NcdTA0M0RcdTA0M0VcdTA0MzZcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDMyXHUwNDQxXHUwNDM1IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzODsgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDMwIFx1MjAxNCAlIFx1MDQzQSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0M0VcdTA0M0NcdTA0NDMgXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMzXHUwNDQzIChcdTA0NDBcdTA0MzBcdTA0MzFcdTA0M0VcdTA0NDJcdTA0NEIgKyBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZVNtZXRhKGlucHV0OiBTbWV0YUlucHV0LCB0YXJpZmZzOiBUYXJpZmZzLCBtYXJrdXBQY3Q6IG51bWJlcik6IFNtZXRhUmVzdWx0IHtcbiAgY29uc3QgcXR5ID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChpbnB1dC5xdHkpIHx8IDEpO1xuICBjb25zdCB3ZWlnaHRLZyA9IHBhcnRXZWlnaHRLZyhpbnB1dCk7XG4gIGNvbnN0IHdlaWdodFRvbiA9IHdlaWdodEtnIC8gMTAwMDtcbiAgY29uc3Qgb3BzID0gbmV3IFNldDxPcGVyYXRpb25LZXk+KGlucHV0Lm9wZXJhdGlvbnMpO1xuICBpZiAoaW5wdXQubWF0ZXJpYWw/Lm5vWmluYykgb3BzLmRlbGV0ZShcInppbmNcIik7XG5cbiAgY29uc3Qgcm93czogU21ldGFSb3dbXSA9IFtdO1xuXG4gIGxldCBtZXRhbEluZm86IE1ldGFsSW5mbyB8IG51bGwgPSBudWxsO1xuICAvLyBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IgXHUwNDQxXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0M0FcdTA0M0VcdTA0MzNcdTA0MzRcdTA0MzAgXHUwNDNDXHUwNDRCIFx1MDQ0MVx1MDQzMFx1MDQzQ1x1MDQzOCBcdTA0NDBcdTA0MzVcdTA0MzZcdTA0MzVcdTA0M0MgKFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0QyBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzApIFx1MDQzOCBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IgXHUwNDNEXHUwNDM1IFx1MDQzNFx1MDQzMFx1MDQzMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOVxuICBpZiAoIWlucHV0LmN1c3RvbWVyTWV0YWwgJiYgb3BzLmhhcyhcImN1dFwiKSkge1xuICAgIGNvbnN0IHByaWNlUGVyVG9uID0gbWF0ZXJpYWxQcmljZShpbnB1dC5tYXRlcmlhbCEsIGlucHV0LnRoaWNrbmVzc01tKTtcbiAgICBsZXQgbWV0YWxBbW91bnQ6IG51bWJlcjtcbiAgICBpZiAoaW5wdXQucGFydHNQZXJTaGVldCA+IDAgJiYgaW5wdXQuc2hlZXQpIHtcbiAgICAgIC8vIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQiBcdTA0M0ZcdTA0M0UgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNDOiBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDIgXHUwNDQ2XHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM5LCBcdTA0M0VcdTA0NDJcdTA0NDVcdTA0M0VcdTA0MzQgXHUwNDNEXHUwNDM1IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RlxuICAgICAgY29uc3Qgc2hlZXQgPSBzaGVldE1ldGFsQnJlYWtkb3duKFxuICAgICAgICBpbnB1dC5zaGVldCxcbiAgICAgICAgaW5wdXQudGhpY2tuZXNzTW0sXG4gICAgICAgIGlucHV0Lm1hdGVyaWFsIS5kZW5zaXR5LFxuICAgICAgICBwcmljZVBlclRvbixcbiAgICAgICAgcXR5LFxuICAgICAgICBpbnB1dC5wYXJ0c1BlclNoZWV0LFxuICAgICAgKTtcbiAgICAgIGlmIChzaGVldCkge1xuICAgICAgICBtZXRhbEFtb3VudCA9IHNoZWV0Lm1ldGFsQW1vdW50UGVyUGFydDtcbiAgICAgICAgbWV0YWxJbmZvID0ge1xuICAgICAgICAgIHNoZWV0czogc2hlZXQuc2hlZXRzLFxuICAgICAgICAgIHBhcnRzUGVyU2hlZXQ6IGlucHV0LnBhcnRzUGVyU2hlZXQsXG4gICAgICAgICAgc2hlZXRXZWlnaHRLZzogc2hlZXQuc2hlZXRXZWlnaHRLZyxcbiAgICAgICAgICBzaGVldENvc3Q6IHNoZWV0LnNoZWV0Q29zdCxcbiAgICAgICAgfTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIG1ldGFsQW1vdW50ID0gcm91bmQyKHdlaWdodFRvbiAqIHByaWNlUGVyVG9uICogKDEgKyB0YXJpZmZzLndhc3RlUmF0ZSkpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBtZXRhbEFtb3VudCA9IHJvdW5kMih3ZWlnaHRUb24gKiBwcmljZVBlclRvbiAqICgxICsgdGFyaWZmcy53YXN0ZVJhdGUpKTtcbiAgICB9XG4gICAgcm93cy5wdXNoKHsga2V5OiBcIm1ldGFsXCIsIGxhYmVsOiBsYWJlbHMubWV0YWwsIGFtb3VudDogbWV0YWxBbW91bnQgfSk7XG4gIH1cblxuICBpZiAob3BzLmhhcyhcImN1dFwiKSkge1xuICAgIGNvbnN0IHBpZXJjZUNvc3QgPSBpbnB1dC5waWVyY2luZ3MgKiBwaWVyY2VQcmljZSh0YXJpZmZzLCBpbnB1dC5tYXRlcmlhbCk7XG4gICAgcm93cy5wdXNoKHtcbiAgICAgIGtleTogXCJjdXRcIixcbiAgICAgIGxhYmVsOiBsYWJlbHMuY3V0LFxuICAgICAgYW1vdW50OiByb3VuZDIoXG4gICAgICAgIGlucHV0LmN1dExlbmd0aE0gKiBjdXRQcmljZSh0YXJpZmZzLCBpbnB1dC50aGlja25lc3NNbSkgKyBwaWVyY2VDb3N0LFxuICAgICAgKSxcbiAgICB9KTtcbiAgfVxuICBpZiAob3BzLmhhcyhcImJlbmRcIikpIHtcbiAgICByb3dzLnB1c2goe1xuICAgICAga2V5OiBcImJlbmRcIixcbiAgICAgIGxhYmVsOiBsYWJlbHMuYmVuZCxcbiAgICAgIGFtb3VudDogcm91bmQyKGlucHV0LmJlbmRzICogYmVuZFByaWNlKHRhcmlmZnMsIGlucHV0LnRoaWNrbmVzc01tLCBpbnB1dC5oYWxmUGVyaW1NbSkpLFxuICAgIH0pO1xuICB9XG4gIGlmIChvcHMuaGFzKFwid2VsZFwiKSkge1xuICAgIC8vIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUyMDE0IFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwIFx1MDQzOFx1MDQzNyBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NEIgXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQzMFxuICAgIGNvbnN0IHBlck1ldGVyID0gd2VsZFByaWNlKHRhcmlmZnMsIGlucHV0LnRoaWNrbmVzc01tLCBpbnB1dC5tYXRlcmlhbCk7XG4gICAgY29uc3Qgd2VsZFN1bSA9IGlucHV0LndlbGRzLnJlZHVjZSgoc3VtLCB3KSA9PiBzdW0gKyB3Lmxlbmd0aE0gKiBwZXJNZXRlciwgMCk7XG4gICAgcm93cy5wdXNoKHsga2V5OiBcIndlbGRcIiwgbGFiZWw6IGxhYmVscy53ZWxkLCBhbW91bnQ6IHJvdW5kMih3ZWxkU3VtKSB9KTtcbiAgfVxuICBpZiAob3BzLmhhcyhcInppbmNcIikpIHtcbiAgICByb3dzLnB1c2goe1xuICAgICAga2V5OiBcInppbmNcIixcbiAgICAgIGxhYmVsOiBsYWJlbHMuemluYyxcbiAgICAgIGFtb3VudDogcm91bmQyKHdlaWdodFRvbiAqIHppbmNQcmljZSh0YXJpZmZzKSksXG4gICAgfSk7XG4gIH1cblxuICBjb25zdCB1bml0VG90YWwgPSByb3VuZDIocm93cy5yZWR1Y2UoKHMsIHIpID0+IHMgKyByLmFtb3VudCwgMCkpO1xuICBjb25zdCB0b3RhbCA9IHJvdW5kMih1bml0VG90YWwgKiBxdHkgKiAoMSArIG1hcmt1cFBjdCAvIDEwMCkpO1xuICByZXR1cm4geyByb3dzLCB0b3RhbCwgdW5pdFRvdGFsLCB3ZWlnaHRLZzogcm91bmQyKHdlaWdodEtnKSwgbWV0YWxJbmZvIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB2YWxpZGF0ZUlucHV0KGlucHV0OiBTbWV0YUlucHV0KTogc3RyaW5nW10ge1xuICBjb25zdCBlcnJvcnM6IHN0cmluZ1tdID0gW107XG4gIGNvbnN0IG9wcyA9IG5ldyBTZXQoaW5wdXQub3BlcmF0aW9ucyk7XG5cbiAgLy8gXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwIFx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ0M1x1MDQzNVx1MDQ0MiBEWEYtXHUwNDMzXHUwNDM1XHUwNDNFXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDQwXHUwNDM4XHUwNDRFIChcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0NDMgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDMwIFx1MDQzOFx1MDQzNyBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0MzApXG4gIGlmIChvcHMuaGFzKFwiY3V0XCIpICYmICEoaW5wdXQuY3V0TGVuZ3RoTSA+IDApKSB7XG4gICAgZXJyb3JzLnB1c2goXCJcdTA0MTRcdTA0M0JcdTA0NEYgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4IFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQzN1x1MDQzOFx1MDQ0Mlx1MDQzNSBEWEYgXHUwNDQxIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQzRVx1MDQzQyBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzhcIik7XG4gIH1cblxuICAvLyBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IsIFx1MDQ0Nlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzggXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwIFx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzMVx1MDQ0M1x1MDQ0RVx1MDQ0MiBcdTA0MzJcdTA0NEJcdTA0MzFcdTA0NDBcdTA0MzBcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCIChcdTA0NDMgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDQ2XHUwNDM1XHUwNDNEIFx1MDQzRFx1MDQzMCBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0IpXG4gIGlmIChvcHMuaGFzKFwiemluY1wiKSB8fCBvcHMuaGFzKFwid2VsZFwiKSB8fCAoIWlucHV0LmN1c3RvbWVyTWV0YWwgJiYgb3BzLmhhcyhcImN1dFwiKSkpIHtcbiAgICBpZiAoIWlucHV0Lm1hdGVyaWFsKSBlcnJvcnMucHVzaChcIlx1MDQxMlx1MDQ0Qlx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcIik7XG4gIH1cblxuICAvLyBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IgXHUwNDM4IFx1MDQ0Nlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0NDJcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NDNcdTA0NEVcdTA0NDIgXHUwNDMyXHUwNDM1XHUwNDQxIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOFxuICBpZiAob3BzLmhhcyhcInppbmNcIikgfHwgKCFpbnB1dC5jdXN0b21lck1ldGFsICYmIG9wcy5oYXMoXCJjdXRcIikpKSB7XG4gICAgY29uc3QgdyA9IHBhcnRXZWlnaHRLZyhpbnB1dCk7XG4gICAgaWYgKCEodyA+IDApKSBlcnJvcnMucHVzaChcIlx1MDQyM1x1MDQzQVx1MDQzMFx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0MzJcdTA0MzVcdTA0NDEgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQzMlx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzRFx1MDQ0M1x1MDQ0RVwiKTtcbiAgfVxuXG4gIC8vIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0M0RcdTA0NDNcdTA0MzZcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM1LCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzUgXHUwNDM4IFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzNSBcdTIwMTQgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzOSBcdTA0M0VcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzggXHUwNDM3XHUwNDMwXHUwNDMyXHUwNDM4XHUwNDQxXHUwNDM4XHUwNDQyIFx1MDQzRVx1MDQ0MiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NEIgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwXG4gIGlmICgob3BzLmhhcyhcImN1dFwiKSB8fCBvcHMuaGFzKFwiYmVuZFwiKSB8fCBvcHMuaGFzKFwid2VsZFwiKSkgJiYgIShpbnB1dC50aGlja25lc3NNbSA+IDApKSB7XG4gICAgZXJyb3JzLnB1c2goXCJcdTA0MjNcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDQzIFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMCBcdTA0MzFcdTA0M0VcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzUgMFwiKTtcbiAgfVxuXG4gIC8vIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMCBcdTA0NDFcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNGXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQ0MyBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzhcbiAgaWYgKG9wcy5oYXMoXCJiZW5kXCIpICYmICEoaW5wdXQuaGFsZlBlcmltTW0gPiAwKSkge1xuICAgIGVycm9ycy5wdXNoKFwiXHUwNDIzXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MCBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzggXHUwNDMxXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDQ4XHUwNDM1IDBcIik7XG4gIH1cblxuICAvLyBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzAgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQ0OFx1MDQzMlx1MDQzRVx1MDQzMiBcdTA0MzRcdTA0MzBcdTA0NTFcdTA0NDIgXHUwNDNEXHUwNDQzXHUwNDNCXHUwNDM1XHUwNDMyXHUwNDQzXHUwNDRFIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQ0MyBcdTIwMTQgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDM4XHUwNDNDIFx1MDQ0M1x1MDQzQVx1MDQzMFx1MDQzN1x1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0NDNcbiAgaWYgKG9wcy5oYXMoXCJ3ZWxkXCIpICYmICFpbnB1dC53ZWxkcy5zb21lKCh3KSA9PiB3Lmxlbmd0aE0gPiAwKSkge1xuICAgIGVycm9ycy5wdXNoKFwiXHUwNDIzXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzNFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQ0MyBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDQ4XHUwNDMyXHUwNDNFXHUwNDMyIFx1MDQzMiBcdTA0M0NcdTA0M0NcIik7XG4gIH1cblxuICByZXR1cm4gZXJyb3JzO1xufVxuIiwgImltcG9ydCB7IEJFTkRfUkFOR0VTLCB0eXBlIEJlbmRSYW5nZVByaWNlLCB0eXBlIE1hdGVyaWFsLCB0eXBlIFRhcmlmZnMgfSBmcm9tIFwiLi90eXBlc1wiO1xuaW1wb3J0IHsgZGVmYXVsdFRhcmlmZnMgfSBmcm9tIFwiLi9kZWZhdWx0c1wiO1xuaW1wb3J0IHsgU1REX0JFTkRfVEhJQ0tORVNTRVMsIFNURF9MRUdTLCBTVERfVEhJQ0tORVNTRVMgfSBmcm9tIFwiLi9jYWxjXCI7XG5cbi8qKlxuICogXHUwNDI3XHUwNDM4XHUwNDQxXHUwNDQyXHUwNDRCXHUwNDM1IFx1MDQ0NFx1MDQ0M1x1MDQzRFx1MDQzQVx1MDQ0Nlx1MDQzOFx1MDQzOCBcdTA0M0NcdTA0MzhcdTA0MzNcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzggXHUwNDM4IFx1MDQzRFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMFx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOCBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzVcdTA0M0EgKHNjaGVtYSBcdTIxOTIgMykuXG4gKiBcdTA0MUNcdTA0M0VcdTA0MzRcdTA0NDNcdTA0M0JcdTA0NEMgXHUwNDNEXHUwNDM1IFx1MDQzN1x1MDQzMFx1MDQzMlx1MDQzOFx1MDQ0MVx1MDQzOFx1MDQ0MiBcdTA0M0VcdTA0NDIgTm9kZS5qcyBcdTIwMTQgXHUwNDM4XHUwNDQxXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDQzXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzOCBcdTA0MzIgbWFpbiAoc3RvcmUudHMpLCBcdTA0MzggXHUwNDMyIHJlbmRlcmVyIChTbWV0YS50c3gpXG4gKiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQxXHUwNDNEXHUwNDM4XHUwNDNDXHUwNDNBXHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzQSBcdTA0MzIgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDQ1IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzOFx1MDQzQVx1MDQzMFx1MDQ0NSBcdTA0MzhcdTA0MzcgXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDM4LlxuICovXG5cbi8qKiBcdTA0MTJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0NEYgXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDMwIFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzQTogMyBcdTIwMTQgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDM4IFx1MDQzRVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOSwgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQ0MywgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDM4IFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQ0MywgXHUwNDMyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwIFx1MDQzMiBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzUgKi9cbmV4cG9ydCBjb25zdCBTQ0hFTUFfVkVSU0lPTiA9IDM7XG5cbnR5cGUgUm93ID0gUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG5cbi8qKiBcdTA0MjFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzNcdTA0M0VcdTA0MzUgXHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDNFOiBudWxsL3VuZGVmaW5lZC9cdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwIFx1MjE5MiBOYU4gKE51bWJlcihudWxsKSA9PT0gMCBcdTA0M0RcdTA0MzUgXHUwNDM0XHUwNDNFXHUwNDNCXHUwNDM2XHUwNDNEXHUwNDNFIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0NVx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0MzBcdTA0M0EgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwKSAqL1xuZnVuY3Rpb24gdG9OdW0odjogdW5rbm93bik6IG51bWJlciB7XG4gIGlmICh0eXBlb2YgdiA9PT0gXCJudW1iZXJcIikgcmV0dXJuIHY7XG4gIGlmICh0eXBlb2YgdiA9PT0gXCJzdHJpbmdcIiAmJiB2LnRyaW0oKSAhPT0gXCJcIikgcmV0dXJuIE51bWJlcih2KTtcbiAgcmV0dXJuIE5hTjtcbn1cblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzOSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2OiBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0NEIgXHUwMEFCXHUwNDM0XHUwNDNFIFggLyBcdTA0NDFcdTA0MzJcdTA0NEJcdTA0NDhcdTA0MzVcdTAwQkIgKFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzMyBtYXhNbSwgXHUwNDQzIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDRGXHUwNDRGIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMCBsZWdNbSA9IFx1MjIxRS9udWxsKSAqL1xuZnVuY3Rpb24gaXNPbGRSYW5nZXMocm93czogdW5rbm93bltdLCBvbGRLZXk6IFwibWF4TW1cIiB8IFwibGVnTW1cIik6IGJvb2xlYW4ge1xuICBjb25zdCByZWNzID0gcm93cy5maWx0ZXIoKHIpOiByIGlzIFJvdyA9PiAhIXIgJiYgdHlwZW9mIHIgPT09IFwib2JqZWN0XCIpO1xuICBpZiAoIXJlY3MubGVuZ3RoKSByZXR1cm4gZmFsc2U7XG4gIGlmIChvbGRLZXkgPT09IFwibWF4TW1cIikgcmV0dXJuIHJlY3Muc29tZSgocikgPT4gXCJtYXhNbVwiIGluIHIpO1xuICAvLyBcdTA0NDMgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzOSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDIgXHUwNDMyXHUwNDQxXHUwNDM1XHUwNDMzXHUwNDM0XHUwNDMwIFx1MDQzN1x1MDQzMFx1MDQzQVx1MDQzMFx1MDQzRFx1MDQ0N1x1MDQzOFx1MDQzMlx1MDQzMFx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0M0VcdTA0MzkgXHUwMEFCXHUwNDQxXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwMEJCIChJbmZpbml0eSBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDM4XHUwNDQxXHUwNDM4IFx1MDQzMiBKU09OIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQ0MVx1MDQ0RiBudWxsKTpcbiAgLy8gXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDRGXHUwNDRGIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMCBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDM1XHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQzMCwgXHUwNDMwIFx1MDQzMlx1MDQ0MVx1MDQzNSBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0NEJcdTA0MzRcdTA0NDNcdTA0NDlcdTA0MzhcdTA0MzUgXHUyMDE0IFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0RVx1MDQ0OVx1MDQzOFx1MDQzNSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzVcdTA0NDdcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDMwID4gMFxuICBjb25zdCBsYXN0TGVnID0gcmVjc1tyZWNzLmxlbmd0aCAtIDFdLmxlZ01tO1xuICBpZiAoIShsYXN0TGVnID09IG51bGwgfHwgIU51bWJlci5pc0Zpbml0ZShOdW1iZXIobGFzdExlZykpKSkgcmV0dXJuIGZhbHNlO1xuICBsZXQgcHJldiA9IDA7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcmVjcy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICBjb25zdCB2ID0gdG9OdW0ocmVjc1tpXS5sZWdNbSk7XG4gICAgaWYgKCFOdW1iZXIuaXNGaW5pdGUodikgfHwgdiA8PSAwIHx8IHYgPD0gcHJldikgcmV0dXJuIGZhbHNlO1xuICAgIHByZXYgPSB2O1xuICB9XG4gIHJldHVybiB0cnVlO1xufVxuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQ0QiBcdTIxOTIgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0FcdTA0NDBcdTA0MzVcdTA0NDJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEL1x1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQzRVx1MDQzMiAoXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDRGXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGKSAqL1xuZnVuY3Rpb24gZXhwYW5kT2xkUmFuZ2VzKFxuICByb3dzOiBSb3dbXSxcbiAgb2xkS2V5OiBcIm1heE1tXCIgfCBcImxlZ01tXCIsXG4gIG5ld0tleTogc3RyaW5nLFxuICB2YWx1ZUtleTogc3RyaW5nLFxuICBzdGFuZGFyZDogbnVtYmVyW10sXG4pOiBSb3dbXSB7XG4gIGNvbnN0IGxpbWl0cyA9IHJvd3MubWFwKChyKSA9PiAocltvbGRLZXldID09IG51bGwgPyBJbmZpbml0eSA6IE51bWJlcihyW29sZEtleV0pKSk7XG4gIGNvbnN0IGV4dHJhID0gbGltaXRzLmZpbHRlcigodikgPT4gTnVtYmVyLmlzRmluaXRlKHYpICYmIHYgPiAwKTtcbiAgY29uc3Qga2V5cyA9IFsuLi5uZXcgU2V0KFsuLi5zdGFuZGFyZCwgLi4uZXh0cmFdKV0uc29ydCgoYSwgYikgPT4gYSAtIGIpO1xuICBjb25zdCBvdXQ6IFJvd1tdID0gW107XG4gIGZvciAoY29uc3QgayBvZiBrZXlzKSB7XG4gICAgbGV0IHZhbHVlID0gdG9OdW0ocm93c1tyb3dzLmxlbmd0aCAtIDFdPy5bdmFsdWVLZXldKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJvd3MubGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChrIDw9IGxpbWl0c1tpXSkge1xuICAgICAgICB2YWx1ZSA9IHRvTnVtKHJvd3NbaV1bdmFsdWVLZXldKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChOdW1iZXIuaXNGaW5pdGUodmFsdWUpICYmIHZhbHVlID49IDApIG91dC5wdXNoKHsgW25ld0tleV06IGssIFt2YWx1ZUtleV06IHZhbHVlIH0pO1xuICB9XG4gIHJldHVybiBvdXQ7XG59XG5cbi8qKiBcdTA0MjJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NEIgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0NFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzMDogXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDRGXHUwNDM1XHUwNDNDIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzOCBcdTA0NDEgXHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDNDIFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0N1x1MDQzRVx1MDQzQyA+IDAsIFx1MDQ0MVx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQzNVx1MDQzQyBcdTA0M0ZcdTA0M0UgXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFLCBcdTA0MzRcdTA0NDNcdTA0MzFcdTA0M0JcdTA0MzggXHUwNDQzXHUwNDMxXHUwNDM4XHUwNDQwXHUwNDMwXHUwNDM1XHUwNDNDLlxuICogIHRleHRLZXlzIFx1MjAxNCBcdTA0M0RcdTA0MzVcdTA0M0VcdTA0MzFcdTA0NEZcdTA0MzdcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQxXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NEYgKFx1MDQzRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MCBcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUwNDQ4XHUwNDMyXHUwNDMwKSwgXHUwNDQxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDRGXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQzQSBcdTA0MzVcdTA0NDFcdTA0NDJcdTA0NEMgKHRyaW0sIFx1MDQzNFx1MDQzRSA2MCBcdTA0NDFcdTA0MzhcdTA0M0NcdTA0MzJcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzIpLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG5vcm1hbGl6ZUV4YWN0Um93cyhcbiAgcm93czogdW5rbm93bltdIHwgdW5kZWZpbmVkLFxuICBrZXk6IHN0cmluZyxcbiAgdmFsdWVLZXk6IHN0cmluZyxcbiAgdGV4dEtleXM6IHN0cmluZ1tdID0gW10sXG4pOiBSb3dbXSB7XG4gIGNvbnN0IG91dDogUm93W10gPSBbXTtcbiAgZm9yIChjb25zdCByIG9mIEFycmF5LmlzQXJyYXkocm93cykgPyByb3dzIDogW10pIHtcbiAgICBpZiAoIXIgfHwgdHlwZW9mIHIgIT09IFwib2JqZWN0XCIpIGNvbnRpbnVlO1xuICAgIGNvbnN0IHJlYyA9IHIgYXMgUm93O1xuICAgIGNvbnN0IGsgPSB0b051bShyZWNba2V5XSk7XG4gICAgY29uc3QgdiA9IHRvTnVtKHJlY1t2YWx1ZUtleV0pO1xuICAgIGlmIChOdW1iZXIuaXNGaW5pdGUoaykgJiYgayA+IDAgJiYgTnVtYmVyLmlzRmluaXRlKHYpICYmIHYgPj0gMCkge1xuICAgICAgY29uc3Qgcm93OiBSb3cgPSB7IFtrZXldOiBrLCBbdmFsdWVLZXldOiB2IH07XG4gICAgICBmb3IgKGNvbnN0IHRrIG9mIHRleHRLZXlzKSB7XG4gICAgICAgIGNvbnN0IHJhdyA9IHJlY1t0a107XG4gICAgICAgIGNvbnN0IHRleHQgPSB0eXBlb2YgcmF3ID09PSBcInN0cmluZ1wiID8gcmF3LnRyaW0oKS5zbGljZSgwLCA2MCkgOiBcIlwiO1xuICAgICAgICBpZiAodGV4dCkgcm93W3RrXSA9IHRleHQ7XG4gICAgICB9XG4gICAgICBvdXQucHVzaChyb3cpO1xuICAgIH1cbiAgfVxuICBvdXQuc29ydCgoYSwgYikgPT4gKGFba2V5XSBhcyBudW1iZXIpIC0gKGJba2V5XSBhcyBudW1iZXIpKTtcbiAgY29uc3Qgc2VlbiA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICByZXR1cm4gb3V0LmZpbHRlcigocikgPT4ge1xuICAgIGNvbnN0IGsgPSByW2tleV0gYXMgbnVtYmVyO1xuICAgIGlmIChzZWVuLmhhcyhrKSkgcmV0dXJuIGZhbHNlO1xuICAgIHNlZW4uYWRkKGspO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbn1cblxuLyoqIFx1MDQyMlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMC1cdTA0MzdcdTA0MzBcdTA0MzNcdTA0M0JcdTA0NDNcdTA0NDhcdTA0M0FcdTA0MzAgXHUwNDM4XHUwNDM3IFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzOSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NEI6IFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzMCBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQ0NSBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEL1x1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQzRVx1MDQzMiAqL1xuZnVuY3Rpb24gc2VlZFRhYmxlKHN0YW5kYXJkOiBudW1iZXJbXSwga2V5OiBzdHJpbmcsIHZhbHVlS2V5OiBzdHJpbmcsIHZhbHVlOiBudW1iZXIpOiBSb3dbXSB7XG4gIGNvbnN0IHYgPSB0b051bSh2YWx1ZSk7XG4gIGlmICghTnVtYmVyLmlzRmluaXRlKHYpIHx8IHYgPCAwKSByZXR1cm4gW107XG4gIHJldHVybiBzdGFuZGFyZC5tYXAoKGspID0+ICh7IFtrZXldOiBrLCBbdmFsdWVLZXldOiB2IH0pKTtcbn1cblxuLyoqIFx1MDQxRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM4XHUwNDM3IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQ0NSBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzVcdTA0M0E6IFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzVcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDNEXHUwNDM1XHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDMwXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQzQlx1MDQzRSwgXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1IG51bGwgKFx1MDQzMVx1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQ0RiBcdTIxOTIgXHUwNDM0XHUwNDM1XHUwNDQ0XHUwNDNFXHUwNDNCXHUwNDQyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCkgKi9cbmZ1bmN0aW9uIGZsYXRQcmljZSh2OiB1bmtub3duKTogbnVtYmVyIHwgbnVsbCB7XG4gIGNvbnN0IG4gPSB0b051bSh2KTtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZShuKSAmJiBuID49IDAgPyBuIDogbnVsbDtcbn1cblxuY29uc3Qgcm91bmRNID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMTAwKSAvIDEwMDtcblxuLyoqIFx1MDQyMlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTAwQUJcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzAgXHUyMTkyIFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNVx1MDBCQjogXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQ0QiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NEVcdTA0NDJcdTA0NDFcdTA0NEYsIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDIgXHUwNDNEXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDNCXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGLCBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NEYgXHUyMTkyIFx1MDQzNFx1MDQzNVx1MDQ0NFx1MDQzRVx1MDQzQlx1MDQ0MiAqL1xuZnVuY3Rpb24gbWlncmF0ZVRhYmxlKFxuICBzdG9yZWQ6IHVua25vd24sXG4gIG9sZEtleTogXCJtYXhNbVwiIHwgXCJsZWdNbVwiLFxuICBuZXdLZXk6IHN0cmluZyxcbiAgdmFsdWVLZXk6IHN0cmluZyxcbiAgc3RhbmRhcmQ6IG51bWJlcltdLFxuICBmYWxsYmFjazogUm93W10sXG4pOiBSb3dbXSB7XG4gIGlmICghQXJyYXkuaXNBcnJheShzdG9yZWQpIHx8ICFzdG9yZWQubGVuZ3RoKSByZXR1cm4gbm9ybWFsaXplRXhhY3RSb3dzKGZhbGxiYWNrLCBuZXdLZXksIHZhbHVlS2V5KTtcbiAgY29uc3Qgcm93cyA9IGlzT2xkUmFuZ2VzKHN0b3JlZCwgb2xkS2V5KVxuICAgID8gZXhwYW5kT2xkUmFuZ2VzKHN0b3JlZCBhcyBSb3dbXSwgb2xkS2V5LCBuZXdLZXksIHZhbHVlS2V5LCBzdGFuZGFyZClcbiAgICA6IG5vcm1hbGl6ZUV4YWN0Um93cyhzdG9yZWQsIG5ld0tleSwgdmFsdWVLZXkpO1xuICByZXR1cm4gcm93cy5sZW5ndGggPyByb3dzIDogbm9ybWFsaXplRXhhY3RSb3dzKGZhbGxiYWNrLCBuZXdLZXksIHZhbHVlS2V5KTtcbn1cblxuLyoqXG4gKiBcdTA0MTNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzA6IFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzNFx1MDQzMCBcdTA0NDJcdTA0NDBcdTA0MzggXHUwNDQ0XHUwNDM4XHUwNDNBXHUwNDQxXHUwNDM4XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzAgKDQ5OSAvIDE1MDAgLyAzMDAwIFx1MDQzQ1x1MDQzQyksXG4gKiBcdTA0MzJcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NDBcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIFx1MjAxNCBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0NEYgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MDQ0Nlx1MDQzNVx1MDQzRCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMC5cbiAqL1xuZnVuY3Rpb24gbm9ybWFsaXplQmVuZFJhbmdlcyhyYXc6IHVua25vd24sIGRlZmF1bHRzOiBCZW5kUmFuZ2VQcmljZVtdKTogQmVuZFJhbmdlUHJpY2VbXSB7XG4gIGNvbnN0IHNyYyA9IEFycmF5LmlzQXJyYXkocmF3KSA/IHJhdyA6IFtdO1xuICBjb25zdCBkZWZCeUxpbWl0ID0gbmV3IE1hcChkZWZhdWx0cy5tYXAoKHIpID0+IFtyLm1heEhhbGZQZXJpbU1tLCByLnRpZXJzXSkpO1xuICByZXR1cm4gQkVORF9SQU5HRVMubWFwKCh7IG1heEhhbGZQZXJpbU1tIH0pID0+IHtcbiAgICBjb25zdCBoaXQgPSBzcmMuZmluZChcbiAgICAgIChyKSA9PlxuICAgICAgICByICYmXG4gICAgICAgIHR5cGVvZiByID09PSBcIm9iamVjdFwiICYmXG4gICAgICAgIE1hdGguYWJzKHRvTnVtKChyIGFzIFJvdykubWF4SGFsZlBlcmltTW0pIC0gbWF4SGFsZlBlcmltTW0pIDwgMWUtOSxcbiAgICApIGFzIHsgdGllcnM/OiB1bmtub3duIH0gfCB1bmRlZmluZWQ7XG4gICAgY29uc3QgZGVmVGllcnMgPSBkZWZCeUxpbWl0LmdldChtYXhIYWxmUGVyaW1NbSkgPz8gW107XG4gICAgY29uc3QgdGllcnMgPSBub3JtYWxpemVFeGFjdFJvd3MoXG4gICAgICBBcnJheS5pc0FycmF5KGhpdD8udGllcnMpID8gKGhpdCEudGllcnMgYXMgdW5rbm93bltdKSA6IFtdLFxuICAgICAgXCJ0aGlja25lc3NNbVwiLFxuICAgICAgXCJwcmljZUVhY2hcIixcbiAgICApO1xuICAgIHJldHVybiB7XG4gICAgICBtYXhIYWxmUGVyaW1NbSxcbiAgICAgIHRpZXJzOiAodGllcnMubGVuZ3RoID8gdGllcnMgOiBub3JtYWxpemVFeGFjdFJvd3MoZGVmVGllcnMgYXMgdW5rbm93biBhcyBSb3dbXSwgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlRWFjaFwiKSkgYXMgdW5rbm93biBhcyBCZW5kUmFuZ2VQcmljZVtcInRpZXJzXCJdLFxuICAgIH07XG4gIH0pO1xufVxuXG4vKiogXHUwNDE1XHUwNDQxXHUwNDQyXHUwNDRDIFx1MDQzQlx1MDQzOCBcdTA0MzIgXHUwNDNEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM5XHUwNDNBXHUwNDMwXHUwNDQ1IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzOSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDM4XHUwNDQ0XHUwNDNFXHUwNDMyIChzY2hlbWEgPCAzLCBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0NEIgXHUwMEFCXHUwNDM0XHUwNDNFL1x1MDQ0MVx1MDQzMlx1MDQ0Qlx1MDQ0OFx1MDQzNVx1MDBCQiwgXHUwNDNBXHUwNDNFXHUwNDREXHUwNDQ0XHUwNDQ0XHUwNDM4XHUwNDQ2XHUwNDM4XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCLCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzAgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNSkgKi9cbmV4cG9ydCBmdW5jdGlvbiBoYXNMZWdhY3lUYXJpZmZzKFxuICBzOiB7IHRhcmlmZnM/OiB1bmtub3duOyBtYXRlcmlhbHM/OiB1bmtub3duIH0gfCBudWxsIHwgdW5kZWZpbmVkLFxuKTogYm9vbGVhbiB7XG4gIGlmICghcyB8fCB0eXBlb2YgcyAhPT0gXCJvYmplY3RcIikgcmV0dXJuIGZhbHNlO1xuICBpZiAoIXMudGFyaWZmcyB8fCB0eXBlb2Ygcy50YXJpZmZzICE9PSBcIm9iamVjdFwiKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IHQgPSBzLnRhcmlmZnMgYXMgUGFydGlhbDxUYXJpZmZzPiAmIHtcbiAgICBjdXRUaGlja25lc3NLPzogdW5rbm93bjtcbiAgICB3ZWxkTGVnSz86IHVua25vd247XG4gICAgYmVuZFByaWNlVGllcnM/OiB1bmtub3duO1xuICAgIGJlbmRFYWNoPzogdW5rbm93bjtcbiAgfTtcbiAgY29uc3Qgcm93cyA9ICh2OiB1bmtub3duKTogUm93W10gPT4gKEFycmF5LmlzQXJyYXkodikgPyAodiBhcyBSb3dbXSkgOiBbXSk7XG4gIGlmIChyb3dzKHQuY3V0VGhpY2tuZXNzSykubGVuZ3RoIHx8IHJvd3ModC53ZWxkTGVnSykubGVuZ3RoKSByZXR1cm4gdHJ1ZTtcbiAgaWYgKFwiYmVuZFByaWNlVGllcnNcIiBpbiB0IHx8IFwiYmVuZEVhY2hcIiBpbiB0KSByZXR1cm4gdHJ1ZTtcbiAgaWYgKCFBcnJheS5pc0FycmF5KHQuYmVuZFByaWNlUmFuZ2VzKSB8fCAhdC5iZW5kUHJpY2VSYW5nZXMubGVuZ3RoKSByZXR1cm4gdHJ1ZTtcbiAgY29uc3QgaGFzTWF4TW0gPSAodjogdW5rbm93bikgPT5cbiAgICByb3dzKHYpLnNvbWUoKHIpID0+IHIgJiYgdHlwZW9mIHIgPT09IFwib2JqZWN0XCIgJiYgXCJtYXhNbVwiIGluIHIpO1xuICBpZiAoaGFzTWF4TW0odC5nYXBCeVRoaWNrbmVzcykgfHwgaGFzTWF4TW0odC5jdXRQcmljZVRpZXJzKSkgcmV0dXJuIHRydWU7XG4gIGlmIChyb3dzKHQud2VsZFByaWNlVGllcnMpLnNvbWUoKHIpID0+IHIgJiYgdHlwZW9mIHIgPT09IFwib2JqZWN0XCIgJiYgKFwibGVnTW1cIiBpbiByIHx8IFwibWF4TW1cIiBpbiByKSkpIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBmb3IgKGNvbnN0IG0gb2YgQXJyYXkuaXNBcnJheShzLm1hdGVyaWFscykgPyBzLm1hdGVyaWFscyA6IFtdKSB7XG4gICAgaWYgKG0gJiYgdHlwZW9mIG0gPT09IFwib2JqZWN0XCIgJiYgaGFzTWF4TW0oKG0gYXMgUm93KS5wcmljZVRpZXJzKSkgcmV0dXJuIHRydWU7XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG4vKipcbiAqIFx1MDQxQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQ0QjogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgKFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzNSBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0NEIgXHUyMTkyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NEIpLFxuICogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCAoXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDRGIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzhcdTA0MzcgXHUwNDNFXHUwNDMxXHUwNDQ5XHUwNDM4XHUwNDQ1IFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0NFx1MDQzRVx1MDQzMikgXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0NDZcdTA0MzVcdTA0M0QgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzVcbiAqIChcdTA0NDFcdTA0MzJcdTA0M0VcdTA0NEYsIFx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDQ1IFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzQSBcdTIwMTQgXHUwNDNBXHUwNDNFXHUwNDNGXHUwNDM4XHUwNDRGIFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQzNVx1MDQzOSBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NEIgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4KS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1pZ3JhdGVNYXRlcmlhbHMoXG4gIG1hdGVyaWFsczogdW5rbm93bixcbiAgdGFyaWZmczogVGFyaWZmcyxcbiAgcHJldlNjaGVtYTogbnVtYmVyLFxuKTogTWF0ZXJpYWxbXSB7XG4gIGNvbnN0IGZhbGxiYWNrUGllcmNlID0gZmxhdFByaWNlKHRhcmlmZnMucGllcmNlRWFjaCkgPz8gMTA7XG4gIGNvbnN0IGdsb2JhbFdlbGQgPSBub3JtYWxpemVFeGFjdFJvd3MoXG4gICAgdGFyaWZmcy53ZWxkUHJpY2VUaWVycyBhcyB1bmtub3duIGFzIFJvd1tdLFxuICAgIFwidGhpY2tuZXNzTW1cIixcbiAgICBcInByaWNlUGVyTWV0ZXJcIixcbiAgICBbXCJsZWdMYWJlbFwiXSxcbiAgKTtcbiAgY29uc3QgaXNOZXdGb3JtYXQgPSBwcmV2U2NoZW1hID49IFNDSEVNQV9WRVJTSU9OO1xuICByZXR1cm4gKEFycmF5LmlzQXJyYXkobWF0ZXJpYWxzKSA/IG1hdGVyaWFscyA6IFtdKVxuICAgIC5maWx0ZXIoKG0pOiBtIGlzIE1hdGVyaWFsID0+ICEhbSAmJiB0eXBlb2YgbSA9PT0gXCJvYmplY3RcIilcbiAgICAubWFwKChtKSA9PiB7XG4gICAgICBjb25zdCByYXcgPSBtIGFzIE1hdGVyaWFsICYgeyB3ZWxkUHJpY2VUaWVycz86IHVua25vd247IHBpZXJjZUVhY2g/OiB1bmtub3duIH07XG4gICAgICBjb25zdCBvd25QaWVyY2UgPSBmbGF0UHJpY2UocmF3LnBpZXJjZUVhY2gpO1xuICAgICAgY29uc3QgcGllcmNlRWFjaCA9IG93blBpZXJjZSAhPT0gbnVsbCA/IG93blBpZXJjZSA6IGZhbGxiYWNrUGllcmNlO1xuICAgICAgY29uc3Qgb3duV2VsZCA9IGlzTmV3Rm9ybWF0XG4gICAgICAgID8gbm9ybWFsaXplRXhhY3RSb3dzKFxuICAgICAgICAgICAgQXJyYXkuaXNBcnJheShyYXcud2VsZFByaWNlVGllcnMpID8gcmF3LndlbGRQcmljZVRpZXJzIDogW10sXG4gICAgICAgICAgICBcInRoaWNrbmVzc01tXCIsXG4gICAgICAgICAgICBcInByaWNlUGVyTWV0ZXJcIixcbiAgICAgICAgICAgIFtcImxlZ0xhYmVsXCJdLFxuICAgICAgICAgIClcbiAgICAgICAgOiBbXTtcbiAgICAgIGNvbnN0IHdlbGRSb3dzID0gKG93bldlbGQubGVuZ3RoID8gb3duV2VsZCA6IGdsb2JhbFdlbGQpIGFzIHVua25vd24gYXMgTWF0ZXJpYWxbXCJ3ZWxkUHJpY2VUaWVyc1wiXTtcbiAgICAgIGNvbnN0IGJhc2U6IE1hdGVyaWFsID0geyAuLi5tLCBwaWVyY2VFYWNoLCB3ZWxkUHJpY2VUaWVyczogd2VsZFJvd3MgPyBbLi4ud2VsZFJvd3NdIDogW10gfTtcbiAgICAgIC8vIFx1MDQzMVx1MDQzOFx1MDQ0Mlx1MDQ0Qlx1MDQzOSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM5IHByaWNlVGllcnMgKFx1MDQzRFx1MDQzNSBcdTA0M0NcdTA0MzBcdTA0NDFcdTA0NDFcdTA0MzhcdTA0MzIpIFx1MDQzRFx1MDQzNSBcdTA0MzRcdTA0M0VcdTA0M0JcdTA0MzZcdTA0MzVcdTA0M0QgXHUwNDQwXHUwNDNFXHUwNDNEXHUwNDRGXHUwNDQyXHUwNDRDIFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQzN1x1MDQzQVx1MDQ0MyBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzVcdTA0M0FcbiAgICAgIGNvbnN0IHRpZXJzUmF3OiBSb3dbXSA9IEFycmF5LmlzQXJyYXkobS5wcmljZVRpZXJzKSA/IChtLnByaWNlVGllcnMgYXMgdW5rbm93biBhcyBSb3dbXSkgOiBbXTtcbiAgICAgIGlmICghdGllcnNSYXcubGVuZ3RoKSB7XG4gICAgICAgIGlmIChcInByaWNlVGllcnNcIiBpbiBiYXNlKSB7XG4gICAgICAgICAgY29uc3QgeyBwcmljZVRpZXJzOiBfZHJvcCwgLi4ucmVzdCB9ID0gYmFzZTtcbiAgICAgICAgICByZXR1cm4gcmVzdCBhcyBNYXRlcmlhbDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gYmFzZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHJvd3MgPSBpc09sZFJhbmdlcyh0aWVyc1JhdywgXCJtYXhNbVwiKVxuICAgICAgICA/IGV4cGFuZE9sZFJhbmdlcyh0aWVyc1JhdywgXCJtYXhNbVwiLCBcInRoaWNrbmVzc01tXCIsIFwicHJpY2VQZXJUb25cIiwgU1REX1RISUNLTkVTU0VTKVxuICAgICAgICA6IG5vcm1hbGl6ZUV4YWN0Um93cyh0aWVyc1JhdywgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlUGVyVG9uXCIpO1xuICAgICAgaWYgKCFyb3dzLmxlbmd0aCkge1xuICAgICAgICBjb25zdCB7IHByaWNlVGllcnM6IF9kcm9wLCAuLi5yZXN0IH0gPSBiYXNlO1xuICAgICAgICByZXR1cm4gcmVzdCBhcyBNYXRlcmlhbDtcbiAgICAgIH1cbiAgICAgIC8vIFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzMCBcdTA0MzggXHUwNDQyXHUwNDMwIFx1MDQzNlx1MDQzNSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQ0NSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0QgXHUyMDE0IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0M0RcdTA0MzUgXHUwNDNEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwLCBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzBcbiAgICAgIGNvbnN0IHByaWNlcyA9IHJvd3MubWFwKChyKSA9PiBOdW1iZXIoci5wcmljZVBlclRvbikpO1xuICAgICAgaWYgKHByaWNlcy5ldmVyeSgocCkgPT4gcCA9PT0gcHJpY2VzWzBdKSkge1xuICAgICAgICBjb25zdCB7IHByaWNlVGllcnM6IF9kcm9wLCAuLi5yZXN0IH0gPSBiYXNlO1xuICAgICAgICByZXR1cm4geyAuLi5yZXN0LCBwcmljZVBlclRvbjogcHJpY2VzWzBdIH07XG4gICAgICB9XG4gICAgICByZXR1cm4geyAuLi5iYXNlLCBwcmljZVRpZXJzOiByb3dzIGFzIHVua25vd24gYXMgTWF0ZXJpYWxbXCJwcmljZVRpZXJzXCJdIH07XG4gICAgfSk7XG59XG5cbi8qKlxuICogXHUwNDFDXHUwNDM4XHUwNDMzXHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDRGIFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0NFx1MDQzRVx1MDQzMiBcdTA0MzRcdTA0M0Ugc2NoZW1hIDM6XG4gKiAtIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzNSBcdTA0M0FcdTA0M0VcdTA0NERcdTA0NDRcdTA0NDRcdTA0MzhcdTA0NDZcdTA0MzhcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEIgKFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzMCBcdTAwRDdrLCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzAgXHUwMEQ3aykgXHUwNDM4IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQ0QiBcdTAwQUJcdTA0MzRcdTA0M0UvXHUwNDQxXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwMEJCIFx1MjE5MiBcdTA0M0ZcdTA0NDBcdTA0NEZcdTA0M0NcdTA0NEJcdTA0MzUgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzBcdTA0M0M7XG4gKiAtIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMDogXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDRGIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IChiZW5kUHJpY2VUaWVycykgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgKGJlbmRFYWNoKSBcdTIxOTIgXHUwNDQyXHUwNDQwXHUwNDM4IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQzMFxuICogICBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzAsIFx1MDQzMlx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0MFx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0MzNcdTA0M0UgXHUyMDE0IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1OiBcdTA0MzFcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDBENzEsIFx1MDBENzIsIFx1MDBENzMgXHUwNDM0XHUwNDNCXHUwNDRGIDUwMFx1MjAxMzE1MDAgXHUwNDM4ID4xNTAwIFx1MDQzQ1x1MDQzQztcbiAqICAgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDBcdTA0MzBcdTA0NDFcdTA0M0FcdTA0M0JcdTA0MzBcdTA0MzRcdTA0NEJcdTA0MzJcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NEIgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4ICgxXHUyMDI2OCBcdTA0M0NcdTA0M0MpO1xuICogLSBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzA6IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFIFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0MyAobGVnTW0pIFx1MjE5MiBcdTA0NDJcdTA0MzAgXHUwNDM2XHUwNDM1IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAoXHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDMwIFx1MDQzOCBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NEIgXHUwNDQxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDRGXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGKTtcbiAqIC0gXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDM4IFx1MDQzRVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOSAoY3V0L2JlbmQvd2VsZC96aW5jKSBcdTA0M0ZcdTA0M0UgXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFIDAgJSwgXHUwNDMxXHUwNDM4XHUwNDQyXHUwNDRCXHUwNDM1L1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzOFx1MDQ0Nlx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzNSBcdTIxOTIgMC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1pZ3JhdGVUYXJpZmZzKHN0b3JlZDogdW5rbm93biwgZDogVGFyaWZmcywgcHJldlNjaGVtYSA9IDApOiBUYXJpZmZzIHtcbiAgY29uc3QgaXNOZXdGb3JtYXQgPSBwcmV2U2NoZW1hID49IFNDSEVNQV9WRVJTSU9OO1xuICBjb25zdCBvbGQgPSAoc3RvcmVkICYmIHR5cGVvZiBzdG9yZWQgPT09IFwib2JqZWN0XCIgPyBzdG9yZWQgOiB7fSkgYXMgUGFydGlhbDxUYXJpZmZzPiAmIHtcbiAgICBjdXRUaGlja25lc3NLPzogdW5rbm93bjtcbiAgICB3ZWxkTGVnSz86IHVua25vd247XG4gICAgYmVuZFByaWNlVGllcnM/OiB1bmtub3duO1xuICAgIGJlbmRFYWNoPzogdW5rbm93bjtcbiAgfTtcblxuICAvLyAtLS0gXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwIFx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0MzdcdTA0M0VcdTA0NDA6IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzNSBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0NEIvXHUwNDNBXHUwNDNFXHUwNDREXHUwNDQ0XHUwNDQ0XHUwNDM4XHUwNDQ2XHUwNDM4XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCIFx1MjE5MiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0FcdTA0NDBcdTA0MzVcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDRCXG4gIC8vIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRFx1MDQ0Rlx1MDQ0RiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzAgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDQ1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQzRVx1MDQzMiBcdTIwMTQgXHUwMEFCXHUwNDQxXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwMEJCOiBcdTA0MzIgSlNPTiBJbmZpbml0eSBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzJcdTA0NDBcdTA0MzBcdTA0NDlcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDMyIG51bGxcbiAgY29uc3QgaXNMaW1pdCA9ICh2OiB1bmtub3duKSA9PiB2ID09IG51bGwgfHwgdiA9PT0gSW5maW5pdHkgfHwgTnVtYmVyLmlzRmluaXRlKHRvTnVtKHYpKTtcbiAgbGV0IGN1dFJhdzogdW5rbm93biA9IG9sZC5jdXRQcmljZVRpZXJzO1xuICBpZiAoIUFycmF5LmlzQXJyYXkoY3V0UmF3KSB8fCAhY3V0UmF3Lmxlbmd0aCkge1xuICAgIGNvbnN0IGN1dEsgPSBBcnJheS5pc0FycmF5KG9sZC5jdXRUaGlja25lc3NLKVxuICAgICAgPyBvbGQuY3V0VGhpY2tuZXNzSy5maWx0ZXIoXG4gICAgICAgICAgKHIpOiByIGlzIHsgbWF4TW06IG51bWJlcjsgazogbnVtYmVyIH0gPT5cbiAgICAgICAgICAgICEhciAmJlxuICAgICAgICAgICAgdHlwZW9mIHIgPT09IFwib2JqZWN0XCIgJiZcbiAgICAgICAgICAgIGlzTGltaXQoKHIgYXMgUm93KS5tYXhNbSkgJiZcbiAgICAgICAgICAgIE51bWJlci5pc0Zpbml0ZSh0b051bSgociBhcyBSb3cpLmspKSxcbiAgICAgICAgKVxuICAgICAgOiBbXTtcbiAgICBpZiAoY3V0Sy5sZW5ndGgpIHtcbiAgICAgIGN1dFJhdyA9IGN1dEsubWFwKChyKSA9PiAoe1xuICAgICAgICBtYXhNbTogci5tYXhNbSA9PSBudWxsID8gSW5maW5pdHkgOiBOdW1iZXIoci5tYXhNbSksXG4gICAgICAgIHByaWNlUGVyTWV0ZXI6IHJvdW5kTShOdW1iZXIoci5rKSAqIChmbGF0UHJpY2Uob2xkLmN1dFBlck1ldGVyKSA/PyBkLmN1dFBlck1ldGVyKSksXG4gICAgICB9KSk7XG4gICAgfVxuICB9XG4gIGNvbnN0IGN1dEZsYXQgPSBmbGF0UHJpY2Uob2xkLmN1dFBlck1ldGVyKTtcbiAgY29uc3QgY3V0RmFsbGJhY2sgPVxuICAgIGN1dEZsYXQgIT09IG51bGxcbiAgICAgID8gc2VlZFRhYmxlKFNURF9USElDS05FU1NFUywgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlUGVyTWV0ZXJcIiwgY3V0RmxhdClcbiAgICAgIDogKGQuY3V0UHJpY2VUaWVycyBhcyB1bmtub3duIGFzIFJvd1tdKTtcbiAgY29uc3QgY3V0UHJpY2VUaWVycyA9IG1pZ3JhdGVUYWJsZShcbiAgICBjdXRSYXcsXG4gICAgXCJtYXhNbVwiLFxuICAgIFwidGhpY2tuZXNzTW1cIixcbiAgICBcInByaWNlUGVyTWV0ZXJcIixcbiAgICBTVERfVEhJQ0tORVNTRVMsXG4gICAgY3V0RmFsbGJhY2ssXG4gICk7XG4gIGNvbnN0IGdhcEJ5VGhpY2tuZXNzID0gbWlncmF0ZVRhYmxlKFxuICAgIG9sZC5nYXBCeVRoaWNrbmVzcyxcbiAgICBcIm1heE1tXCIsXG4gICAgXCJ0aGlja25lc3NNbVwiLFxuICAgIFwiZ2FwTW1cIixcbiAgICBTVERfVEhJQ0tORVNTRVMsXG4gICAgZC5nYXBCeVRoaWNrbmVzcyBhcyB1bmtub3duIGFzIFJvd1tdLFxuICApO1xuXG4gIC8vIC0tLSBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzA6IFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAoXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzAgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDRGLCBcdTA0M0VcdTA0MzFcdTA0NDlcdTA0MzBcdTA0NEYgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MjAxNCBcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0RcdTA0MzBcdTA0NEYpXG4gIGxldCB3ZWxkUmF3OiB1bmtub3duID0gb2xkLndlbGRQcmljZVRpZXJzO1xuICBpZiAoIUFycmF5LmlzQXJyYXkod2VsZFJhdykgfHwgIXdlbGRSYXcubGVuZ3RoKSB7XG4gICAgY29uc3QgbGVnSyA9IEFycmF5LmlzQXJyYXkob2xkLndlbGRMZWdLKVxuICAgICAgPyBvbGQud2VsZExlZ0suZmlsdGVyKFxuICAgICAgICAgIChyKTogciBpcyB7IGxlZ01tOiBudW1iZXI7IGs6IG51bWJlciB9ID0+XG4gICAgICAgICAgICAhIXIgJiZcbiAgICAgICAgICAgIHR5cGVvZiByID09PSBcIm9iamVjdFwiICYmXG4gICAgICAgICAgICBpc0xpbWl0KChyIGFzIFJvdykubGVnTW0pICYmXG4gICAgICAgICAgICBOdW1iZXIuaXNGaW5pdGUodG9OdW0oKHIgYXMgUm93KS5rKSksXG4gICAgICAgIClcbiAgICAgIDogW107XG4gICAgaWYgKGxlZ0subGVuZ3RoKSB7XG4gICAgICB3ZWxkUmF3ID0gbGVnSy5tYXAoKHIpID0+ICh7XG4gICAgICAgIGxlZ01tOiByLmxlZ01tID09IG51bGwgPyBJbmZpbml0eSA6IE51bWJlcihyLmxlZ01tKSxcbiAgICAgICAgcHJpY2VQZXJNZXRlcjogcm91bmRNKE51bWJlcihyLmspICogKGZsYXRQcmljZShvbGQud2VsZFBlck1ldGVyKSA/PyBkLndlbGRQZXJNZXRlcikpLFxuICAgICAgfSkpO1xuICAgIH1cbiAgfVxuICBjb25zdCB3ZWxkRmxhdCA9IGZsYXRQcmljZShvbGQud2VsZFBlck1ldGVyKTtcbiAgY29uc3Qgd2VsZEZhbGxiYWNrID1cbiAgICB3ZWxkRmxhdCAhPT0gbnVsbFxuICAgICAgPyBzZWVkVGFibGUoU1REX1RISUNLTkVTU0VTLCBcInRoaWNrbmVzc01tXCIsIFwicHJpY2VQZXJNZXRlclwiLCB3ZWxkRmxhdClcbiAgICAgIDogKGQud2VsZFByaWNlVGllcnMgYXMgdW5rbm93biBhcyBSb3dbXSk7XG4gIGxldCB3ZWxkUHJpY2VUaWVyczogUm93W107XG4gIGlmIChpc05ld0Zvcm1hdCkge1xuICAgIGNvbnN0IHJvd3MgPSBub3JtYWxpemVFeGFjdFJvd3MoXG4gICAgICBBcnJheS5pc0FycmF5KHdlbGRSYXcpID8gd2VsZFJhdyA6IHVuZGVmaW5lZCxcbiAgICAgIFwidGhpY2tuZXNzTW1cIixcbiAgICAgIFwicHJpY2VQZXJNZXRlclwiLFxuICAgICAgW1wibGVnTGFiZWxcIl0sXG4gICAgKTtcbiAgICB3ZWxkUHJpY2VUaWVycyA9IHJvd3MubGVuZ3RoXG4gICAgICA/IHJvd3NcbiAgICAgIDogbm9ybWFsaXplRXhhY3RSb3dzKHdlbGRGYWxsYmFjaywgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlUGVyTWV0ZXJcIiwgW1wibGVnTGFiZWxcIl0pO1xuICB9IGVsc2UgaWYgKCFBcnJheS5pc0FycmF5KHdlbGRSYXcpIHx8ICF3ZWxkUmF3Lmxlbmd0aCkge1xuICAgIHdlbGRQcmljZVRpZXJzID0gbm9ybWFsaXplRXhhY3RSb3dzKHdlbGRGYWxsYmFjaywgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlUGVyTWV0ZXJcIik7XG4gIH0gZWxzZSB7XG4gICAgY29uc3QgcmF3Um93cyA9IHdlbGRSYXcgYXMgUm93W107XG4gICAgY29uc3QgYXNMZWdSb3dzID1cbiAgICAgIHByZXZTY2hlbWEgPT09IDJcbiAgICAgICAgPyBub3JtYWxpemVFeGFjdFJvd3MocmF3Um93cywgXCJsZWdNbVwiLCBcInByaWNlUGVyTWV0ZXJcIilcbiAgICAgICAgOiBpc09sZFJhbmdlcyhyYXdSb3dzLCBcImxlZ01tXCIpXG4gICAgICAgICAgPyBleHBhbmRPbGRSYW5nZXMocmF3Um93cywgXCJsZWdNbVwiLCBcImxlZ01tXCIsIFwicHJpY2VQZXJNZXRlclwiLCBTVERfTEVHUylcbiAgICAgICAgICA6IG5vcm1hbGl6ZUV4YWN0Um93cyhyYXdSb3dzLCBcImxlZ01tXCIsIFwicHJpY2VQZXJNZXRlclwiKTtcbiAgICBjb25zdCBtYXBwZWQgPSBub3JtYWxpemVFeGFjdFJvd3MoXG4gICAgICBhc0xlZ1Jvd3MubWFwKChyKSA9PiAoeyB0aGlja25lc3NNbTogci5sZWdNbSwgcHJpY2VQZXJNZXRlcjogci5wcmljZVBlck1ldGVyIH0pKSxcbiAgICAgIFwidGhpY2tuZXNzTW1cIixcbiAgICAgIFwicHJpY2VQZXJNZXRlclwiLFxuICAgICk7XG4gICAgd2VsZFByaWNlVGllcnMgPSBtYXBwZWQubGVuZ3RoXG4gICAgICA/IG1hcHBlZFxuICAgICAgOiBub3JtYWxpemVFeGFjdFJvd3MoZC53ZWxkUHJpY2VUaWVycywgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlUGVyTWV0ZXJcIik7XG4gIH1cblxuICAvLyAtLS0gXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwOiBcdTA0NDJcdTA0NDBcdTA0MzggXHUwNDM0XHUwNDM4XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzMCwgXHUwNDMyIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzQyBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0NEYgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MDQ0Nlx1MDQzNVx1MDQzRCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1XG4gIGNvbnN0IGRlZmF1bHRCZW5kID0gbm9ybWFsaXplQmVuZFJhbmdlcyhkLmJlbmRQcmljZVJhbmdlcywgZC5iZW5kUHJpY2VSYW5nZXMpO1xuICBsZXQgYmVuZFByaWNlUmFuZ2VzOiBCZW5kUmFuZ2VQcmljZVtdO1xuICBpZiAoaXNOZXdGb3JtYXQpIHtcbiAgICBiZW5kUHJpY2VSYW5nZXMgPSBub3JtYWxpemVCZW5kUmFuZ2VzKG9sZC5iZW5kUHJpY2VSYW5nZXMsIGRlZmF1bHRCZW5kKTtcbiAgfSBlbHNlIHtcbiAgICBjb25zdCBvbGRUaWVyc1JhdyA9XG4gICAgICBBcnJheS5pc0FycmF5KG9sZC5iZW5kUHJpY2VUaWVycykgJiYgb2xkLmJlbmRQcmljZVRpZXJzLmxlbmd0aFxuICAgICAgICA/IChvbGQuYmVuZFByaWNlVGllcnMgYXMgUm93W10pXG4gICAgICAgIDogW107XG4gICAgbGV0IGJhc2VSb3dzOiBSb3dbXSA9IFtdO1xuICAgIGlmIChvbGRUaWVyc1Jhdy5sZW5ndGgpIHtcbiAgICAgIGJhc2VSb3dzID0gb2xkVGllcnNSYXcuc29tZSgocikgPT4gciAmJiB0eXBlb2YgciA9PT0gXCJvYmplY3RcIiAmJiBcIm1heE1tXCIgaW4gcilcbiAgICAgICAgPyBub3JtYWxpemVFeGFjdFJvd3MoXG4gICAgICAgICAgICBleHBhbmRPbGRSYW5nZXMob2xkVGllcnNSYXcsIFwibWF4TW1cIiwgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlRWFjaFwiLCBTVERfVEhJQ0tORVNTRVMpLFxuICAgICAgICAgICAgXCJ0aGlja25lc3NNbVwiLFxuICAgICAgICAgICAgXCJwcmljZUVhY2hcIixcbiAgICAgICAgICApXG4gICAgICAgIDogbm9ybWFsaXplRXhhY3RSb3dzKG9sZFRpZXJzUmF3LCBcInRoaWNrbmVzc01tXCIsIFwicHJpY2VFYWNoXCIpO1xuICAgIH1cbiAgICBpZiAoIWJhc2VSb3dzLmxlbmd0aCkge1xuICAgICAgY29uc3QgZmxhdCA9IGZsYXRQcmljZShvbGQuYmVuZEVhY2gpO1xuICAgICAgaWYgKGZsYXQgIT09IG51bGwpIHtcbiAgICAgICAgYmFzZVJvd3MgPSBub3JtYWxpemVFeGFjdFJvd3MoXG4gICAgICAgICAgc2VlZFRhYmxlKFNURF9CRU5EX1RISUNLTkVTU0VTLCBcInRoaWNrbmVzc01tXCIsIFwicHJpY2VFYWNoXCIsIGZsYXQpLFxuICAgICAgICAgIFwidGhpY2tuZXNzTW1cIixcbiAgICAgICAgICBcInByaWNlRWFjaFwiLFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cbiAgICBiZW5kUHJpY2VSYW5nZXMgPSBiYXNlUm93cy5sZW5ndGhcbiAgICAgID8gQkVORF9SQU5HRVMubWFwKChyLCBpKSA9PiAoe1xuICAgICAgICAgIG1heEhhbGZQZXJpbU1tOiByLm1heEhhbGZQZXJpbU1tLFxuICAgICAgICAgIHRpZXJzOiBiYXNlUm93cy5tYXAoKHQpID0+ICh7XG4gICAgICAgICAgICB0aGlja25lc3NNbTogTnVtYmVyKHQudGhpY2tuZXNzTW0pLFxuICAgICAgICAgICAgcHJpY2VFYWNoOiByb3VuZE0oTnVtYmVyKHQucHJpY2VFYWNoKSAqIChpICsgMSkpLFxuICAgICAgICAgIH0pKSxcbiAgICAgICAgfSkpXG4gICAgICA6IGRlZmF1bHRCZW5kO1xuICB9XG5cbiAgY29uc3QgbWFya3VwID0gKHY6IHVua25vd24pID0+IHtcbiAgICBjb25zdCBuID0gdG9OdW0odik7XG4gICAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZShuKSAmJiBuID49IDAgPyBuIDogMDtcbiAgfTtcblxuICBjb25zdCBvdXQ6IFJlY29yZDxzdHJpbmcsIHVua25vd24+ID0ge1xuICAgIC4uLmQsXG4gICAgLi4ub2xkLFxuICAgIHdhc3RlUmF0ZTogZmxhdFByaWNlKG9sZC53YXN0ZVJhdGUpID8/IGQud2FzdGVSYXRlLFxuICAgIHppbmNQZXJUb246IGZsYXRQcmljZShvbGQuemluY1BlclRvbikgPz8gZC56aW5jUGVyVG9uLFxuICAgIGN1dFBlck1ldGVyOiBjdXRGbGF0ID8/IGQuY3V0UGVyTWV0ZXIsXG4gICAgd2VsZFBlck1ldGVyOiB3ZWxkRmxhdCA/PyBkLndlbGRQZXJNZXRlcixcbiAgICBwaWVyY2VFYWNoOiBmbGF0UHJpY2Uob2xkLnBpZXJjZUVhY2gpID8/IGQucGllcmNlRWFjaCxcbiAgICBtYXJrdXBQY3Q6IG1hcmt1cChvbGQubWFya3VwUGN0KSxcbiAgICBjdXRNYXJrdXBQY3Q6IG1hcmt1cChvbGQuY3V0TWFya3VwUGN0KSxcbiAgICBiZW5kTWFya3VwUGN0OiBtYXJrdXAob2xkLmJlbmRNYXJrdXBQY3QpLFxuICAgIHdlbGRNYXJrdXBQY3Q6IG1hcmt1cChvbGQud2VsZE1hcmt1cFBjdCksXG4gICAgemluY01hcmt1cFBjdDogbWFya3VwKG9sZC56aW5jTWFya3VwUGN0KSxcbiAgICBnYXBCeVRoaWNrbmVzcyxcbiAgICBjdXRQcmljZVRpZXJzLFxuICAgIGJlbmRQcmljZVJhbmdlcyxcbiAgICB3ZWxkUHJpY2VUaWVycyxcbiAgfTtcbiAgZGVsZXRlIG91dC5jdXRUaGlja25lc3NLO1xuICBkZWxldGUgb3V0LndlbGRMZWdLO1xuICBkZWxldGUgb3V0LmJlbmRQcmljZVRpZXJzO1xuICBkZWxldGUgb3V0LmJlbmRFYWNoO1xuICByZXR1cm4gb3V0IGFzIHVua25vd24gYXMgVGFyaWZmcztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBNaWdyYXRlZFNldHRpbmdzU25hcHNob3Qge1xuICBzY2hlbWE6IG51bWJlcjtcbiAgdGFyaWZmczogVGFyaWZmcztcbiAgbWF0ZXJpYWxzOiBNYXRlcmlhbFtdO1xufVxuXG4vKipcbiAqIFx1MDQyMVx1MDQzRFx1MDQzOFx1MDQzQ1x1MDQzRVx1MDQzQSBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzVcdTA0M0EgKFx1MDQzRFx1MDQzMFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0MCwgZHJhZnQuc2V0dGluZ3MgXHUwNDMyIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzRVx1MDQzQyBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzhcdTA0M0FcdTA0MzUgXHUwNDM4XHUwNDM3IFx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQzOCk6XG4gKiBcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzhcdTA0NDRcdTA0NEIgXHUwNDM4IFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQ0QiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0MzJcdTA0M0VcdTA0MzRcdTA0NEZcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDNBIHNjaGVtYSAzIFx1MDQ0Mlx1MDQzNVx1MDQzQ1x1MDQzOCBcdTA0MzZcdTA0MzUgXHUwNDQ0XHUwNDQzXHUwNDNEXHUwNDNBXHUwNDQ2XHUwNDM4XHUwNDRGXHUwNDNDXHUwNDM4LCBcdTA0NDdcdTA0NDJcdTA0M0UgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0NDdcdTA0NDJcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzggXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDNCXHUwNDM4XHUwNDQ5XHUwNDMwLlxuICogXHUwNDFDXHUwNDNFXHUwNDM0XHUwNDQzXHUwNDNCXHUwNDRDIFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQ0Qlx1MDQzOSwgXHUwNDNGXHUwNDNFXHUwNDREXHUwNDQyXHUwNDNFXHUwNDNDXHUwNDQzIFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQzRCBcdTA0MzIgcmVuZGVyZXIuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBtaWdyYXRlU2V0dGluZ3NTbmFwc2hvdChyYXc6IHVua25vd24pOiBNaWdyYXRlZFNldHRpbmdzU25hcHNob3Qge1xuICBjb25zdCBzID1cbiAgICByYXcgJiYgdHlwZW9mIHJhdyA9PT0gXCJvYmplY3RcIlxuICAgICAgPyAocmF3IGFzIHsgc2NoZW1hPzogdW5rbm93bjsgdGFyaWZmcz86IHVua25vd247IG1hdGVyaWFscz86IHVua25vd24gfSlcbiAgICAgIDoge307XG4gIGNvbnN0IHByZXZTY2hlbWEgPSB0eXBlb2Ygcy5zY2hlbWEgPT09IFwibnVtYmVyXCIgJiYgTnVtYmVyLmlzRmluaXRlKHMuc2NoZW1hKSA/IHMuc2NoZW1hIDogMDtcbiAgY29uc3QgdGFyaWZmcyA9IG1pZ3JhdGVUYXJpZmZzKHMudGFyaWZmcywgZGVmYXVsdFRhcmlmZnMoKSwgcHJldlNjaGVtYSk7XG4gIGNvbnN0IG1hdGVyaWFscyA9IG1pZ3JhdGVNYXRlcmlhbHMocy5tYXRlcmlhbHMsIHRhcmlmZnMsIHByZXZTY2hlbWEpO1xuICByZXR1cm4geyBzY2hlbWE6IFNDSEVNQV9WRVJTSU9OLCB0YXJpZmZzLCBtYXRlcmlhbHMgfTtcbn1cblxuLyoqIFx1MDQxRVx1MDQ0Mlx1MDQzNFx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0M0RcdTA0MzhcdTA0M0NcdTA0M0VcdTA0M0EgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzOFx1MDQzNyBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDM4XHUwNDNBXHUwNDMwIChcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDM1XHUwNDMzXHUwNDNFIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0MzIgXHUwNDQxXHUwNDNEXHUwNDM4XHUwNDNDXHUwNDNBXHUwNDM1IFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzQSkgKi9cbmV4cG9ydCBmdW5jdGlvbiBtaWdyYXRlTWF0ZXJpYWxTbmFwc2hvdChcbiAgbWF0ZXJpYWw6IE1hdGVyaWFsIHwgbnVsbCB8IHVuZGVmaW5lZCxcbiAgdGFyaWZmczogVGFyaWZmcyxcbiAgcHJldlNjaGVtYTogbnVtYmVyLFxuKTogTWF0ZXJpYWwgfCBudWxsIHtcbiAgaWYgKCFtYXRlcmlhbCB8fCB0eXBlb2YgbWF0ZXJpYWwgIT09IFwib2JqZWN0XCIpIHJldHVybiBudWxsO1xuICByZXR1cm4gbWlncmF0ZU1hdGVyaWFscyhbbWF0ZXJpYWxdLCB0YXJpZmZzLCBwcmV2U2NoZW1hKVswXSA/PyBtYXRlcmlhbDtcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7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QUFHLE9BQUtBLE1BQUcsTUFBSSxXQUFXQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxPQUFLLFFBQU1BLE1BQUdBLE1BQUcsT0FBS0EsTUFBRyxPQUFLQyxLQUFFRCxNQUFHLFFBQU1BLE1BQUcsT0FBSyxXQUFXQyxFQUFDLElBQUVELE1BQUcsUUFBTUEsTUFBRyxPQUFLLFNBQVNDLEVBQUMsS0FBRyxRQUFRLElBQUksd0RBQXVELEVBQUMsTUFBS0QsSUFBRSxPQUFNQyxHQUFDLENBQUMsR0FBRUE7QUFBQSxVQUFFO0FBQUMsZ0JBQU0sSUFBRSxDQUFDLEdBQUUsVUFBUyxVQUFTLE9BQU0sT0FBTSxLQUFJLFVBQVMsVUFBUyxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxNQUFLLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxNQUFLLFNBQVEsTUFBSyxTQUFRLE1BQUssU0FBUSxLQUFJLFNBQVEsS0FBSSxTQUFRLEtBQUksU0FBUSxLQUFJLFNBQVEsSUFBRyxTQUFRLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFFBQVE7QUFBRSxtQkFBUyxFQUFFRCxJQUFFO0FBQUMsa0JBQU1DLEtBQUUsQ0FBQztBQUFFLFlBQUFELEdBQUUsT0FBTztBQUFFLGdCQUFJRSxLQUFFRixHQUFFLEtBQUssR0FBRUcsS0FBRUQsR0FBRTtBQUFLLGdCQUFHRCxHQUFFLElBQUVDLEdBQUUsT0FBTUMsTUFBRyxJQUFHRCxLQUFFRixHQUFFLEtBQUssR0FBRUUsR0FBRSxRQUFNQyxHQUFFLE9BQU0sSUFBSSxNQUFNLHlDQUF1Q0EsS0FBRSxjQUFZRCxHQUFFLE9BQUssR0FBRztBQUFFLG1CQUFPRCxHQUFFLElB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RUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsUUFDbEM7QUFBQSxNQUNGO0FBQUEsTUFDQTtBQUFBLFFBQ0UsZ0JBQWdCO0FBQUEsUUFDaEIsT0FBTztBQUFBLFVBQ0wsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEtBQUssV0FBVyxHQUFHO0FBQUEsVUFDbEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsUUFDbkM7QUFBQSxNQUNGO0FBQUEsTUFDQTtBQUFBLFFBQ0UsZ0JBQWdCO0FBQUEsUUFDaEIsT0FBTztBQUFBLFVBQ0wsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEtBQUssV0FBVyxHQUFHO0FBQUEsVUFDbEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FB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Q25DLFFBQUksWUFBWSxhQUFhLEVBQUUsTUFBTSxTQUFTLENBQUM7QUFBQSxFQUNqRCxPQUFPO0FBQ0wsUUFBSSxTQUFTLGtCQUFBQSxRQUFLLEtBQUssV0FBVyxNQUFNLFFBQVEsWUFBWSxDQUFDO0FBQUEsRUFDL0Q7QUFDRjtBQUVBLHFCQUFJLFVBQVUsRUFBRSxLQUFLLE1BQU07QUFDekIsY0FBWTtBQUNaLGNBQVk7QUFDWixlQUFhO0FBQ2IsdUJBQUksR0FBRyxZQUFZLE1BQU07QUFDdkIsUUFBSSwrQkFBYyxjQUFjLEVBQUUsV0FBVyxFQUFHLGNBQWE7QUFBQSxFQUMvRCxDQUFDO0FBQ0gsQ0FBQztBQUVELHFCQUFJLEdBQUcscUJBQXFCLE1BQU07QUFDaEMsTUFBSSxRQUFRLGFBQWEsU0FBVSxzQkFBSSxLQUFLO0FBQzlDLENBQUM7IiwKICAibmFtZXMiOiBbImV4cG9ydHMiLCAibW9kdWxlIiwgImUiLCAiYSIsICJ0IiwgInIiLCAibiIsICJzIiwgIm8iLCAibCIsICJ1IiwgImQiLCAiYyIsICJpIiwgImgiLCAieCIsICJrIiwgInYiLCAiZiIsICJwIiwgImIiLCAiaW1wb3J0X2VsZWN0cm9uIiwgImltcG9ydF9ub2RlX3BhdGgiLCAiaW1wb3J0X25vZGVfZnMiLCAiRHhmUGFyc2VyIiwgImZzIiwgInBhdGgiLCAiZGIiLCAicGF0aCIsICJmcyJdCn0K
