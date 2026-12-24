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

// src/core/types.ts
var BEND_RANGES = [
  { maxHalfPerimMm: 499, label: "\u0434\u043E 499 \u043C\u043C" },
  { maxHalfPerimMm: 1500, label: "500\u20131500 \u043C\u043C" },
  { maxHalfPerimMm: 3e3, label: "\u0441\u0432\u044B\u0448\u0435 1500 \u0434\u043E 3000 \u043C\u043C" }
];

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

// src/core/calc.ts
var STD_THICKNESSES = [1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20];
var STD_LEGS = [3, 4, 5, 6, 8, 10];
var STD_BEND_THICKNESSES = [1, 1.5, 2, 3, 4, 5, 6, 8];

// src/core/store.ts
var KEY_MASK = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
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
function normalizeExactRows(rows, key, valueKey) {
  const out = [];
  for (const r of Array.isArray(rows) ? rows : []) {
    if (!r || typeof r !== "object") continue;
    const rec = r;
    const k = toNum(rec[key]);
    const v = toNum(rec[valueKey]);
    if (Number.isFinite(k) && k > 0 && Number.isFinite(v) && v >= 0) {
      out.push({ [key]: k, [valueKey]: v });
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
  if (!s?.tariffs) return false;
  const t = s.tariffs;
  if (t.cutThicknessK?.length || t.weldLegK?.length) return true;
  if ("bendPriceTiers" in t || "bendEach" in t) return true;
  if (!Array.isArray(t.bendPriceRanges) || !t.bendPriceRanges.length) return true;
  const rows = (v) => Array.isArray(v) ? v : [];
  const hasMaxMm = (v) => rows(v).some((r) => r && typeof r === "object" && "maxMm" in r);
  if (hasMaxMm(t.gapByThickness) || hasMaxMm(t.cutPriceTiers)) return true;
  if (rows(t.weldPriceTiers).some((r) => r && typeof r === "object" && ("legMm" in r || "maxMm" in r))) {
    return true;
  }
  for (const m of s.materials ?? []) {
    if (hasMaxMm(m.priceTiers)) return true;
  }
  return false;
}
function migrateMaterials(materials, tariffs, prevSchema) {
  const fallbackPierce = flatPrice(tariffs.pierceEach) ?? 10;
  const globalWeld = normalizeExactRows(
    tariffs.weldPriceTiers,
    "thicknessMm",
    "pricePerMeter"
  );
  const isNewFormat = prevSchema >= SCHEMA_VERSION;
  return (Array.isArray(materials) ? materials : []).filter((m) => m && typeof m === "object").map((m) => {
    const raw = m;
    const ownPierce = flatPrice(raw.pierceEach);
    const pierceEach = ownPierce !== null ? ownPierce : fallbackPierce;
    const ownWeld = isNewFormat ? normalizeExactRows(
      Array.isArray(raw.weldPriceTiers) ? raw.weldPriceTiers : [],
      "thicknessMm",
      "pricePerMeter"
    ) : [];
    const weldRows = ownWeld.length ? ownWeld : globalWeld;
    const base = { ...m, pierceEach, weldPriceTiers: weldRows ? [...weldRows] : [] };
    if (!m.priceTiers?.length) return base;
    const tiersRaw = m.priceTiers;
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
  const prevSchema = typeof s.schema === "number" ? s.schema : 0;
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
function migrateTariffs(stored, d, prevSchema = 0) {
  const isNewFormat = prevSchema >= SCHEMA_VERSION;
  const old = stored ?? {};
  let cutRaw = old.cutPriceTiers;
  if ((!Array.isArray(cutRaw) || !cutRaw.length) && old.cutThicknessK?.length) {
    cutRaw = old.cutThicknessK.map((r) => ({
      maxMm: r.maxMm,
      pricePerMeter: roundM(r.k * (stored?.cutPerMeter ?? d.cutPerMeter))
    }));
  }
  const cutFlat = flatPrice(stored?.cutPerMeter);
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
    stored?.gapByThickness,
    "maxMm",
    "thicknessMm",
    "gapMm",
    STD_THICKNESSES,
    d.gapByThickness
  );
  let weldRaw = old.weldPriceTiers;
  if ((!Array.isArray(weldRaw) || !weldRaw.length) && old.weldLegK?.length) {
    weldRaw = old.weldLegK.map((r) => ({
      legMm: r.legMm,
      pricePerMeter: roundM(r.k * (stored?.weldPerMeter ?? d.weldPerMeter))
    }));
  }
  const weldFlat = flatPrice(stored?.weldPerMeter);
  const weldFallback = weldFlat !== null ? seedTable(STD_THICKNESSES, "thicknessMm", "pricePerMeter", weldFlat) : d.weldPriceTiers;
  let weldPriceTiers;
  if (isNewFormat) {
    const rows = normalizeExactRows(
      Array.isArray(weldRaw) ? weldRaw : void 0,
      "thicknessMm",
      "pricePerMeter"
    );
    weldPriceTiers = rows.length ? rows : normalizeExactRows(weldFallback, "thicknessMm", "pricePerMeter");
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
    bendPriceRanges = normalizeBendRanges(stored?.bendPriceRanges, defaultBend);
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
    ...stored,
    wasteRate: flatPrice(stored?.wasteRate) ?? d.wasteRate,
    zincPerTon: flatPrice(stored?.zincPerTon) ?? d.zincPerTon,
    cutPerMeter: cutFlat ?? d.cutPerMeter,
    weldPerMeter: weldFlat ?? d.weldPerMeter,
    pierceEach: flatPrice(stored?.pierceEach) ?? d.pierceEach,
    markupPct: markup(stored?.markupPct),
    cutMarkupPct: markup(stored?.cutMarkupPct),
    bendMarkupPct: markup(stored?.bendMarkupPct),
    weldMarkupPct: markup(stored?.weldMarkupPct),
    zincMarkupPct: markup(stored?.zincMarkupPct),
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
function saveSettings(db2, s) {
  const stored = s.apiKey === KEY_MASK ? { ...s, apiKey: getSettings(db2).apiKey } : s;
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL2R4Zi1wYXJzZXIvZGlzdC9keGYtcGFyc2VyLmpzIiwgIi4uL2VsZWN0cm9uL21haW4udHMiLCAiLi4vZWxlY3Ryb24vemVuLnRzIiwgIi4uL2VsZWN0cm9uL3VwZGF0ZXIudHMiLCAiLi4vc3JjL2NvcmUvdXBkYXRlLnRzIiwgIi4uL3NyYy9jb3JlL2R4Zi50cyIsICIuLi9zcmMvY29yZS9zdG9yZS50cyIsICIuLi9zcmMvY29yZS90eXBlcy50cyIsICIuLi9zcmMvY29yZS9kZWZhdWx0cy50cyIsICIuLi9zcmMvY29yZS9jcnlwdG8udHMiLCAiLi4vc3JjL2NvcmUvY2FsYy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiIWZ1bmN0aW9uKGUsYSl7XCJvYmplY3RcIj09dHlwZW9mIGV4cG9ydHMmJlwib2JqZWN0XCI9PXR5cGVvZiBtb2R1bGU/bW9kdWxlLmV4cG9ydHM9YSgpOlwiZnVuY3Rpb25cIj09dHlwZW9mIGRlZmluZSYmZGVmaW5lLmFtZD9kZWZpbmUoW10sYSk6XCJvYmplY3RcIj09dHlwZW9mIGV4cG9ydHM/ZXhwb3J0cy5EeGZQYXJzZXI9YSgpOmUuRHhmUGFyc2VyPWEoKX0oXCJ1bmRlZmluZWRcIiE9dHlwZW9mIHNlbGY/c2VsZjp0aGlzLChmdW5jdGlvbigpe3JldHVybigoKT0+e3ZhciBlPXs0MzpmdW5jdGlvbihlLGEsdCl7dmFyIHIsbjshZnVuY3Rpb24ocyxvKXtcInVzZSBzdHJpY3RcIjt2b2lkIDA9PT0obj1cImZ1bmN0aW9uXCI9PXR5cGVvZihyPWZ1bmN0aW9uKCl7dmFyIGU9ZnVuY3Rpb24oKXt9LGE9XCJ1bmRlZmluZWRcIix0PXR5cGVvZiB3aW5kb3chPT1hJiZ0eXBlb2Ygd2luZG93Lm5hdmlnYXRvciE9PWEmJi9UcmlkZW50XFwvfE1TSUUgLy50ZXN0KHdpbmRvdy5uYXZpZ2F0b3IudXNlckFnZW50KSxyPVtcInRyYWNlXCIsXCJkZWJ1Z1wiLFwiaW5mb1wiLFwid2FyblwiLFwiZXJyb3JcIl07ZnVuY3Rpb24gbihlLGEpe3ZhciB0PWVbYV07aWYoXCJmdW5jdGlvblwiPT10eXBlb2YgdC5iaW5kKXJldHVybiB0LmJpbmQoZSk7dHJ5e3JldHVybiBGdW5jdGlvbi5wcm90b3R5cGUuYmluZC5jYWxsKHQsZSl9Y2F0Y2goYSl7cmV0dXJuIGZ1bmN0aW9uKCl7cmV0dXJuIEZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5hcHBseSh0LFtlLGFyZ3VtZW50c10pfX19ZnVuY3Rpb24gcygpe2NvbnNvbGUubG9nJiYoY29uc29sZS5sb2cuYXBwbHk/Y29uc29sZS5sb2cuYXBwbHkoY29uc29sZSxhcmd1bWVudHMpOkZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5hcHBseShjb25zb2xlLmxvZyxbY29uc29sZSxhcmd1bWVudHNdKSksY29uc29sZS50cmFjZSYmY29uc29sZS50cmFjZSgpfWZ1bmN0aW9uIG8ocil7cmV0dXJuXCJkZWJ1Z1wiPT09ciYmKHI9XCJsb2dcIiksdHlwZW9mIGNvbnNvbGUhPT1hJiYoXCJ0cmFjZVwiPT09ciYmdD9zOnZvaWQgMCE9PWNvbnNvbGVbcl0/bihjb25zb2xlLHIpOnZvaWQgMCE9PWNvbnNvbGUubG9nP24oY29uc29sZSxcImxvZ1wiKTplKX1mdW5jdGlvbiBjKGEsdCl7Zm9yKHZhciBuPTA7bjxyLmxlbmd0aDtuKyspe3ZhciBzPXJbbl07dGhpc1tzXT1uPGE/ZTp0aGlzLm1ldGhvZEZhY3RvcnkocyxhLHQpfXRoaXMubG9nPXRoaXMuZGVidWd9ZnVuY3Rpb24gbChlLHQscil7cmV0dXJuIGZ1bmN0aW9uKCl7dHlwZW9mIGNvbnNvbGUhPT1hJiYoYy5jYWxsKHRoaXMsdCxyKSx0aGlzW2VdLmFwcGx5KHRoaXMsYXJndW1lbnRzKSl9fWZ1bmN0aW9uIGkoZSxhLHQpe3JldHVybiBvKGUpfHxsLmFwcGx5KHRoaXMsYXJndW1lbnRzKX1mdW5jdGlvbiB1KGUsdCxuKXt2YXIgcyxvPXRoaXMsbD1cImxvZ2xldmVsXCI7ZnVuY3Rpb24gdSgpe3ZhciBlO2lmKHR5cGVvZiB3aW5kb3chPT1hJiZsKXt0cnl7ZT13aW5kb3cubG9jYWxTdG9yYWdlW2xdfWNhdGNoKGUpe31pZih0eXBlb2YgZT09PWEpdHJ5e3ZhciB0PXdpbmRvdy5kb2N1bWVudC5jb29raWUscj10LmluZGV4T2YoZW5jb2RlVVJJQ29tcG9uZW50KGwpK1wiPVwiKTstMSE9PXImJihlPS9eKFteO10rKS8uZXhlYyh0LnNsaWNlKHIpKVsxXSl9Y2F0Y2goZSl7fXJldHVybiB2b2lkIDA9PT1vLmxldmVsc1tlXSYmKGU9dm9pZCAwKSxlfX1cInN0cmluZ1wiPT10eXBlb2YgZT9sKz1cIjpcIitlOlwic3ltYm9sXCI9PXR5cGVvZiBlJiYobD12b2lkIDApLG8ubmFtZT1lLG8ubGV2ZWxzPXtUUkFDRTowLERFQlVHOjEsSU5GTzoyLFdBUk46MyxFUlJPUjo0LFNJTEVOVDo1fSxvLm1ldGhvZEZhY3Rvcnk9bnx8aSxvLmdldExldmVsPWZ1bmN0aW9uKCl7cmV0dXJuIHN9LG8uc2V0TGV2ZWw9ZnVuY3Rpb24odCxuKXtpZihcInN0cmluZ1wiPT10eXBlb2YgdCYmdm9pZCAwIT09by5sZXZlbHNbdC50b1VwcGVyQ2FzZSgpXSYmKHQ9by5sZXZlbHNbdC50b1VwcGVyQ2FzZSgpXSksIShcIm51bWJlclwiPT10eXBlb2YgdCYmdD49MCYmdDw9by5sZXZlbHMuU0lMRU5UKSl0aHJvd1wibG9nLnNldExldmVsKCkgY2FsbGVkIHdpdGggaW52YWxpZCBsZXZlbDogXCIrdDtpZihzPXQsITEhPT1uJiZmdW5jdGlvbihlKXt2YXIgdD0ocltlXXx8XCJzaWxlbnRcIikudG9VcHBlckNhc2UoKTtpZih0eXBlb2Ygd2luZG93IT09YSYmbCl7dHJ5e3JldHVybiB2b2lkKHdpbmRvdy5sb2NhbFN0b3JhZ2VbbF09dCl9Y2F0Y2goZSl7fXRyeXt3aW5kb3cuZG9jdW1lbnQuY29va2llPWVuY29kZVVSSUNvbXBvbmVudChsKStcIj1cIit0K1wiO1wifWNhdGNoKGUpe319fSh0KSxjLmNhbGwobyx0LGUpLHR5cGVvZiBjb25zb2xlPT09YSYmdDxvLmxldmVscy5TSUxFTlQpcmV0dXJuXCJObyBjb25zb2xlIGF2YWlsYWJsZSBmb3IgbG9nZ2luZ1wifSxvLnNldERlZmF1bHRMZXZlbD1mdW5jdGlvbihlKXt1KCl8fG8uc2V0TGV2ZWwoZSwhMSl9LG8uZW5hYmxlQWxsPWZ1bmN0aW9uKGUpe28uc2V0TGV2ZWwoby5sZXZlbHMuVFJBQ0UsZSl9LG8uZGlzYWJsZUFsbD1mdW5jdGlvbihlKXtvLnNldExldmVsKG8ubGV2ZWxzLlNJTEVOVCxlKX07dmFyIGQ9dSgpO251bGw9PWQmJihkPW51bGw9PXQ/XCJXQVJOXCI6dCksby5zZXRMZXZlbChkLCExKX12YXIgZD1uZXcgdSx2PXt9O2QuZ2V0TG9nZ2VyPWZ1bmN0aW9uKGUpe2lmKFwic3ltYm9sXCIhPXR5cGVvZiBlJiZcInN0cmluZ1wiIT10eXBlb2YgZXx8XCJcIj09PWUpdGhyb3cgbmV3IFR5cGVFcnJvcihcIllvdSBtdXN0IHN1cHBseSBhIG5hbWUgd2hlbiBjcmVhdGluZyBhIGxvZ2dlci5cIik7dmFyIGE9dltlXTtyZXR1cm4gYXx8KGE9dltlXT1uZXcgdShlLGQuZ2V0TGV2ZWwoKSxkLm1ldGhvZEZhY3RvcnkpKSxhfTt2YXIgYj10eXBlb2Ygd2luZG93IT09YT93aW5kb3cubG9nOnZvaWQgMDtyZXR1cm4gZC5ub0NvbmZsaWN0PWZ1bmN0aW9uKCl7cmV0dXJuIHR5cGVvZiB3aW5kb3chPT1hJiZ3aW5kb3cubG9nPT09ZCYmKHdpbmRvdy5sb2c9YiksZH0sZC5nZXRMb2dnZXJzPWZ1bmN0aW9uKCl7cmV0dXJuIHZ9LGQuZGVmYXVsdD1kLGR9KT9yLmNhbGwoYSx0LGEsZSk6cil8fChlLmV4cG9ydHM9bil9KCl9fSxhPXt9O2Z1bmN0aW9uIHQocil7dmFyIG49YVtyXTtpZih2b2lkIDAhPT1uKXJldHVybiBuLmV4cG9ydHM7dmFyIHM9YVtyXT17ZXhwb3J0czp7fX07cmV0dXJuIGVbcl0uY2FsbChzLmV4cG9ydHMscyxzLmV4cG9ydHMsdCkscy5leHBvcnRzfXQubj1lPT57dmFyIGE9ZSYmZS5fX2VzTW9kdWxlPygpPT5lLmRlZmF1bHQ6KCk9PmU7cmV0dXJuIHQuZChhLHthfSksYX0sdC5kPShlLGEpPT57Zm9yKHZhciByIGluIGEpdC5vKGEscikmJiF0Lm8oZSxyKSYmT2JqZWN0LmRlZmluZVByb3BlcnR5KGUscix7ZW51bWVyYWJsZTohMCxnZXQ6YVtyXX0pfSx0Lm89KGUsYSk9Pk9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChlLGEpO3ZhciByPXt9O3JldHVybigoKT0+e1widXNlIHN0cmljdFwiO3QuZChyLHtEeGZQYXJzZXI6KCk9PlR9KTtjbGFzcyBle2NvbnN0cnVjdG9yKGUpe3RoaXMuX3BvaW50ZXI9MCx0aGlzLl9lb2Y9ITEsdGhpcy5fZGF0YT1lfW5leHQoKXtpZighdGhpcy5oYXNOZXh0KCkpdGhyb3cgdGhpcy5fZW9mP25ldyBFcnJvcihcIkNhbm5vdCBjYWxsICduZXh0JyBhZnRlciBFT0YgZ3JvdXAgaGFzIGJlZW4gcmVhZFwiKTpuZXcgRXJyb3IoXCJVbmV4cGVjdGVkIGVuZCBvZiBpbnB1dDogRU9GIGdyb3VwIG5vdCByZWFkIGJlZm9yZSBlbmQgb2YgZmlsZS4gRW5kZWQgb24gY29kZSBcIit0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKTtjb25zdCBlPXtjb2RlOnBhcnNlSW50KHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0pfTtyZXR1cm4gdGhpcy5fcG9pbnRlcisrLGUudmFsdWU9YShlLmNvZGUsdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXS50cmltKCkpLHRoaXMuX3BvaW50ZXIrKywwPT09ZS5jb2RlJiZcIkVPRlwiPT09ZS52YWx1ZSYmKHRoaXMuX2VvZj0hMCksdGhpcy5sYXN0UmVhZEdyb3VwPWUsZX1wZWVrKCl7aWYoIXRoaXMuaGFzTmV4dCgpKXRocm93IHRoaXMuX2VvZj9uZXcgRXJyb3IoXCJDYW5ub3QgY2FsbCAnbmV4dCcgYWZ0ZXIgRU9GIGdyb3VwIGhhcyBiZWVuIHJlYWRcIik6bmV3IEVycm9yKFwiVW5leHBlY3RlZCBlbmQgb2YgaW5wdXQ6IEVPRiBncm91cCBub3QgcmVhZCBiZWZvcmUgZW5kIG9mIGZpbGUuIEVuZGVkIG9uIGNvZGUgXCIrdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSk7Y29uc3QgZT17Y29kZTpwYXJzZUludCh0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKX07cmV0dXJuIGUudmFsdWU9YShlLmNvZGUsdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyKzFdLnRyaW0oKSksZX1yZXdpbmQoZT0xKXt0aGlzLl9wb2ludGVyPXRoaXMuX3BvaW50ZXItMiplfWhhc05leHQoKXtyZXR1cm4hKHRoaXMuX2VvZnx8dGhpcy5fcG9pbnRlcj50aGlzLl9kYXRhLmxlbmd0aC0yKX1pc0VPRigpe3JldHVybiB0aGlzLl9lb2Z9fWZ1bmN0aW9uIGEoZSxhKXtyZXR1cm4gZTw9OT9hOmU+PTEwJiZlPD01OT9wYXJzZUZsb2F0KGEpOmU+PTYwJiZlPD05OT9wYXJzZUludChhKTplPj0xMDAmJmU8PTEwOT9hOmU+PTExMCYmZTw9MTQ5P3BhcnNlRmxvYXQoYSk6ZT49MTYwJiZlPD0xNzk/cGFyc2VJbnQoYSk6ZT49MjEwJiZlPD0yMzk/cGFyc2VGbG9hdChhKTplPj0yNzAmJmU8PTI4OT9wYXJzZUludChhKTplPj0yOTAmJmU8PTI5OT9mdW5jdGlvbihlKXtpZihcIjBcIj09PWUpcmV0dXJuITE7aWYoXCIxXCI9PT1lKXJldHVybiEwO3Rocm93IFR5cGVFcnJvcihcIlN0cmluZyAnXCIrZStcIicgY2Fubm90IGJlIGNhc3QgdG8gQm9vbGVhbiB0eXBlXCIpfShhKTplPj0zMDAmJmU8PTM2OT9hOmU+PTM3MCYmZTw9Mzg5P3BhcnNlSW50KGEpOmU+PTM5MCYmZTw9Mzk5P2E6ZT49NDAwJiZlPD00MDk/cGFyc2VJbnQoYSk6ZT49NDEwJiZlPD00MTk/YTplPj00MjAmJmU8PTQyOT9wYXJzZUludChhKTplPj00MzAmJmU8PTQzOT9hOmU+PTQ0MCYmZTw9NDU5P3BhcnNlSW50KGEpOmU+PTQ2MCYmZTw9NDY5P3BhcnNlRmxvYXQoYSk6ZT49NDcwJiZlPD00ODF8fDk5OT09PWV8fGU+PTFlMyYmZTw9MTAwOT9hOmU+PTEwMTAmJmU8PTEwNTk/cGFyc2VGbG9hdChhKTplPj0xMDYwJiZlPD0xMDcxP3BhcnNlSW50KGEpOihjb25zb2xlLmxvZyhcIldBUk5JTkc6IEdyb3VwIGNvZGUgZG9lcyBub3QgaGF2ZSBhIGRlZmluZWQgdHlwZTogJWpcIix7Y29kZTplLHZhbHVlOmF9KSxhKX1jb25zdCBuPVswLDE2NzExNjgwLDE2Nzc2OTYwLDY1MjgwLDY1NTM1LDI1NSwxNjcxMTkzNSwxNjc3NzIxNSw4NDIxNTA0LDEyNjMyMjU2LDE2NzExNjgwLDE2NzQ0MzE5LDEzMzY5MzQ0LDEzMzk1NTU4LDEwMDI3MDA4LDEwMDQ2NTQwLDgzMjMwNzIsODMzOTI2Myw0OTgwNzM2LDQ5OTA1MDIsMTY3Mjc4MDgsMTY3NTI1MTEsMTMzODI0MDAsMTM0MDE5NTgsMTAwMzY3MzYsMTAwNTE0MDQsODMzMTAwOCw4MzQzMzU5LDQ5ODU2MDAsNDk5MjgwNiwxNjc0NDE5MiwxNjc2MDcwMywxMzM5NTQ1NiwxMzQwODYxNCwxMDA0NjQ2NCwxMDA1NjI2OCw4MzM5MjAwLDgzNDc0NTUsNDk5MDQ2NCw0OTk1MzY2LDE2NzYwNTc2LDE2NzY4ODk1LDEzNDA4NTEyLDEzNDE1MDE0LDEwMDU2MTkyLDEwMDYxMTMyLDgzNDczOTIsODM1MTU1MSw0OTk1MzI4LDQ5OTc2NzAsMTY3NzY5NjAsMTY3NzcwODcsMTM0MjE1NjgsMTM0MjE2NzAsMTAwMDAzODQsMTAwMDA0NjAsODM1NTU4NCw4MzU1NjQ3LDUwMDAxOTIsNTAwMDIzMCwxMjU4MjY1NiwxNDY3OTkzNSwxMDA3OTIzMiwxMTcxNzczNCw3NTEwMDE2LDg3NTUyNzYsNjI1ODQzMiw3MzA3MDcxLDM3NTUwMDgsNDM0NDg3MCw4Mzg4MzUyLDEyNTgyNzgzLDY3MzY4OTYsMTAwNzkzMzQsNTAxOTY0OCw3NTEwMDkyLDQxNjEyODAsNjI1ODQ5NSwyNTA5ODI0LDM3NTUwNDYsNDE5NDA0OCwxMDQ4NTYzMSwzMzk0NTYwLDgzNzUzOTgsMjUyOTI4MCw2MjY0OTA4LDIwNjQxMjgsNTIwOTkxOSwxMjY0NjQwLDMwOTk2ODYsNjUyODAsODM4ODQ3OSw1MjIyNCw2NzM2OTk4LDM4OTEyLDUwMTk3MjQsMzI1MTIsNDE2MTM0MywxOTQ1NiwyNTA5ODYyLDY1MzQzLDgzODg1MTEsNTIyNzUsNjczNzAyMywzODk1MCw1MDE5NzQzLDMyNTQzLDQxNjEzNTksMTk0NzUsMjUwOTg3MSw2NTQwNyw4Mzg4NTQzLDUyMzI2LDY3MzcwNDksMzg5ODgsNTAxOTc2MiwzMjU3NSw0MTYxMzc1LDE5NDk0LDI1MDk4ODEsNjU0NzEsODM4ODU3NSw1MjM3Nyw2NzM3MDc0LDM5MDI2LDUwMTk3ODEsMzI2MDcsNDE2MTM5MSwxOTUxMywyNTA5ODkwLDY1NTM1LDgzODg2MDcsNTI0MjgsNjczNzEwMCwzOTA2NCw1MDE5ODAwLDMyNjM5LDQxNjE0MDcsMTk1MzIsMjUwOTkwMCw0OTE1MSw4MzgwNDE1LDM5MzcyLDY3MzA0NDQsMjkzMzYsNTAxNDkzNiwyNDQ0Nyw0MTU3MzExLDE0NjY4LDI1MDczNDAsMzI3NjcsODM3MjIyMywyNjMxNiw2NzI0MDQ0LDE5NjA4LDUwMTAwNzIsMTYyNTUsNDE1MzIxNSw5ODA0LDI1MDUwMzYsMTYzODMsODM2NDAzMSwxMzI2MCw2NzE3Mzg4LDk4ODAsNTAwNTIwOCw4MDYzLDQxNDkxMTksNDk0MCwyNTAyNDc2LDI1NSw4MzU1ODM5LDIwNCw2NzEwOTg4LDE1Miw1MDAwMzQ0LDEyNyw0MTQ1MDIzLDc2LDI1MDAxNzIsNDEyOTAyMywxMDQ1Mjk5MSwzMzQyNTQwLDgzNDkzODgsMjQ5MDUyMCw2MjQ1NTI4LDIwMzE3NDMsNTE5MzU5OSwxMjQ1MjYwLDMwODk5OTYsODMyMzMyNywxMjU1MDE0Myw2Njg0ODc2LDEwMDUzMzI0LDQ5ODA4ODgsNzQ5MDcxMiw0MTI4ODk1LDYyNDIxNzUsMjQ5MDQ0NCwzNzQ1MzU2LDEyNTE3NjMxLDE0NjQ3Mjk1LDEwMDI3MjEyLDExNjkxNzI0LDc0NzEyNTYsODczNTg5Niw2MjI2MDQ3LDcyOTA3NTEsMzczNTYyOCw0MzM1MTgwLDE2NzExOTM1LDE2NzQ0NDQ3LDEzMzY5NTQ4LDEzMzk1NjYwLDk5NjE2MjQsOTk4MTA4MCw4MzIzMTk5LDgzMzkzMjcsNDk4MDgxMiw0OTkwNTQwLDE2NzExODcxLDE2NzQ0NDE1LDEzMzY5NDk3LDEzMzk1NjM0LDk5NjE1ODYsOTk4MTA2MSw4MzIzMTY3LDgzMzkzMTEsNDk4MDc5Myw0OTkwNTMwLDE2NzExODA3LDE2NzQ0MzgzLDEzMzY5NDQ2LDEzMzk1NjA5LDk5NjE1NDgsOTk4MTA0Miw4MzIzMTM1LDgzMzkyOTUsNDk4MDc3NCw0OTkwNTIxLDE2NzExNzQzLDE2NzQ0MzUxLDEzMzY5Mzk1LDEzMzk1NTgzLDk5NjE1MTAsOTk4MTAyMyw4MzIzMTAzLDgzMzkyNzksNDk4MDc1NSw0OTkwNTExLDMzNTU0NDMsNTk4NzE2Myw4Njg0Njc2LDExMzgyMTg5LDE0MDc5NzAyLDE2Nzc3MjE1XTtmdW5jdGlvbiBzKGUpe2NvbnN0IGE9e307ZS5yZXdpbmQoKTtsZXQgdD1lLm5leHQoKSxyPXQuY29kZTtpZihhLng9dC52YWx1ZSxyKz0xMCx0PWUubmV4dCgpLHQuY29kZSE9cil0aHJvdyBuZXcgRXJyb3IoXCJFeHBlY3RlZCBjb2RlIGZvciBwb2ludCB2YWx1ZSB0byBiZSBcIityK1wiIGJ1dCBnb3QgXCIrdC5jb2RlK1wiLlwiKTtyZXR1cm4gYS55PXQudmFsdWUscis9MTAsdD1lLm5leHQoKSx0LmNvZGUhPXI/KGUucmV3aW5kKCksYSk6KGEuej10LnZhbHVlLGEpfWZ1bmN0aW9uIG8oZSxhLHQpe3N3aXRjaChhLmNvZGUpe2Nhc2UgMDplLnR5cGU9YS52YWx1ZTticmVhaztjYXNlIDU6ZS5oYW5kbGU9YS52YWx1ZTticmVhaztjYXNlIDY6ZS5saW5lVHlwZT1hLnZhbHVlO2JyZWFrO2Nhc2UgODplLmxheWVyPWEudmFsdWU7YnJlYWs7Y2FzZSA0ODplLmxpbmVUeXBlU2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDYwOmUudmlzaWJsZT0wPT09YS52YWx1ZTticmVhaztjYXNlIDYyOmUuY29sb3JJbmRleD1hLnZhbHVlLGUuY29sb3I9KHI9TWF0aC5hYnMoYS52YWx1ZSksbltyXSk7YnJlYWs7Y2FzZSA2NzplLmluUGFwZXJTcGFjZT0wIT09YS52YWx1ZTticmVhaztjYXNlIDEwMDpicmVhaztjYXNlIDEwMTpmb3IoOzAhPWEuY29kZTspYT10Lm5leHQoKTt0LnJld2luZCgpO2JyZWFrO2Nhc2UgMzMwOmUub3duZXJIYW5kbGU9YS52YWx1ZTticmVhaztjYXNlIDM0NzplLm1hdGVyaWFsT2JqZWN0SGFuZGxlPWEudmFsdWU7YnJlYWs7Y2FzZSAzNzA6ZS5saW5ld2VpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MjA6ZS5jb2xvcj1hLnZhbHVlO2JyZWFrO2Nhc2UgMWUzOmUuZXh0ZW5kZWREYXRhPWUuZXh0ZW5kZWREYXRhfHx7fSxlLmV4dGVuZGVkRGF0YS5jdXN0b21TdHJpbmdzPWUuZXh0ZW5kZWREYXRhLmN1c3RvbVN0cmluZ3N8fFtdLGUuZXh0ZW5kZWREYXRhLmN1c3RvbVN0cmluZ3MucHVzaChhLnZhbHVlKTticmVhaztjYXNlIDEwMDE6ZS5leHRlbmRlZERhdGE9ZS5leHRlbmRlZERhdGF8fHt9LGUuZXh0ZW5kZWREYXRhLmFwcGxpY2F0aW9uTmFtZT1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6cmV0dXJuITF9dmFyIHI7cmV0dXJuITB9Y2xhc3MgY3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIjNERkFDRVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSA3MDp0LnNoYXBlPTE9PSgxJmEudmFsdWUpLHQuaGFzQ29udGludW91c0xpbmV0eXBlUGF0dGVybj0xMjg9PSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSAxMDp0LnZlcnRpY2VzPWwoZSxhKSxhPWUubGFzdFJlYWRHcm91cDticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWZ1bmN0aW9uIGwoZSxhKXt2YXIgdD1bXSxyPSExLG49ITE7Zm9yKGxldCBvPTA7bzw9NDtvKyspe2Zvcih2YXIgcz17fTshZS5pc0VPRigpJiYwIT09YS5jb2RlJiYhbjspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6Y2FzZSAxMTpjYXNlIDEyOmNhc2UgMTM6aWYocil7bj0hMDtjb250aW51ZX1zLng9YS52YWx1ZSxyPSEwO2JyZWFrO2Nhc2UgMjA6Y2FzZSAyMTpjYXNlIDIyOmNhc2UgMjM6cy55PWEudmFsdWU7YnJlYWs7Y2FzZSAzMDpjYXNlIDMxOmNhc2UgMzI6Y2FzZSAzMzpzLno9YS52YWx1ZTticmVhaztkZWZhdWx0OnJldHVybiB0fWE9ZS5uZXh0KCl9dC5wdXNoKHMpLHI9ITEsbj0hMX1yZXR1cm4gZS5yZXdpbmQoKSx0fWNsYXNzIGl7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJBUkNcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5jZW50ZXI9cyhlKTticmVhaztjYXNlIDQwOnQucmFkaXVzPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnN0YXJ0QW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZTticmVhaztjYXNlIDUxOnQuZW5kQW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZSx0LmFuZ2xlTGVuZ3RoPXQuZW5kQW5nbGUtdC5zdGFydEFuZ2xlO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjIwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWT1hLnZhbHVlO2JyZWFrO2Nhc2UgMjMwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgdXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkFUVERFRlwifXBhcnNlRW50aXR5KGUsYSl7dmFyIHQ9e3R5cGU6YS52YWx1ZSxzY2FsZToxLHRleHRTdHlsZTpcIlNUQU5EQVJEXCJ9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDE6dC50ZXh0PWEudmFsdWU7YnJlYWs7Y2FzZSAyOnQudGFnPWEudmFsdWU7YnJlYWs7Y2FzZSAzOnQucHJvbXB0PWEudmFsdWU7YnJlYWs7Y2FzZSA3OnQudGV4dFN0eWxlPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LnN0YXJ0UG9pbnQ9cyhlKTticmVhaztjYXNlIDExOnQuZW5kUG9pbnQ9cyhlKTticmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSA0MDp0LnRleHRIZWlnaHQ9YS52YWx1ZTticmVhaztjYXNlIDQxOnQuc2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDUwOnQucm90YXRpb249YS52YWx1ZTticmVhaztjYXNlIDUxOnQub2JsaXF1ZUFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSA3MDp0LmludmlzaWJsZT0hISgxJmEudmFsdWUpLHQuY29uc3RhbnQ9ISEoMiZhLnZhbHVlKSx0LnZlcmlmaWNhdGlvblJlcXVpcmVkPSEhKDQmYS52YWx1ZSksdC5wcmVzZXQ9ISEoOCZhLnZhbHVlKTticmVhaztjYXNlIDcxOnQuYmFja3dhcmRzPSEhKDImYS52YWx1ZSksdC5taXJyb3JlZD0hISg0JmEudmFsdWUpO2JyZWFrO2Nhc2UgNzI6dC5ob3Jpem9udGFsSnVzdGlmaWNhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5maWVsZExlbmd0aD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzQ6dC52ZXJ0aWNhbEp1c3RpZmljYXRpb249YS52YWx1ZTticmVhaztjYXNlIDEwMDpicmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGR7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJDSVJDTEVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5jZW50ZXI9cyhlKTticmVhaztjYXNlIDQwOnQucmFkaXVzPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnN0YXJ0QW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZTticmVhaztjYXNlIDUxOmNvbnN0IHI9TWF0aC5QSS8xODAqYS52YWx1ZTtyPHQuc3RhcnRBbmdsZT90LmFuZ2xlTGVuZ3RoPXIrMipNYXRoLlBJLXQuc3RhcnRBbmdsZTp0LmFuZ2xlTGVuZ3RoPXItdC5zdGFydEFuZ2xlLHQuZW5kQW5nbGU9cjticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHZ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJESU1FTlNJT05cIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMjp0LmJsb2NrPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LmFuY2hvclBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0Lm1pZGRsZU9mVGV4dD1zKGUpO2JyZWFrO2Nhc2UgMTI6dC5pbnNlcnRpb25Qb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTM6dC5saW5lYXJPckFuZ3VsYXJQb2ludDE9cyhlKTticmVhaztjYXNlIDE0OnQubGluZWFyT3JBbmd1bGFyUG9pbnQyPXMoZSk7YnJlYWs7Y2FzZSAxNTp0LmRpYW1ldGVyT3JSYWRpdXNQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTY6dC5hcmNQb2ludD1zKGUpO2JyZWFrO2Nhc2UgNzA6dC5kaW1lbnNpb25UeXBlPWEudmFsdWU7YnJlYWs7Y2FzZSA3MTp0LmF0dGFjaG1lbnRQb2ludD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDI6dC5hY3R1YWxNZWFzdXJlbWVudD1hLnZhbHVlO2JyZWFrO2Nhc2UgMTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDUwOnQuYW5nbGU9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGJ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJFTExJUFNFXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY2VudGVyPXMoZSk7YnJlYWs7Y2FzZSAxMTp0Lm1ham9yQXhpc0VuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSA0MDp0LmF4aXNSYXRpbz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC5zdGFydEFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mjp0LmVuZEFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSAyOnQubmFtZT1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgcHtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIklOU0VSVFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAyOnQubmFtZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC54U2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDQyOnQueVNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mzp0LnpTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzA6dC5jb2x1bW5Db3VudD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzE6dC5yb3dDb3VudD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDQ6dC5jb2x1bW5TcGFjaW5nPWEudmFsdWU7YnJlYWs7Y2FzZSA0NTp0LnJvd1NwYWNpbmc9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgZntjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkxJTkVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC52ZXJ0aWNlcy51bnNoaWZ0KHMoZSkpO2JyZWFrO2Nhc2UgMTE6dC52ZXJ0aWNlcy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBre2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiTFdQT0xZTElORVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtsZXQgcj0wO2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDM4OnQuZWxldmF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAzOTp0LmRlcHRoPWEudmFsdWU7YnJlYWs7Y2FzZSA3MDp0LnNoYXBlPTE9PSgxJmEudmFsdWUpLHQuaGFzQ29udGludW91c0xpbmV0eXBlUGF0dGVybj0xMjg9PSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA5MDpyPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LnZlcnRpY2VzPXgocixlKTticmVhaztjYXNlIDQzOjAhPT1hLnZhbHVlJiYodC53aWR0aD1hLnZhbHVlKTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWZ1bmN0aW9uIHgoZSxhKXtpZighZXx8ZTw9MCl0aHJvdyBFcnJvcihcIm4gbXVzdCBiZSBncmVhdGVyIHRoYW4gMCB2ZXJ0aWNpZXNcIik7Y29uc3QgdD1bXTtsZXQgcj0hMSxuPSExLHM9YS5sYXN0UmVhZEdyb3VwO2ZvcihsZXQgbz0wO288ZTtvKyspe2NvbnN0IGU9e307Zm9yKDshYS5pc0VPRigpJiYwIT09cy5jb2RlJiYhbjspe3N3aXRjaChzLmNvZGUpe2Nhc2UgMTA6aWYocil7bj0hMDtjb250aW51ZX1lLng9cy52YWx1ZSxyPSEwO2JyZWFrO2Nhc2UgMjA6ZS55PXMudmFsdWU7YnJlYWs7Y2FzZSAzMDplLno9cy52YWx1ZTticmVhaztjYXNlIDQwOmUuc3RhcnRXaWR0aD1zLnZhbHVlO2JyZWFrO2Nhc2UgNDE6ZS5lbmRXaWR0aD1zLnZhbHVlO2JyZWFrO2Nhc2UgNDI6MCE9cy52YWx1ZSYmKGUuYnVsZ2U9cy52YWx1ZSk7YnJlYWs7ZGVmYXVsdDpyZXR1cm4gYS5yZXdpbmQoKSxyJiZ0LnB1c2goZSksYS5yZXdpbmQoKSx0fXM9YS5uZXh0KCl9dC5wdXNoKGUpLHI9ITEsbj0hMX1yZXR1cm4gYS5yZXdpbmQoKSx0fWNsYXNzIGh7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJNVEVYVFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAzOmNhc2UgMTp0LnRleHQ/dC50ZXh0Kz1hLnZhbHVlOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5kaXJlY3Rpb25WZWN0b3I9cyhlKTticmVhaztjYXNlIDQwOnQuaGVpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LndpZHRoPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSA3MTp0LmF0dGFjaG1lbnRQb2ludD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5kcmF3aW5nRGlyZWN0aW9uPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyB5e2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiUE9JTlRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMzk6dC50aGlja25lc3M9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTAwOmJyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgZ3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlZFUlRFWFwifXBhcnNlRW50aXR5KGUsYSl7dmFyIHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC54PWEudmFsdWU7YnJlYWs7Y2FzZSAyMDp0Lnk9YS52YWx1ZTticmVhaztjYXNlIDMwOnQuej1hLnZhbHVlO2JyZWFrO2Nhc2UgNDA6Y2FzZSA0MTpicmVhaztjYXNlIDQyOjAhPWEudmFsdWUmJih0LmJ1bGdlPWEudmFsdWUpO2JyZWFrO2Nhc2UgNzA6dC5jdXJ2ZUZpdHRpbmdWZXJ0ZXg9MCE9KDEmYS52YWx1ZSksdC5jdXJ2ZUZpdFRhbmdlbnQ9MCE9KDImYS52YWx1ZSksdC5zcGxpbmVWZXJ0ZXg9MCE9KDgmYS52YWx1ZSksdC5zcGxpbmVDb250cm9sUG9pbnQ9MCE9KDE2JmEudmFsdWUpLHQudGhyZWVEUG9seWxpbmVWZXJ0ZXg9MCE9KDMyJmEudmFsdWUpLHQudGhyZWVEUG9seWxpbmVNZXNoPTAhPSg2NCZhLnZhbHVlKSx0LnBvbHlmYWNlTWVzaFZlcnRleD0wIT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgNTA6YnJlYWs7Y2FzZSA3MTp0LmZhY2VBPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mjp0LmZhY2VCPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mzp0LmZhY2VDPWEudmFsdWU7YnJlYWs7Y2FzZSA3NDp0LmZhY2VEPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBFe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiUE9MWUxJTkVcIn1wYXJzZUVudGl0eShlLGEpe3ZhciB0PXt0eXBlOmEudmFsdWUsdmVydGljZXM6W119O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOmNhc2UgMjA6Y2FzZSAzMDpicmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSA0MDpjYXNlIDQxOmJyZWFrO2Nhc2UgNzA6dC5zaGFwZT0wIT0oMSZhLnZhbHVlKSx0LmluY2x1ZGVzQ3VydmVGaXRWZXJ0aWNlcz0wIT0oMiZhLnZhbHVlKSx0LmluY2x1ZGVzU3BsaW5lRml0VmVydGljZXM9MCE9KDQmYS52YWx1ZSksdC5pczNkUG9seWxpbmU9MCE9KDgmYS52YWx1ZSksdC5pczNkUG9seWdvbk1lc2g9MCE9KDE2JmEudmFsdWUpLHQuaXMzZFBvbHlnb25NZXNoQ2xvc2VkPTAhPSgzMiZhLnZhbHVlKSx0LmlzUG9seWZhY2VNZXNoPTAhPSg2NCZhLnZhbHVlKSx0Lmhhc0NvbnRpbnVvdXNMaW5ldHlwZVBhdHRlcm49MCE9KDEyOCZhLnZhbHVlKTticmVhaztjYXNlIDcxOmNhc2UgNzI6Y2FzZSA3MzpjYXNlIDc0OmNhc2UgNzU6YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHQudmVydGljZXM9ZnVuY3Rpb24oZSxhKXtjb25zdCB0PW5ldyBnLHI9W107Zm9yKDshZS5pc0VPRigpOylpZigwPT09YS5jb2RlKWlmKFwiVkVSVEVYXCI9PT1hLnZhbHVlKXIucHVzaCh0LnBhcnNlRW50aXR5KGUsYSkpLGE9ZS5sYXN0UmVhZEdyb3VwO2Vsc2UgaWYoXCJTRVFFTkRcIj09PWEudmFsdWUpe3coZSxhKTticmVha31yZXR1cm4gcn0oZSxhKSx0fX1mdW5jdGlvbiB3KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT1hLmNvZGU7KW8odCxhLGUpLGE9ZS5uZXh0KCk7cmV0dXJuIHR9Y2xhc3MgbXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlNPTElEXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWUscG9pbnRzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LnBvaW50c1swXT1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5wb2ludHNbMV09cyhlKTticmVhaztjYXNlIDEyOnQucG9pbnRzWzJdPXMoZSk7YnJlYWs7Y2FzZSAxMzp0LnBvaW50c1szXT1zKGUpO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBGe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiU1BMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY29udHJvbFBvaW50c3x8KHQuY29udHJvbFBvaW50cz1bXSksdC5jb250cm9sUG9pbnRzLnB1c2gocyhlKSk7YnJlYWs7Y2FzZSAxMTp0LmZpdFBvaW50c3x8KHQuZml0UG9pbnRzPVtdKSx0LmZpdFBvaW50cy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMTI6dC5zdGFydFRhbmdlbnQ9cyhlKTticmVhaztjYXNlIDEzOnQuZW5kVGFuZ2VudD1zKGUpO2JyZWFrO2Nhc2UgNDA6dC5rbm90VmFsdWVzfHwodC5rbm90VmFsdWVzPVtdKSx0Lmtub3RWYWx1ZXMucHVzaChhLnZhbHVlKTticmVhaztjYXNlIDcwOjAhPSgxJmEudmFsdWUpJiYodC5jbG9zZWQ9ITApLDAhPSgyJmEudmFsdWUpJiYodC5wZXJpb2RpYz0hMCksMCE9KDQmYS52YWx1ZSkmJih0LnJhdGlvbmFsPSEwKSwwIT0oOCZhLnZhbHVlKSYmKHQucGxhbmFyPSEwKSwwIT0oMTYmYS52YWx1ZSkmJih0LnBsYW5hcj0hMCx0LmxpbmVhcj0hMCk7YnJlYWs7Y2FzZSA3MTp0LmRlZ3JlZU9mU3BsaW5lQ3VydmU9YS52YWx1ZTticmVhaztjYXNlIDcyOnQubnVtYmVyT2ZLbm90cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5udW1iZXJPZkNvbnRyb2xQb2ludHM9YS52YWx1ZTticmVhaztjYXNlIDc0OnQubnVtYmVyT2ZGaXRQb2ludHM9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0Lm5vcm1hbFZlY3Rvcj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgUHtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlRFWFRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5zdGFydFBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0LmVuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSA0MDp0LnRleHRIZWlnaHQ9YS52YWx1ZTticmVhaztjYXNlIDQxOnQueFNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAxOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5oYWxpZ249YS52YWx1ZTticmVhaztjYXNlIDczOnQudmFsaWduPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX12YXIgTj10KDQzKSxPPXQubihOKTtPKCkuc2V0TGV2ZWwoXCJlcnJvclwiKTtjbGFzcyBUe2NvbnN0cnVjdG9yKCl7dmFyIGU7dGhpcy5fZW50aXR5SGFuZGxlcnM9e30sKGU9dGhpcykucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGMpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGkpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHUpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGQpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGIpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHApLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGspLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGgpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHkpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKEUpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKG0pLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKEYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKFApfXBhcnNlKGUpe3JldHVyblwic3RyaW5nXCI9PXR5cGVvZiBlP3RoaXMuX3BhcnNlKGUpOihjb25zb2xlLmVycm9yKFwiQ2Fubm90IHJlYWQgZHhmIHNvdXJjZSBvZiB0eXBlIGBcIit0eXBlb2YgZSksbnVsbCl9cmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGUpe2NvbnN0IGE9bmV3IGU7dGhpcy5fZW50aXR5SGFuZGxlcnNbYS5Gb3JFbnRpdHlOYW1lXT1hfXBhcnNlU3luYyhlKXtyZXR1cm4gdGhpcy5wYXJzZShlKX1wYXJzZVN0cmVhbShlKXtsZXQgYT1cIlwiO2NvbnN0IHQ9dGhpcztyZXR1cm4gbmV3IFByb21pc2UoKChyLG4pPT57ZS5vbihcImRhdGFcIiwoZT0+e2ErPWV9KSksZS5vbihcImVuZFwiLCgoKT0+e3RyeXtyKHQuX3BhcnNlKGEpKX1jYXRjaChlKXtuKGUpfX0pKSxlLm9uKFwiZXJyb3JcIiwoZT0+e24oZSl9KSl9KSl9X3BhcnNlKGEpe2NvbnN0IHQ9e307bGV0IHI9MDtjb25zdCBzPWEuc3BsaXQoL1xcclxcbnxcXHJ8XFxuL2cpLG89bmV3IGUocyk7aWYoIW8uaGFzTmV4dCgpKXRocm93IEVycm9yKFwiRW1wdHkgZmlsZVwiKTtjb25zdCBjPXRoaXM7bGV0IGw7ZnVuY3Rpb24gaSgpe2xldCBlPW51bGwsYT1udWxsO2NvbnN0IHQ9e307Zm9yKGw9by5uZXh0KCk7Oyl7aWYoTChsLDAsXCJFTkRTRUNcIikpe2UmJih0W2VdPWEpO2JyZWFrfTk9PT1sLmNvZGU/KGUmJih0W2VdPWEpLGU9bC52YWx1ZSk6MTA9PT1sLmNvZGU/YT17eDpsLnZhbHVlfToyMD09PWwuY29kZT9hLnk9bC52YWx1ZTozMD09PWwuY29kZT9hLno9bC52YWx1ZTphPWwudmFsdWUsbD1vLm5leHQoKX1yZXR1cm4gbD1vLm5leHQoKSx0fWZ1bmN0aW9uIHUoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlJiYhTChsLDAsXCJFTkRTRUNcIik7KWlmKEwobCwwLFwiQkxPQ0tcIikpe08oKS5kZWJ1ZyhcImJsb2NrIHtcIik7Y29uc3QgYT1kKCk7TygpLmRlYnVnKFwifVwiKSxoKGEpLGEubmFtZT9lW2EubmFtZV09YTpPKCkuZXJyb3IoJ2Jsb2NrIHdpdGggaGFuZGxlIFwiJythLmhhbmRsZSsnXCIgaXMgbWlzc2luZyBhIG5hbWUuJyl9ZWxzZSBTKGwpLGw9by5uZXh0KCk7cmV0dXJuIGV9ZnVuY3Rpb24gZCgpe2NvbnN0IGU9e307Zm9yKGw9by5uZXh0KCk7XCJFT0ZcIiE9PWwudmFsdWU7KXtzd2l0Y2gobC5jb2RlKXtjYXNlIDE6ZS54cmVmUGF0aD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyOmUubmFtZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAzOmUubmFtZTI9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNTplLmhhbmRsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA4OmUubGF5ZXI9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTA6ZS5wb3NpdGlvbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA2NzplLnBhcGVyU3BhY2U9ISghbC52YWx1ZXx8MSE9bC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDcwOjAhPWwudmFsdWUmJihlLnR5cGU9bC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDEwMDpsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOmUub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDppZihcIkVOREJMS1wiPT1sLnZhbHVlKWJyZWFrO2UuZW50aXRpZXM9ayghMCk7YnJlYWs7ZGVmYXVsdDpTKGwpLGw9by5uZXh0KCl9aWYoTChsLDAsXCJFTkRCTEtcIikpe2w9by5uZXh0KCk7YnJlYWt9fXJldHVybiBlfWZ1bmN0aW9uIHYoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlJiYhTChsLDAsXCJFTkRTRUNcIik7KUwobCwwLFwiVEFCTEVcIik/KGw9by5uZXh0KCksZltsLnZhbHVlXT8oTygpLmRlYnVnKGwudmFsdWUrXCIgVGFibGUge1wiKSxlW2ZbbC52YWx1ZV0udGFibGVOYW1lXT1wKGwpLE8oKS5kZWJ1ZyhcIn1cIikpOk8oKS5kZWJ1ZyhcIlVuaGFuZGxlZCBUYWJsZSBcIitsLnZhbHVlKSk6bD1vLm5leHQoKTtyZXR1cm4gbD1vLm5leHQoKSxlfWNvbnN0IGI9XCJFTkRUQUJcIjtmdW5jdGlvbiBwKGUpe2NvbnN0IGE9ZltlLnZhbHVlXSx0PXt9O2xldCByPTA7Zm9yKGw9by5uZXh0KCk7IUwobCwwLGIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDU6dC5oYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOnQub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTAwOlwiQWNEYlN5bWJvbFRhYmxlXCI9PT1sLnZhbHVlfHxTKGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MDpyPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDA6bC52YWx1ZT09PWEuZHhmU3ltYm9sTmFtZT90W2EudGFibGVSZWNvcmRzUHJvcGVydHldPWEucGFyc2VUYWJsZVJlY29yZHMoKTooUyhsKSxsPW8ubmV4dCgpKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX1jb25zdCBuPXRbYS50YWJsZVJlY29yZHNQcm9wZXJ0eV07aWYobil7bGV0IGU9bi5jb25zdHJ1Y3Rvcj09PUFycmF5P24ubGVuZ3RoOlwib2JqZWN0XCI9PXR5cGVvZiBuP09iamVjdC5rZXlzKG4pLmxlbmd0aDp2b2lkIDA7ciE9PWUmJk8oKS53YXJuKFwiUGFyc2VkIFwiK2UrXCIgXCIrYS5keGZTeW1ib2xOYW1lK1wiJ3MgYnV0IGV4cGVjdGVkIFwiK3IpfXJldHVybiBsPW8ubmV4dCgpLHR9Y29uc3QgZj17VlBPUlQ6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5Olwidmlld1BvcnRzXCIsdGFibGVOYW1lOlwidmlld1BvcnRcIixkeGZTeW1ib2xOYW1lOlwiVlBPUlRcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9W107bGV0IGE9e307Zm9yKE8oKS5kZWJ1ZyhcIlZpZXdQb3J0IHtcIiksbD1vLm5leHQoKTshTChsLDAsYik7KXN3aXRjaChsLmNvZGUpe2Nhc2UgMjphLm5hbWU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTA6YS5sb3dlckxlZnRDb3JuZXI9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTE6YS51cHBlclJpZ2h0Q29ybmVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDEyOmEuY2VudGVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDEzOmEuc25hcEJhc2VQb2ludD14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNDphLnNuYXBTcGFjaW5nPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDE1OmEuZ3JpZFNwYWNpbmc9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTY6YS52aWV3RGlyZWN0aW9uRnJvbVRhcmdldD14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNzphLnZpZXdUYXJnZXQ9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDI6YS5sZW5zTGVuZ3RoPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQzOmEuZnJvbnRDbGlwcGluZ1BsYW5lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ0OmEuYmFja0NsaXBwaW5nUGxhbmU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDU6YS52aWV3SGVpZ2h0PWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDUwOmEuc25hcFJvdGF0aW9uQW5nbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNTE6YS52aWV3VHdpc3RBbmdsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3OTphLm9ydGhvZ3JhcGhpY1R5cGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTEwOmEudWNzT3JpZ2luPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMTphLnVjc1hBeGlzPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMjphLnVjc1lBeGlzPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMDphLnVjc09yaWdpbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyODE6YS5yZW5kZXJNb2RlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDI4MTphLmRlZmF1bHRMaWdodGluZ1R5cGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjkyOmEuZGVmYXVsdExpZ2h0aW5nT249bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOmEub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNjM6Y2FzZSA0MjE6Y2FzZSA0MzE6YS5hbWJpZW50Q29sb3I9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpcIlZQT1JUXCI9PT1sLnZhbHVlJiYoTygpLmRlYnVnKFwifVwiKSxlLnB1c2goYSksTygpLmRlYnVnKFwiVmlld1BvcnQge1wiKSxhPXt9LGw9by5uZXh0KCkpO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfXJldHVybiBPKCkuZGVidWcoXCJ9XCIpLGUucHVzaChhKSxlfX0sTFRZUEU6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5OlwibGluZVR5cGVzXCIsdGFibGVOYW1lOlwibGluZVR5cGVcIixkeGZTeW1ib2xOYW1lOlwiTFRZUEVcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9e307bGV0IGEsdD17fSxyPTA7Zm9yKE8oKS5kZWJ1ZyhcIkxUeXBlIHtcIiksbD1vLm5leHQoKTshTChsLDAsXCJFTkRUQUJcIik7KXN3aXRjaChsLmNvZGUpe2Nhc2UgMjp0Lm5hbWU9bC52YWx1ZSxhPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDM6dC5kZXNjcmlwdGlvbj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MzpyPWwudmFsdWUscj4wJiYodC5wYXR0ZXJuPVtdKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDA6dC5wYXR0ZXJuTGVuZ3RoPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ5OnQucGF0dGVybi5wdXNoKGwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAwOk8oKS5kZWJ1ZyhcIn1cIikscj4wJiZyIT09dC5wYXR0ZXJuLmxlbmd0aCYmTygpLndhcm4oXCJsZW5ndGhzIGRvIG5vdCBtYXRjaCBvbiBMVFlQRSBwYXR0ZXJuXCIpLGVbYV09dCx0PXt9LE8oKS5kZWJ1ZyhcIkxUeXBlIHtcIiksbD1vLm5leHQoKTticmVhaztkZWZhdWx0Omw9by5uZXh0KCl9cmV0dXJuIE8oKS5kZWJ1ZyhcIn1cIiksZVthXT10LGV9fSxMQVlFUjp7dGFibGVSZWNvcmRzUHJvcGVydHk6XCJsYXllcnNcIix0YWJsZU5hbWU6XCJsYXllclwiLGR4ZlN5bWJvbE5hbWU6XCJMQVlFUlwiLHBhcnNlVGFibGVSZWNvcmRzOmZ1bmN0aW9uKCl7Y29uc3QgZT17fTtsZXQgYSx0PXt9O2ZvcihPKCkuZGVidWcoXCJMYXllciB7XCIpLGw9by5uZXh0KCk7IUwobCwwLFwiRU5EVEFCXCIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDI6dC5uYW1lPWwudmFsdWUsYT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA2Mjp0LnZpc2libGU9bC52YWx1ZT49MCx0LmNvbG9ySW5kZXg9TWF0aC5hYnMobC52YWx1ZSksdC5jb2xvcj0ocj10LmNvbG9ySW5kZXgsbltyXSksbD1vLm5leHQoKTticmVhaztjYXNlIDcwOnQuZnJvemVuPTAhPSgxJmwudmFsdWUpfHwwIT0oMiZsLnZhbHVlKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpcIkxBWUVSXCI9PT1sLnZhbHVlJiYoTygpLmRlYnVnKFwifVwiKSxlW2FdPXQsTygpLmRlYnVnKFwiTGF5ZXIge1wiKSx0PXt9LGE9dm9pZCAwLGw9by5uZXh0KCkpO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfXZhciByO3JldHVybiBPKCkuZGVidWcoXCJ9XCIpLGVbYV09dCxlfX19O2Z1bmN0aW9uIGsoZSl7Y29uc3QgYT1bXSx0PWU/XCJFTkRCTEtcIjpcIkVORFNFQ1wiO2ZvcihlfHwobD1vLm5leHQoKSk7OylpZigwPT09bC5jb2RlKXtpZihsLnZhbHVlPT09dClicmVhaztjb25zdCBlPWMuX2VudGl0eUhhbmRsZXJzW2wudmFsdWVdO2lmKG51bGw9PWUpe08oKS53YXJuKFwiVW5oYW5kbGVkIGVudGl0eSBcIitsLnZhbHVlKSxsPW8ubmV4dCgpO2NvbnRpbnVlfXtPKCkuZGVidWcobC52YWx1ZStcIiB7XCIpO2NvbnN0IHQ9ZS5wYXJzZUVudGl0eShvLGwpO2w9by5sYXN0UmVhZEdyb3VwLE8oKS5kZWJ1ZyhcIn1cIiksaCh0KSxhLnB1c2godCl9fWVsc2UgbD1vLm5leHQoKTtyZXR1cm5cIkVORFNFQ1wiPT10JiYobD1vLm5leHQoKSksYX1mdW5jdGlvbiB4KGUpe2NvbnN0IGE9e307bGV0IHQ9ZS5jb2RlO2lmKGEueD1lLnZhbHVlLHQrPTEwLChlPW8ubmV4dCgpKS5jb2RlIT10KXRocm93IG5ldyBFcnJvcihcIkV4cGVjdGVkIGNvZGUgZm9yIHBvaW50IHZhbHVlIHRvIGJlIFwiK3QrXCIgYnV0IGdvdCBcIitlLmNvZGUrXCIuXCIpO3JldHVybiBhLnk9ZS52YWx1ZSx0Kz0xMCwoZT1vLm5leHQoKSkuY29kZSE9dD8oby5yZXdpbmQoKSxhKTooYS56PWUudmFsdWUsYSl9ZnVuY3Rpb24gaChlKXtpZighZSl0aHJvdyBuZXcgVHlwZUVycm9yKFwiZW50aXR5IGNhbm5vdCBiZSB1bmRlZmluZWQgb3IgbnVsbFwiKTtlLmhhbmRsZXx8KGUuaGFuZGxlPXIrKyl9cmV0dXJuIGZ1bmN0aW9uKCl7Zm9yKGw9by5uZXh0KCk7IW8uaXNFT0YoKTspaWYoMD09PWwuY29kZSYmXCJTRUNUSU9OXCI9PT1sLnZhbHVlKXtpZihsPW8ubmV4dCgpLDIhPT1sLmNvZGUpe2NvbnNvbGUuZXJyb3IoXCJVbmV4cGVjdGVkIGNvZGUgJXMgYWZ0ZXIgMDpTRUNUSU9OXCIsRChsKSksbD1vLm5leHQoKTtjb250aW51ZX1cIkhFQURFUlwiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBIRUFERVJcIiksdC5oZWFkZXI9aSgpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiQkxPQ0tTXCI9PT1sLnZhbHVlPyhPKCkuZGVidWcoXCI+IEJMT0NLU1wiKSx0LmJsb2Nrcz11KCksTygpLmRlYnVnKFwiPFwiKSk6XCJFTlRJVElFU1wiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBFTlRJVElFU1wiKSx0LmVudGl0aWVzPWsoITEpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiVEFCTEVTXCI9PT1sLnZhbHVlPyhPKCkuZGVidWcoXCI+IFRBQkxFU1wiKSx0LnRhYmxlcz12KCksTygpLmRlYnVnKFwiPFwiKSk6XCJFT0ZcIj09PWwudmFsdWU/TygpLmRlYnVnKFwiRU9GXCIpOk8oKS53YXJuKFwiU2tpcHBpbmcgc2VjdGlvbiAnJXMnXCIsbC52YWx1ZSl9ZWxzZSBsPW8ubmV4dCgpfSgpLHR9fWZ1bmN0aW9uIEwoZSxhLHQpe3JldHVybiBlLmNvZGU9PT1hJiZlLnZhbHVlPT09dH1mdW5jdGlvbiBTKGUpe08oKS5kZWJ1ZyhcInVuaGFuZGxlZCBncm91cCBcIitEKGUpKX1mdW5jdGlvbiBEKGUpe3JldHVybiBlLmNvZGUrXCI6XCIrZS52YWx1ZX19KSgpLHIuRHhmUGFyc2VyfSkoKX0pKTsiLCAiaW1wb3J0IHsgYXBwLCBCcm93c2VyV2luZG93LCBkaWFsb2csIGlwY01haW4gfSBmcm9tIFwiZWxlY3Ryb25cIjtcbmltcG9ydCBwYXRoIGZyb20gXCJub2RlOnBhdGhcIjtcbmltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiO1xuaW1wb3J0IHsgYW5hbHl6ZURyYXdpbmcsIGxpc3RNb2RlbHMgfSBmcm9tIFwiLi96ZW5cIjtcbmltcG9ydCB7IGluaXRVcGRhdGVyIH0gZnJvbSBcIi4vdXBkYXRlclwiO1xuaW1wb3J0IHsgYW5hbHl6ZUR4ZiB9IGZyb20gXCIuLi9zcmMvY29yZS9keGZcIjtcbmltcG9ydCB7XG4gIGNyZWF0ZVNjaGVtYSxcbiAgZ2V0U2V0dGluZ3MsXG4gIHNhdmVTZXR0aW5ncyxcbiAgbGlzdEhpc3RvcnksXG4gIHNhdmVDYWxjdWxhdGlvbixcbiAgdXBkYXRlQ2FsY3VsYXRpb24sXG4gIGRlbGV0ZUNhbGN1bGF0aW9uLFxuICB0eXBlIERiLFxufSBmcm9tIFwiLi4vc3JjL2NvcmUvc3RvcmVcIjtcblxuY29uc3QgaXNEZXYgPSAhIXByb2Nlc3MuZW52LlZJVEVfREVWO1xuXG5sZXQgZGI6IERiIHwgbnVsbCA9IG51bGw7XG5sZXQgd2luOiBCcm93c2VyV2luZG93IHwgbnVsbCA9IG51bGw7XG5cbmZ1bmN0aW9uIG9wZW5EYigpOiBEYiB7XG4gIGlmIChkYikgcmV0dXJuIGRiO1xuICBkYiA9IHBhdGguam9pbihhcHAuZ2V0UGF0aChcInVzZXJEYXRhXCIpLCBcInJhc2NoZXQuanNvblwiKTtcbiAgY3JlYXRlU2NoZW1hKGRiKTtcbiAgcmV0dXJuIGRiO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJJcGMoKTogdm9pZCB7XG4gIGlwY01haW4uaGFuZGxlKFwic2V0dGluZ3M6Z2V0XCIsICgpID0+IGdldFNldHRpbmdzKG9wZW5EYigpLCB7IG1hc2tLZXk6IHRydWUgfSkpO1xuICBpcGNNYWluLmhhbmRsZShcInNldHRpbmdzOnNldFwiLCAoX2UsIHMpID0+IHtcbiAgICBzYXZlU2V0dGluZ3Mob3BlbkRiKCksIHMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5Omxpc3RcIiwgKCkgPT4gbGlzdEhpc3Rvcnkob3BlbkRiKCkpKTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OnNhdmVcIiwgKF9lLCBjKSA9PiB7XG4gICAgc2F2ZUNhbGN1bGF0aW9uKG9wZW5EYigpLCBjKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiaGlzdG9yeTp1cGRhdGVcIiwgKF9lLCBjKSA9PiB7XG4gICAgdXBkYXRlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OmRlbGV0ZVwiLCAoX2UsIGlkKSA9PiB7XG4gICAgZGVsZXRlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGlkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiYWk6bW9kZWxzXCIsIGFzeW5jICgpID0+IHtcbiAgICBjb25zdCBrZXkgPSBnZXRTZXR0aW5ncyhvcGVuRGIoKSkuYXBpS2V5O1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4geyBtb2RlbHM6IGF3YWl0IGxpc3RNb2RlbHMoa2V5KSwgZXJyb3I6IG51bGwgfTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHJldHVybiB7IG1vZGVsczogW10sIGVycm9yOiAoZXJyIGFzIEVycm9yKS5tZXNzYWdlIH07XG4gICAgfVxuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJhaTphbmFseXplXCIsIGFzeW5jIChfZSwgcGF5bG9hZDogeyBpbWFnZXM6IHN0cmluZ1tdIH0pID0+IHtcbiAgICBjb25zdCBzID0gZ2V0U2V0dGluZ3Mob3BlbkRiKCkpO1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgYW5hbHl6ZURyYXdpbmcoe1xuICAgICAgICBrZXk6IHMuYXBpS2V5LFxuICAgICAgICBtb2RlbDogcy5tb2RlbCxcbiAgICAgICAgaW1hZ2VzOiBwYXlsb2FkLmltYWdlcyxcbiAgICAgIH0pO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKChlcnIgYXMgRXJyb3IpLm1lc3NhZ2UpO1xuICAgIH1cbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiZHhmOm1ldHJpY3NcIiwgKF9lLCB0ZXh0OiBzdHJpbmcpID0+IHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGFuYWx5emVEeGYodGV4dCk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoKGVyciBhcyBFcnJvcikubWVzc2FnZSk7XG4gICAgfVxuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJleHBvcnQ6cGRmXCIsIGFzeW5jIChfZSwgcGF5bG9hZDogeyBodG1sOiBzdHJpbmc7IHN1Z2dlc3RlZE5hbWU6IHN0cmluZyB9KSA9PiB7XG4gICAgaWYgKCF3aW4pIHRocm93IG5ldyBFcnJvcihcIlx1MDQxRVx1MDQzQVx1MDQzRFx1MDQzRSBcdTA0M0RcdTA0MzUgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDQyXHUwNDNFXCIpO1xuICAgIGNvbnN0IHNhZmUgPSBwYXlsb2FkLnN1Z2dlc3RlZE5hbWUucmVwbGFjZSgvW1xcXFwvOio/XCI8PnxdL2csIFwiIFwiKS50cmltKCkgfHwgXCJcdTA0MjBcdTA0MzBcdTA0NDFcdTA0NDdcdTA0NTFcdTA0NDIucGRmXCI7XG4gICAgY29uc3QgeyBjYW5jZWxlZCwgZmlsZVBhdGggfSA9IGF3YWl0IGRpYWxvZy5zaG93U2F2ZURpYWxvZyh3aW4sIHtcbiAgICAgIGRlZmF1bHRQYXRoOiBwYXRoLmpvaW4oYXBwLmdldFBhdGgoXCJkb2N1bWVudHNcIiksIGAke3NhZmV9LnBkZmApLFxuICAgICAgZmlsdGVyczogW3sgbmFtZTogXCJQREZcIiwgZXh0ZW5zaW9uczogW1wicGRmXCJdIH1dLFxuICAgIH0pO1xuICAgIGlmIChjYW5jZWxlZCB8fCAhZmlsZVBhdGgpIHJldHVybiB7IHBhdGg6IG51bGwgfTtcbiAgICBjb25zdCBwZGZXaW4gPSBuZXcgQnJvd3NlcldpbmRvdyh7XG4gICAgICBzaG93OiBmYWxzZSxcbiAgICAgIHdlYlByZWZlcmVuY2VzOiB7IG9mZnNjcmVlbjogdHJ1ZSB9LFxuICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBwZGZXaW4ubG9hZFVSTChcbiAgICAgICAgYGRhdGE6dGV4dC9odG1sO2NoYXJzZXQ9dXRmLTgsJHtlbmNvZGVVUklDb21wb25lbnQocGF5bG9hZC5odG1sKX1gLFxuICAgICAgKTtcbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IHBkZldpbi53ZWJDb250ZW50cy5wcmludFRvUERGKHsgcHJpbnRCYWNrZ3JvdW5kOiB0cnVlLCBwYWdlU2l6ZTogXCJBNFwiIH0pO1xuICAgICAgZnMud3JpdGVGaWxlU3luYyhmaWxlUGF0aCwgQnVmZmVyLmZyb20ocmVzKSk7XG4gICAgICByZXR1cm4geyBwYXRoOiBmaWxlUGF0aCB9O1xuICAgIH0gZmluYWxseSB7XG4gICAgICBwZGZXaW4uZGVzdHJveSgpO1xuICAgIH1cbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVdpbmRvdygpIHtcbiAgd2luID0gbmV3IEJyb3dzZXJXaW5kb3coe1xuICAgIHdpZHRoOiAxMjgwLFxuICAgIGhlaWdodDogODAwLFxuICAgIG1pbldpZHRoOiAxMDAwLFxuICAgIG1pbkhlaWdodDogNjQwLFxuICAgIGJhY2tncm91bmRDb2xvcjogXCIjMTcyMzFFXCIsXG4gICAgYXV0b0hpZGVNZW51QmFyOiB0cnVlLFxuICAgIHdlYlByZWZlcmVuY2VzOiB7XG4gICAgICBwcmVsb2FkOiBwYXRoLmpvaW4oX19kaXJuYW1lLCBcInByZWxvYWQuY2pzXCIpLFxuICAgICAgY29udGV4dElzb2xhdGlvbjogdHJ1ZSxcbiAgICAgIG5vZGVJbnRlZ3JhdGlvbjogZmFsc2UsXG4gICAgfSxcbiAgfSk7XG5cbiAgaWYgKGlzRGV2KSB7XG4gICAgd2luLmxvYWRVUkwoXCJodHRwOi8vbG9jYWxob3N0OjUxNzNcIik7XG4gICAgd2luLndlYkNvbnRlbnRzLm9wZW5EZXZUb29scyh7IG1vZGU6IFwiZGV0YWNoXCIgfSk7XG4gIH0gZWxzZSB7XG4gICAgd2luLmxvYWRGaWxlKHBhdGguam9pbihfX2Rpcm5hbWUsIFwiLi5cIiwgXCJkaXN0XCIsIFwiaW5kZXguaHRtbFwiKSk7XG4gIH1cbn1cblxuYXBwLndoZW5SZWFkeSgpLnRoZW4oKCkgPT4ge1xuICByZWdpc3RlcklwYygpO1xuICBpbml0VXBkYXRlcigpO1xuICBjcmVhdGVXaW5kb3coKTtcbiAgYXBwLm9uKFwiYWN0aXZhdGVcIiwgKCkgPT4ge1xuICAgIGlmIChCcm93c2VyV2luZG93LmdldEFsbFdpbmRvd3MoKS5sZW5ndGggPT09IDApIGNyZWF0ZVdpbmRvdygpO1xuICB9KTtcbn0pO1xuXG5hcHAub24oXCJ3aW5kb3ctYWxsLWNsb3NlZFwiLCAoKSA9PiB7XG4gIGlmIChwcm9jZXNzLnBsYXRmb3JtICE9PSBcImRhcndpblwiKSBhcHAucXVpdCgpO1xufSk7XG4iLCAiaW1wb3J0IHR5cGUgeyBEcmF3aW5nRGF0YSB9IGZyb20gXCIuLi9zcmMvY29yZS90eXBlc1wiO1xuXG5jb25zdCBCQVNFX1VSTCA9IFwiaHR0cHM6Ly9vcGVuY29kZS5haS96ZW4vZ28vdjFcIjtcbmNvbnN0IFNFU1NJT05fSUQgPSBcInJhc2NoZXQtYXBwXCI7XG5cbmZ1bmN0aW9uIGhlYWRlcnMoa2V5OiBzdHJpbmcpOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+IHtcbiAgcmV0dXJuIHtcbiAgICBBdXRob3JpemF0aW9uOiBgQmVhcmVyICR7a2V5fWAsXG4gICAgXCJ4LW9wZW5jb2RlLXNlc3Npb25cIjogU0VTU0lPTl9JRCxcbiAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gY2FsbDxUPih1cmw6IHN0cmluZywgaW5pdDogUmVxdWVzdEluaXQsIHJldHJpZXMgPSAxKTogUHJvbWlzZTxUPiB7XG4gIGxldCByZXM6IFJlc3BvbnNlO1xuICBmb3IgKGxldCBhdHRlbXB0ID0gMDsgOyBhdHRlbXB0KyspIHtcbiAgICB0cnkge1xuICAgICAgcmVzID0gYXdhaXQgZmV0Y2godXJsLCBpbml0KTtcbiAgICAgIGJyZWFrO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgY29uc3QgZSA9IGVyciBhcyBFcnJvcjtcbiAgICAgIGlmIChlLm5hbWUgPT09IFwiVGltZW91dEVycm9yXCIgfHwgZS5uYW1lID09PSBcIkFib3J0RXJyb3JcIikge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MURcdTA0MzUgXHUwNDM0XHUwNDNFXHUwNDM2XHUwNDM0XHUwNDMwXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDRDIFx1MDQzRVx1MDQ0Mlx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQzMCBcdTA0MThcdTA0MTggKFx1MDQ0Mlx1MDQzMFx1MDQzOVx1MDQzQ1x1MDQzMFx1MDQ0M1x1MDQ0MiAyIFx1MDQzQ1x1MDQzOFx1MDQzRCkuIFx1MDQxRlx1MDQzRVx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMVx1MDQ0M1x1MDQzOVx1MDQ0Mlx1MDQzNSBcdTA0MzVcdTA0NDlcdTA0NTEgXHUwNDQwXHUwNDMwXHUwNDM3LlwiKTtcbiAgICAgIH1cbiAgICAgIGlmIChhdHRlbXB0IDwgcmV0cmllcykgY29udGludWU7IC8vIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0NDFcdTA0MzVcdTA0NDJcdTA0MzVcdTA0MzJcdTA0M0VcdTA0MzkgXHUwNDQxXHUwNDMxXHUwNDNFXHUwNDM5IFx1MjAxNCBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0NDJcdTA0M0VcdTA0NDBcdTA0NEZcdTA0MzVcdTA0M0NcbiAgICAgIHRocm93IG5ldyBFcnJvcihcIlx1MDQxRFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0M0VcdTA0MzRcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYgXHUwNDNBIFx1MDQ0MVx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MyBcdTA0MThcdTA0MTguIFx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0Q1x1MDQ0Mlx1MDQzNSBcdTA0MzhcdTA0M0RcdTA0NDJcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzVcdTA0NDIuXCIpO1xuICAgIH1cbiAgfVxuICBpZiAoIXJlcy5vaykge1xuICAgIGxldCBkZXRhaWwgPSBcIlwiO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBib2R5ID0gYXdhaXQgcmVzLnRleHQoKTtcbiAgICAgIGRldGFpbCA9IGJvZHkuc2xpY2UoMCwgMTIwKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8qIFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQzRSBcdTA0M0RcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDNcdTA0M0ZcdTA0M0RcdTA0M0UgKi9cbiAgICB9XG4gICAgY29uc3QgaGludCA9XG4gICAgICByZXMuc3RhdHVzID09PSA0MDEgfHwgcmVzLnN0YXR1cyA9PT0gNDAzXG4gICAgICAgID8gXCJcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NENcdTA0NDJcdTA0MzUsIFx1MDQ0N1x1MDQ0Mlx1MDQzRSBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDcgXHUwNDMyXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDM1XHUwNDNEIFx1MDQ0Nlx1MDQzNVx1MDQzQlx1MDQzOFx1MDQzQVx1MDQzRVx1MDQzQyAoXHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM4XHUwNDNEXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0MSBvY19za18pLlwiXG4gICAgICAgIDogXCJcdTA0MUZcdTA0M0VcdTA0MzJcdTA0NDJcdTA0M0VcdTA0NDBcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNGXHUwNDRCXHUwNDQyXHUwNDNBXHUwNDQzIFx1MDQzRlx1MDQzRVx1MDQzN1x1MDQzNlx1MDQzNS5cIjtcbiAgICB0aHJvdyBuZXcgRXJyb3IoYFx1MDQxRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMCBcdTA0NDFcdTA0MzVcdTA0NDBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0MzAgXHUwNDE4XHUwNDE4IChIVFRQICR7cmVzLnN0YXR1c30pLiAke2hpbnR9ICR7ZGV0YWlsfWAudHJpbSgpKTtcbiAgfVxuICByZXR1cm4gKGF3YWl0IHJlcy5qc29uKCkpIGFzIFQ7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsaXN0TW9kZWxzKGtleTogc3RyaW5nKTogUHJvbWlzZTx7IGlkOiBzdHJpbmc7IG5hbWU6IHN0cmluZyB9W10+IHtcbiAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGw8eyBkYXRhOiB7IGlkOiBzdHJpbmc7IG5hbWU/OiBzdHJpbmcgfVtdIH0+KGAke0JBU0VfVVJMfS9tb2RlbHNgLCB7XG4gICAgaGVhZGVyczogaGVhZGVycyhrZXkpLFxuICB9KTtcbiAgcmV0dXJuIChkYXRhLmRhdGEgPz8gW10pLm1hcCgobSkgPT4gKHsgaWQ6IG0uaWQsIG5hbWU6IG0ubmFtZSA/PyBtLmlkIH0pKTtcbn1cblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzMFx1MDQ0RiBcdTA0MzJcdTA0MzBcdTA0M0JcdTA0MzhcdTA0MzRcdTA0MzBcdTA0NDZcdTA0MzhcdTA0NEYgXHUwNDNFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDMwIFx1MDQxOFx1MDQxOCBcdTIxOTIgRHJhd2luZ0RhdGEgfCBudWxsICovXG5leHBvcnQgZnVuY3Rpb24gcGFyc2VEcmF3aW5nRGF0YShyYXc6IHN0cmluZyk6IERyYXdpbmdEYXRhIHwgbnVsbCB7XG4gIGNvbnN0IG1hdGNoID0gcmF3Lm1hdGNoKC9cXHtbXFxzXFxTXSpcXH0vKTtcbiAgaWYgKCFtYXRjaCkgcmV0dXJuIG51bGw7XG4gIGxldCBvYmo6IHVua25vd247XG4gIHRyeSB7XG4gICAgb2JqID0gSlNPTi5wYXJzZShtYXRjaFswXSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBudWxsO1xuICB9XG4gIGlmICh0eXBlb2Ygb2JqICE9PSBcIm9iamVjdFwiIHx8IG9iaiA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG4gIGNvbnN0IG8gPSBvYmogYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG4gIGNvbnN0IGJlbmRzID0gdHlwZW9mIG8uYmVuZHMgPT09IFwibnVtYmVyXCIgJiYgby5iZW5kcyA+PSAwID8gTWF0aC5yb3VuZChvLmJlbmRzKSA6IG51bGw7XG4gIGlmIChiZW5kcyA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XG4gIGNvbnN0IHdlbGRzOiB7IGxlbmd0aE06IG51bWJlcjsgbGVnTW06IG51bWJlciB9W10gPSBbXTtcbiAgaWYgKEFycmF5LmlzQXJyYXkoby53ZWxkcykpIHtcbiAgICBmb3IgKGNvbnN0IHcgb2Ygby53ZWxkcyBhcyB1bmtub3duW10pIHtcbiAgICAgIGNvbnN0IHJlYyA9IHcgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCBudWxsO1xuICAgICAgaWYgKFxuICAgICAgICB0eXBlb2YgcmVjID09PSBcIm9iamVjdFwiICYmXG4gICAgICAgIHJlYyAhPT0gbnVsbCAmJlxuICAgICAgICB0eXBlb2YgcmVjLmxlbmd0aE0gPT09IFwibnVtYmVyXCIgJiZcbiAgICAgICAgcmVjLmxlbmd0aE0gPiAwICYmXG4gICAgICAgIHR5cGVvZiByZWMubGVnTW0gPT09IFwibnVtYmVyXCIgJiZcbiAgICAgICAgcmVjLmxlZ01tID4gMFxuICAgICAgKSB7XG4gICAgICAgIHdlbGRzLnB1c2goeyBsZW5ndGhNOiByZWMubGVuZ3RoTSBhcyBudW1iZXIsIGxlZ01tOiByZWMubGVnTW0gYXMgbnVtYmVyIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4geyBiZW5kcywgd2VsZHMgfTtcbn1cblxuY29uc3QgUFJPTVBUID0gYFx1MDQyMlx1MDQ0QiBcdTIwMTQgXHUwNDNFXHUwNDNGXHUwNDRCXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0Mlx1MDQzNVx1MDQ0NVx1MDQzRFx1MDQzRVx1MDQzQlx1MDQzRVx1MDQzMy1cdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDdcdTA0NTFcdTA0NDJcdTA0NDdcdTA0MzhcdTA0M0EuIFx1MDQxRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNCBcdTA0NDJcdTA0M0VcdTA0MzFcdTA0M0VcdTA0MzkgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDUxXHUwNDM2IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCBcdTA0MzhcdTA0MzcgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAoXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDNDXHUwNDNFXHUwNDM2XHUwNDNEXHUwNDNFLCBcdTA0NDFcdTA0MzFcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDdcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDUxXHUwNDM2IFx1MDQ0MSBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzJcdTA0NTFcdTA0NDBcdTA0NDJcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDM4IFx1MDQ0MVx1MDQzNVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNVx1MDQzQykuIFx1MDQxRFx1MDQzMFx1MDQzOVx1MDQzNFx1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDNEXHUwNDUxXHUwNDNDOlxuXG4xLiBcdTA0MUJcdTA0MThcdTA0MURcdTA0MThcdTA0MTggXHUwNDEzXHUwNDE4XHUwNDExXHUwNDEwIFx1MjAxNCBcdTA0NDFcdTA0M0FcdTA0M0VcdTA0M0JcdTA0NENcdTA0M0FcdTA0M0UgXHUwNDQwXHUwNDMwXHUwNDM3IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyBcdTA0NDFcdTA0M0VcdTA0MzNcdTA0M0RcdTA0NDNcdTA0NDJcdTA0MzA6XG4gICBcdTIwMjIgXHUwNDFEXHUwNDMwIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQ0MFx1MDQ0Mlx1MDQzQVx1MDQzNSAoXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzQVx1MDQzMCkgXHUwNDNCXHUwNDM4XHUwNDNEXHUwNDM4XHUwNDM4IFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMCBcdTIwMTQgXHUwNDNGXHUwNDQwXHUwNDRGXHUwNDNDXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzNVx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzggXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM3IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QywgXHUwNDQ3XHUwNDMwXHUwNDQxXHUwNDQyXHUwNDNFIFx1MDQ0MVx1MDQzRSBcdTA0NDhcdTA0NDJcdTA0NDBcdTA0MzhcdTA0NDVcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzkgXHUwNDNFXHUwNDQxXHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM5LlxuICAgXHUyMDIyIFx1MDQxMiBcdTA0NDFcdTA0MzVcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzgvXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQwXHUwNDM1XHUwNDM3XHUwNDM1IFx1MDQzOFx1MDQzN1x1MDQzRVx1MDQzM1x1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQzRVx1MDQzOSBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDRCXHUwNDM5IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0MiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0MzAgXHUwNDQxIFx1MDQ0MFx1MDQzMFx1MDQzNFx1MDQzOFx1MDQ0M1x1MDQ0MVx1MDQzRVx1MDQzQyAoUjUsNSwgUjIgXHUwNDM4IFx1MDQ0Mi5cdTA0M0YuKSBcdTIwMTQgXHUwNDREXHUwNDQyXHUwNDNFIFx1MDQxRVx1MDQxNFx1MDQxOFx1MDQxRCBcdTA0MzNcdTA0MzhcdTA0MzEuXG4gICBcdTIwMjIgXHUwNDE4XHUwNDM3XHUwNDNFXHUwNDMzXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRCXHUwNDM5IFx1MDQxRi0gXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQyOC1cdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQ0XHUwNDM4XHUwNDNCXHUwNDRDID0gMiBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0MzAuIFx1MDQyM1x1MDQzM1x1MDQzRVx1MDQzQlx1MDQzRVx1MDQzQSBcdTA0MTMtXHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDRCXHUwNDM5ID0gMSBcdTA0MzNcdTA0MzhcdTA0MzEuXG4gICBcdTA0MjFcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzkgXHUwNDMwXHUwNDNBXHUwNDNBXHUwNDQzXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDNEXHUwNDNFIFx1MDQzRlx1MDQzRSBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0M0MgXHUwNDMyXHUwNDM4XHUwNDM0XHUwNDMwXHUwNDNDIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQzNVx1MDQzNlx1MDQzMC5cblxuMi4gXHUwNDIxXHUwNDEyXHUwNDEwXHUwNDIwXHUwNDFEXHUwNDJCXHUwNDE1IFx1MDQyOFx1MDQxMlx1MDQyQiBcdTIwMTQgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDhcdTA0MzJcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMwIFx1MDQzMiBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzBcdTA0NDUgXHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MiBcdTA0MzIgXHUwNDNDXHUwNDNDOlxuICAgXHUyMDIyIFx1MDQxRVx1MDQzMVx1MDQzRVx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0RcdTA0MzAgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDM1XHUwNDM2XHUwNDM1OiBcdTA0MjIxL1x1MDQyMjMvXHUwNDIzNCBcdTA0NDEgXHUwNDMyXHUwNDRCXHUwNDNEXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDM5LCBcdTAwQUJcdTIxMTYxXHUwMEJCLCBcdTAwQUJcdTA0MjFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQ4XHUwNDMyXHUwNDRCIFx1MDQzRlx1MDQzRSBcdTA0MTNcdTA0MUVcdTA0MjFcdTA0MjIgMTQ3NzEtNzZcdTAwQkIuXG4gICBcdTIwMjIgXHUwNDFBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MjAxNCBcdTA0NDZcdTA0MzhcdTA0NDRcdTA0NDBcdTA0MzAgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1IFx1MDBBQlx1MDQxQVx1MDBCQiAoXHUwNDFBMywgXHUwNDFBNCwgXHUwNDFBNSkgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQyBcdTAwQUJcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgNFx1MDBCQi4gXHUwNDE1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MiBcdTA0M0RcdTA0MzhcdTA0MzNcdTA0MzRcdTA0MzUgXHUwNDNEXHUwNDM1IFx1MDQ0M1x1MDQzQVx1MDQzMFx1MDQzN1x1MDQzMFx1MDQzRCBcdTIwMTQgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM4IDQuXG4gICBcdTIwMjIgXHUwNDE0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDQzIFx1MDQ0OFx1MDQzMlx1MDQzMCBcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzggXHUwNDM4XHUwNDM3IFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzQ1x1MDQzNVx1MDQ0MFx1MDQzRVx1MDQzMiBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDNGXHUwNDNFIFx1MDQzNFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzNSBcdTA0M0FcdTA0NDBcdTA0M0VcdTA0M0NcdTA0M0FcdTA0MzguXG5cblx1MDQxRVx1MDQ0Mlx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQ0QyBcdTA0MjFcdTA0MjJcdTA0MjBcdTA0MUVcdTA0MTNcdTA0MUUgXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDM4XHUwNDNDIEpTT04tXHUwNDNFXHUwNDMxXHUwNDRBXHUwNDM1XHUwNDNBXHUwNDQyXHUwNDNFXHUwNDNDIFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0M0ZcdTA0M0VcdTA0NEZcdTA0NDFcdTA0M0RcdTA0MzVcdTA0M0RcdTA0MzhcdTA0Mzk6XG57XCJiZW5kc1wiOiA8XHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDNFPiwgXCJ3ZWxkc1wiOiBbe1wibGVuZ3RoTVwiOiA8XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDQwXHUwNDRCPiwgXCJsZWdNbVwiOiA8XHUwNDNDXHUwNDNDPn1dfVxuXHUwNDE0XHUwNDQwXHUwNDNFXHUwNDMxXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTIwMTQgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM3IFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQ0My4gXHUwNDE1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQ0OFx1MDQzMlx1MDQzRVx1MDQzMiBcdTA0M0RcdTA0MzVcdTA0NDIgXHUyMDE0IFx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzOSBcdTA0NDFcdTA0M0ZcdTA0MzhcdTA0NDFcdTA0M0VcdTA0M0E7IFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0VcdTA0MzIgXHUyMDE0IGJlbmRzOiAwLmA7XG5cbmZ1bmN0aW9uIGNoYXRCb2R5KG1vZGVsOiBzdHJpbmcsIGltYWdlczogc3RyaW5nW10sIHJldHJ5Tm90ZTogc3RyaW5nKSB7XG4gIHJldHVybiB7XG4gICAgbW9kZWwsXG4gICAgdGVtcGVyYXR1cmU6IDAsXG4gICAgbWVzc2FnZXM6IFtcbiAgICAgIHtcbiAgICAgICAgcm9sZTogXCJ1c2VyXCIsXG4gICAgICAgIGNvbnRlbnQ6IFtcbiAgICAgICAgICB7IHR5cGU6IFwidGV4dFwiLCB0ZXh0OiBQUk9NUFQgKyByZXRyeU5vdGUgfSxcbiAgICAgICAgICAuLi5pbWFnZXMubWFwKCh1cmwpID0+ICh7IHR5cGU6IFwiaW1hZ2VfdXJsXCIsIGltYWdlX3VybDogeyB1cmwgfSB9KSksXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgIF0sXG4gIH07XG59XG5cbmludGVyZmFjZSBBbmFseXplQXJncyB7XG4gIGtleTogc3RyaW5nO1xuICBtb2RlbDogc3RyaW5nO1xuICAvKiogZGF0YTpVUkwgXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM5IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0NiBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzAgKFBORy9KUEVHKSwgXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM1IFx1MDQzMiBcdTA0NDBcdTA0MzVcdTA0M0RcdTA0MzRcdTA0MzVcdTA0NDBcdTA0MzVcdTA0NDBcdTA0MzUgXHUwNDM4XHUwNDM3IFBERiAqL1xuICBpbWFnZXM6IHN0cmluZ1tdO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gYW5hbHl6ZURyYXdpbmcoYXJnczogQW5hbHl6ZUFyZ3MpOiBQcm9taXNlPERyYXdpbmdEYXRhPiB7XG4gIGNvbnN0IHsga2V5LCBtb2RlbCwgaW1hZ2VzIH0gPSBhcmdzO1xuICBjb25zdCBhc2sgPSAocmV0cnlOb3RlID0gXCJcIikgPT5cbiAgICBjYWxsPHsgY2hvaWNlczogeyBtZXNzYWdlOiB7IGNvbnRlbnQ6IHN0cmluZyB9IH1bXSB9PihgJHtCQVNFX1VSTH0vY2hhdC9jb21wbGV0aW9uc2AsIHtcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICBoZWFkZXJzOiBoZWFkZXJzKGtleSksXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShjaGF0Qm9keShtb2RlbCwgaW1hZ2VzLCByZXRyeU5vdGUpKSxcbiAgICAgIHNpZ25hbDogQWJvcnRTaWduYWwudGltZW91dCgxMjBfMDAwKSxcbiAgICB9KTtcblxuICBjb25zdCByZWFkID0gKGRhdGE6IHsgY2hvaWNlczogeyBtZXNzYWdlOiB7IGNvbnRlbnQ6IHN0cmluZyB9IH1bXSB9KSA9PiB7XG4gICAgY29uc3QgcmF3ID0gZGF0YS5jaG9pY2VzPy5bMF0/Lm1lc3NhZ2U/LmNvbnRlbnQgPz8gXCJcIjtcbiAgICByZXR1cm4gcGFyc2VEcmF3aW5nRGF0YShyYXcpO1xuICB9O1xuXG4gIGxldCBwYXJzZWQgPSByZWFkKGF3YWl0IGFzaygpKTtcbiAgLy8gXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDQxXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxIFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0MgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDQzXHUwNDNCXHUwNDRDXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDM1OiBcdTA0M0NcdTA0M0VcdTA0MzRcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDNDXHUwNDNFXHUwNDMzXHUwNDNCXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0NEIvXHUwNDQ4XHUwNDMyXHUwNDRCXG4gIGlmIChwYXJzZWQgJiYgcGFyc2VkLmJlbmRzID09PSAwICYmIHBhcnNlZC53ZWxkcy5sZW5ndGggPT09IDApIHtcbiAgICBwYXJzZWQgPSByZWFkKGF3YWl0IGFzayhcIlxcblxcblx1MDQxMlx1MDQxRFx1MDQxOFx1MDQxQ1x1MDQxMFx1MDQxRFx1MDQxOFx1MDQxNTogXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRDIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQ1MVx1MDQzNiBcdTA0MzVcdTA0NDlcdTA0NTEgXHUwNDQwXHUwNDMwXHUwNDM3LiBcdTA0MUZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDIFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0MzVcdTA0MzRcdTA0MzhcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwIFx1MDQzOCBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDQ4XHUwNDMyXHUwNDNFXHUwNDMyIFx1MjAxNCBcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0FcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMuIFx1MDQxOFx1MDQ0OVx1MDQzOCBcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzggXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwIFx1MDQzRFx1MDQzMCBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzJcdTA0NTFcdTA0NDBcdTA0NDJcdTA0M0FcdTA0MzUgXHUwNDM4IFx1MDQzMiBcdTA0NDFcdTA0MzVcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzguXCIpKTtcbiAgfVxuICBpZiAoIXBhcnNlZCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIlx1MDQxOFx1MDQxOCBcdTA0M0RcdTA0MzUgXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDMzIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQ0QyBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYuIFx1MDQxMlx1MDQzMlx1MDQzNVx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0NEIgXHUwNDM4IFx1MDQ0OFx1MDQzMlx1MDQ0QiBcdTA0MzJcdTA0NDBcdTA0NDNcdTA0NDdcdTA0M0RcdTA0NDNcdTA0NEUuXCIpO1xuICB9XG4gIHJldHVybiBwYXJzZWQ7XG59XG4iLCAiaW1wb3J0IHsgYXBwLCBCcm93c2VyV2luZG93LCBpcGNNYWluLCBzaGVsbCB9IGZyb20gXCJlbGVjdHJvblwiO1xuaW1wb3J0IHsgYXV0b1VwZGF0ZXIgfSBmcm9tIFwiZWxlY3Ryb24tdXBkYXRlclwiO1xuaW1wb3J0IHsgaXNOZXdlclZlcnNpb24sIHR5cGUgVXBkYXRlU3RhdGUgfSBmcm9tIFwiLi4vc3JjL2NvcmUvdXBkYXRlXCI7XG5cbmNvbnN0IFJFUE8gPSBcIktob2QwMS9yYXNjaGV0XCI7XG5jb25zdCBDSEVDS19JTlRFUlZBTCA9IDQgKiA2MCAqIDYwICogMTAwMDsgLy8gXHUwNDQwXHUwNDMwXHUwNDM3IFx1MDQzMiA0IFx1MDQ0N1x1MDQzMFx1MDQ0MVx1MDQzMFxuXG5sZXQgc3RhdGU6IFVwZGF0ZVN0YXRlID0geyBzdGF0dXM6IFwiaWRsZVwiLCBjdXJyZW50VmVyc2lvbjogXCIwLjAuMFwiLCBtb2RlOiBcImF1dG9cIiB9O1xubGV0IGluaXRpYWxpemVkID0gZmFsc2U7XG5cbmZ1bmN0aW9uIHNldFN0YXRlKHBhdGNoOiBQYXJ0aWFsPFVwZGF0ZVN0YXRlPik6IHZvaWQge1xuICBzdGF0ZSA9IHsgLi4uc3RhdGUsIC4uLnBhdGNoIH07XG4gIGZvciAoY29uc3QgdyBvZiBCcm93c2VyV2luZG93LmdldEFsbFdpbmRvd3MoKSkge1xuICAgIGlmICghdy5pc0Rlc3Ryb3llZCgpKSB3LndlYkNvbnRlbnRzLnNlbmQoXCJ1cGRhdGVyOnN0YXRlXCIsIHN0YXRlKTtcbiAgfVxufVxuXG4vKiogXHUwNDFGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDM4XHUwNDMyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0MVx1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzMDogZWxlY3Ryb24tdXBkYXRlciBcdTA0MzVcdTA0NTEgXHUwNDNEXHUwNDM1IFx1MDQzRVx1MDQzMVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTIwMTQgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDM1XHUwNDNDIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0NDBcdTA0MzVcdTA0M0JcdTA0MzhcdTA0MzcgXHUwNDNEXHUwNDMwIEdpdEh1YiAqL1xuYXN5bmMgZnVuY3Rpb24gY2hlY2tQb3J0YWJsZSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChgaHR0cHM6Ly9hcGkuZ2l0aHViLmNvbS9yZXBvcy8ke1JFUE99L3JlbGVhc2VzL2xhdGVzdGAsIHtcbiAgICAgIGhlYWRlcnM6IHsgQWNjZXB0OiBcImFwcGxpY2F0aW9uL3ZuZC5naXRodWIranNvblwiLCBcIlVzZXItQWdlbnRcIjogXCJyYXNjaGV0LWFwcFwiIH0sXG4gICAgICBzaWduYWw6IEFib3J0U2lnbmFsLnRpbWVvdXQoMjBfMDAwKSxcbiAgICB9KTtcbiAgICBpZiAoIXJlcy5vaykgcmV0dXJuO1xuICAgIGNvbnN0IHJlbCA9IChhd2FpdCByZXMuanNvbigpKSBhcyB7IHRhZ19uYW1lPzogc3RyaW5nOyBodG1sX3VybD86IHN0cmluZyB9O1xuICAgIGNvbnN0IHZlciA9IFN0cmluZyhyZWwudGFnX25hbWUgPz8gXCJcIikucmVwbGFjZSgvXnYvaSwgXCJcIik7XG4gICAgaWYgKHZlciAmJiBpc05ld2VyVmVyc2lvbih2ZXIsIGFwcC5nZXRWZXJzaW9uKCkpKSB7XG4gICAgICAvLyBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0NDBcdTA0NEJcdTA0MzJcdTA0MzBcdTA0MzVcdTA0M0MgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Nlx1MDQ0MyBcdTA0NDBcdTA0MzVcdTA0M0JcdTA0MzhcdTA0MzdcdTA0MzAgXHUwNDNEXHUwNDMwIEdpdEh1YlxuICAgICAgY29uc3QgcmF3VXJsID0gdHlwZW9mIHJlbC5odG1sX3VybCA9PT0gXCJzdHJpbmdcIiA/IHJlbC5odG1sX3VybCA6IFwiXCI7XG4gICAgICBjb25zdCB1cmwgPSByYXdVcmwuc3RhcnRzV2l0aChcImh0dHBzOi8vZ2l0aHViLmNvbS9cIikgPyByYXdVcmwgOiBgaHR0cHM6Ly9naXRodWIuY29tLyR7UkVQT30vcmVsZWFzZXNgO1xuICAgICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiYXZhaWxhYmxlXCIsIHZlcnNpb246IHZlciwgbW9kZTogXCJtYW51YWxcIiwgdXJsLCBlcnJvcjogdW5kZWZpbmVkIH0pO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLyogXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzNVx1MDQ0Mlx1MDQzOCBcdTIwMTQgXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwLCBcdTA0M0ZcdTA0M0VcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzFcdTA0NDNcdTA0MzVcdTA0M0MgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQ0M1x1MDQ0RVx1MDQ0OVx1MDQzNVx1MDQzOSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0FcdTA0MzUgKi9cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaW5pdFVwZGF0ZXIoKTogdm9pZCB7XG4gIGlmIChpbml0aWFsaXplZCkgcmV0dXJuO1xuICBpbml0aWFsaXplZCA9IHRydWU7XG4gIHN0YXRlID0geyAuLi5zdGF0ZSwgY3VycmVudFZlcnNpb246IGFwcC5nZXRWZXJzaW9uKCkgfTtcblxuICBpcGNNYWluLmhhbmRsZShcInVwZGF0ZXI6c3RhdGVcIiwgKCkgPT4gc3RhdGUpO1xuICBpcGNNYWluLmhhbmRsZShcInVwZGF0ZXI6YWN0aW9uXCIsIGFzeW5jICgpID0+IHtcbiAgICBpZiAoc3RhdGUuc3RhdHVzID09PSBcImF2YWlsYWJsZVwiKSB7XG4gICAgICBpZiAoc3RhdGUubW9kZSA9PT0gXCJtYW51YWxcIikge1xuICAgICAgICBpZiAoc3RhdGUudXJsKSBhd2FpdCBzaGVsbC5vcGVuRXh0ZXJuYWwoc3RhdGUudXJsKTtcbiAgICAgICAgcmV0dXJuIHN0YXRlO1xuICAgICAgfVxuICAgICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiZG93bmxvYWRpbmdcIiwgcGVyY2VudDogMCwgZXJyb3I6IHVuZGVmaW5lZCB9KTtcbiAgICAgIGF1dG9VcGRhdGVyLmRvd25sb2FkVXBkYXRlKCkuY2F0Y2goKGVycjogdW5rbm93bikgPT4ge1xuICAgICAgICBzZXRTdGF0ZSh7IHN0YXR1czogXCJhdmFpbGFibGVcIiwgZXJyb3I6IFN0cmluZygoZXJyIGFzIEVycm9yKT8ubWVzc2FnZSA/PyBlcnIpIH0pO1xuICAgICAgfSk7XG4gICAgICByZXR1cm4gc3RhdGU7XG4gICAgfVxuICAgIGlmIChzdGF0ZS5zdGF0dXMgPT09IFwiZG93bmxvYWRlZFwiKSB7XG4gICAgICAvLyBcdTA0NDJcdTA0MzhcdTA0NDVcdTA0MzBcdTA0NEYgXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDMwIFx1MDQzOCBcdTA0MzBcdTA0MzJcdTA0NDJcdTA0M0VcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzhcdTA0NDdcdTA0MzVcdTA0NDFcdTA0M0FcdTA0MzhcdTA0MzkgXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0MzhcbiAgICAgIGF1dG9VcGRhdGVyLnF1aXRBbmRJbnN0YWxsKHRydWUsIHRydWUpO1xuICAgIH1cbiAgICByZXR1cm4gc3RhdGU7XG4gIH0pO1xuXG4gIC8vIFx1MDQzMiBcdTA0NDBcdTA0MzVcdTA0MzZcdTA0MzhcdTA0M0NcdTA0MzUgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQwXHUwNDMwXHUwNDMxXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDM4IFx1MDQzRVx1MDQzMVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0RcdTA0MzUgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRGXHUwNDM1XHUwNDNDXG4gIGlmICghYXBwLmlzUGFja2FnZWQpIHJldHVybjtcblxuICBpZiAocHJvY2Vzcy5lbnYuUE9SVEFCTEVfRVhFQ1VUQUJMRV9ESVIpIHtcbiAgICBzZXRTdGF0ZSh7IG1vZGU6IFwibWFudWFsXCIgfSk7XG4gICAgdm9pZCBjaGVja1BvcnRhYmxlKCk7XG4gICAgc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBjaGVja1BvcnRhYmxlKCksIENIRUNLX0lOVEVSVkFMKTtcbiAgICByZXR1cm47XG4gIH1cblxuICBhdXRvVXBkYXRlci5hdXRvRG93bmxvYWQgPSBmYWxzZTtcbiAgYXV0b1VwZGF0ZXIuYXV0b0luc3RhbGxPbkFwcFF1aXQgPSB0cnVlO1xuXG4gIGF1dG9VcGRhdGVyLm9uKFwidXBkYXRlLWF2YWlsYWJsZVwiLCAoaW5mbykgPT4ge1xuICAgIHNldFN0YXRlKHsgc3RhdHVzOiBcImF2YWlsYWJsZVwiLCB2ZXJzaW9uOiBpbmZvLnZlcnNpb24sIG1vZGU6IFwiYXV0b1wiLCBlcnJvcjogdW5kZWZpbmVkIH0pO1xuICB9KTtcbiAgYXV0b1VwZGF0ZXIub24oXCJ1cGRhdGUtbm90LWF2YWlsYWJsZVwiLCAoKSA9PiB7XG4gICAgaWYgKHN0YXRlLnN0YXR1cyAhPT0gXCJkb3dubG9hZGluZ1wiICYmIHN0YXRlLnN0YXR1cyAhPT0gXCJkb3dubG9hZGVkXCIpIHNldFN0YXRlKHsgc3RhdHVzOiBcImlkbGVcIiB9KTtcbiAgfSk7XG4gIGF1dG9VcGRhdGVyLm9uKFwiZG93bmxvYWQtcHJvZ3Jlc3NcIiwgKHApID0+IHtcbiAgICBzZXRTdGF0ZSh7XG4gICAgICBzdGF0dXM6IFwiZG93bmxvYWRpbmdcIixcbiAgICAgIHBlcmNlbnQ6IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZChwLnBlcmNlbnQpKSksXG4gICAgfSk7XG4gIH0pO1xuICBhdXRvVXBkYXRlci5vbihcInVwZGF0ZS1kb3dubG9hZGVkXCIsIChpbmZvKSA9PiB7XG4gICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiZG93bmxvYWRlZFwiLCB2ZXJzaW9uOiBpbmZvLnZlcnNpb24sIHBlcmNlbnQ6IDEwMCB9KTtcbiAgfSk7XG4gIGF1dG9VcGRhdGVyLm9uKFwiZXJyb3JcIiwgKGVycikgPT4ge1xuICAgIC8vIFx1MDQzRVx1MDQ0OFx1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0M0FcdTA0MzggKFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0MzVcdTA0NDJcdTA0MzgsIFx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzMCBcdTA0MzVcdTA0NDlcdTA0NTEgXHUwNDNEXHUwNDM1XHUwNDQyKSBcdTIwMTQgXHUwNDNEXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzQVx1MDQzMFx1MDQzN1x1MDQ0Qlx1MDQzMlx1MDQzMFx1MDQzNVx1MDQzQzsgXHUwNDNFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDQzIFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzOFx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RiBcdTIwMTQgXHUwNDM0XHUwNDMwXHUwNDUxXHUwNDNDIFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQ0Q1xuICAgIGlmIChzdGF0ZS5zdGF0dXMgPT09IFwiZG93bmxvYWRpbmdcIikge1xuICAgICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiYXZhaWxhYmxlXCIsIGVycm9yOiBTdHJpbmcoKGVyciBhcyBFcnJvcik/Lm1lc3NhZ2UgPz8gZXJyKSB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIGNvbnN0IGNoZWNrID0gKCkgPT4ge1xuICAgIGF1dG9VcGRhdGVyLmNoZWNrRm9yVXBkYXRlcygpLmNhdGNoKCgpID0+IHtcbiAgICAgIC8qIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0MzVcdTA0NDJcdTA0MzggXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQ0MFx1MDQzNVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzRVx1MDQzMiBcdTIwMTQgXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwICovXG4gICAgfSk7XG4gIH07XG4gIGNoZWNrKCk7XG4gIHNldEludGVydmFsKGNoZWNrLCBDSEVDS19JTlRFUlZBTCk7XG59XG4iLCAiLyoqIFx1MDQyMVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQ0Rlx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzBcdTA0MzJcdTA0NDJcdTA0M0VcdTA0M0VcdTA0MzFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYsIFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQzNVx1MDQzNSBcdTA0MzRcdTA0M0JcdTA0NEYgbWFpbi1cdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDZcdTA0MzVcdTA0NDFcdTA0NDFcdTA0MzAgXHUwNDM4IFx1MDQzOFx1MDQzRFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQ0NFx1MDQzNVx1MDQzOVx1MDQ0MVx1MDQzMCAqL1xuZXhwb3J0IHR5cGUgVXBkYXRlU3RhdHVzID0gXCJpZGxlXCIgfCBcImF2YWlsYWJsZVwiIHwgXCJkb3dubG9hZGluZ1wiIHwgXCJkb3dubG9hZGVkXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVXBkYXRlU3RhdGUge1xuICBzdGF0dXM6IFVwZGF0ZVN0YXR1cztcbiAgLyoqIFx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQ0M1x1MDQ0OVx1MDQzMFx1MDQ0RiBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0NEYgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNCXHUwNDNFXHUwNDM2XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGICovXG4gIGN1cnJlbnRWZXJzaW9uOiBzdHJpbmc7XG4gIC8qKiBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0NEYsIFx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzRlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0MzIgXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDM3XHUwNDM1IEdpdEh1YiAqL1xuICB2ZXJzaW9uPzogc3RyaW5nO1xuICAvKiogXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDQwXHUwNDM1XHUwNDQxXHUwNDQxIFx1MDQzN1x1MDQzMFx1MDQzM1x1MDQ0MFx1MDQ0M1x1MDQzN1x1MDQzQVx1MDQzOCAwXHUyMDEzMTAwICovXG4gIHBlcmNlbnQ/OiBudW1iZXI7XG4gIC8qKiBhdXRvIFx1MjAxNCBcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NDlcdTA0MzhcdTA0M0EgXHUwNDQxXHUwNDMwXHUwNDNDIFx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0N1x1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzggXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM3XHUwNDMwXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQyOyBtYW51YWwgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0NEYsIFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQzMlx1MDQzMFx1MDQzNVx1MDQzQyBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDZcdTA0NDMgXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDM3XHUwNDMwICovXG4gIG1vZGU6IFwiYXV0b1wiIHwgXCJtYW51YWxcIjtcbiAgdXJsPzogc3RyaW5nO1xuICBlcnJvcj86IHN0cmluZztcbn1cblxuLyoqIFx1MDQyMVx1MDQ0MFx1MDQzMFx1MDQzMlx1MDQzRFx1MDQzOFx1MDQzMlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0MzggXHUwMEFCMS4yLjNcdTAwQkIgLyBcdTAwQUJ2MS4yLjNcdTAwQkI6IHRydWUsIFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBjYW5kaWRhdGUgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDM1IGN1cnJlbnQgKi9cbmV4cG9ydCBmdW5jdGlvbiBpc05ld2VyVmVyc2lvbihjYW5kaWRhdGU6IHN0cmluZywgY3VycmVudDogc3RyaW5nKTogYm9vbGVhbiB7XG4gIGNvbnN0IHBhcnNlID0gKHY6IHN0cmluZyk6IG51bWJlcltdID0+XG4gICAgdlxuICAgICAgLnRyaW0oKVxuICAgICAgLnJlcGxhY2UoL152L2ksIFwiXCIpXG4gICAgICAuc3BsaXQoXCItXCIpWzBdXG4gICAgICAuc3BsaXQoXCIuXCIpXG4gICAgICAubWFwKCh4KSA9PiBwYXJzZUludCh4LCAxMCkgfHwgMCk7XG4gIGNvbnN0IGEgPSBwYXJzZShjYW5kaWRhdGUpO1xuICBjb25zdCBiID0gcGFyc2UoY3VycmVudCk7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgTWF0aC5tYXgoYS5sZW5ndGgsIGIubGVuZ3RoKTsgaSsrKSB7XG4gICAgY29uc3QgeCA9IGFbaV0gPz8gMDtcbiAgICBjb25zdCB5ID0gYltpXSA/PyAwO1xuICAgIGlmICh4ICE9PSB5KSByZXR1cm4geCA+IHk7XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuIiwgImltcG9ydCBEeGZQYXJzZXIgZnJvbSBcImR4Zi1wYXJzZXJcIjtcbmltcG9ydCB0eXBlIHsgRHhmR2VvbWV0cnkgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG5pbnRlcmZhY2UgU2VnIHtcbiAgeDE6IG51bWJlcjtcbiAgeTE6IG51bWJlcjtcbiAgeDI6IG51bWJlcjtcbiAgeTI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENpcmNsZSB7XG4gIGN4OiBudW1iZXI7XG4gIGN5OiBudW1iZXI7XG4gIHI6IG51bWJlcjtcbn1cblxuY29uc3QgRVBTID0gMWUtNjtcblxuZnVuY3Rpb24gdW5pdHNTY2FsZShoZWFkZXI6IFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5kZWZpbmVkKTogbnVtYmVyIHtcbiAgY29uc3QgdiA9IGhlYWRlcj8uW1wiJElOU1VOSVRTXCJdIGFzIG51bWJlciB8IHVuZGVmaW5lZDtcbiAgLy8gMC80L1x1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgXHUyMDE0IFx1MDQzQ1x1MDQzQzsgMSBcdTIwMTQgXHUwNDM0XHUwNDRFXHUwNDM5XHUwNDNDLCAyIFx1MjAxNCBcdTA0NDRcdTA0NDNcdTA0NDIsIDUgXHUyMDE0IFx1MDQ0MVx1MDQzQywgNiBcdTIwMTQgXHUwNDNDXG4gIHN3aXRjaCAodikge1xuICAgIGNhc2UgMTpcbiAgICAgIHJldHVybiAyNS40O1xuICAgIGNhc2UgMjpcbiAgICAgIHJldHVybiAzMDQuODtcbiAgICBjYXNlIDU6XG4gICAgICByZXR1cm4gMTA7XG4gICAgY2FzZSA2OlxuICAgICAgcmV0dXJuIDEwMDA7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiAxO1xuICB9XG59XG5cbi8qKiBcdTA0MTdcdTA0MzBcdTA0M0NcdTA0NEJcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4IFx1MDQzMiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0NEIgXHUwNDM4IFx1MDQ0MVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDlcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIChcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0M0JcdTA0MzAgXHUwNDQ4XHUwNDNEXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGKS4gKi9cbmZ1bmN0aW9uIGNoYWluTG9vcHMoc2VnczogU2VnW10pOiB7IGFyZWE6IG51bWJlcjsgcGVyaW1ldGVyOiBudW1iZXI7IHc6IG51bWJlcjsgaDogbnVtYmVyIH1bXSB7XG4gIGNvbnN0IHJlbWFpbmluZyA9IFsuLi5zZWdzXTtcbiAgY29uc3QgbG9vcHM6IHsgYXJlYTogbnVtYmVyOyBwZXJpbWV0ZXI6IG51bWJlcjsgdzogbnVtYmVyOyBoOiBudW1iZXIgfVtdID0gW107XG5cbiAgd2hpbGUgKHJlbWFpbmluZy5sZW5ndGggPiAwKSB7XG4gICAgY29uc3QgbG9vcDogU2VnW10gPSBbcmVtYWluaW5nLnBvcCgpIV07XG4gICAgbGV0IGNsb3NlZCA9IGZhbHNlO1xuICAgIHdoaWxlICghY2xvc2VkICYmIHJlbWFpbmluZy5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCB0YWlsID0gbG9vcFtsb29wLmxlbmd0aCAtIDFdLngyO1xuICAgICAgY29uc3QgdGFpbFkgPSBsb29wW2xvb3AubGVuZ3RoIC0gMV0ueTI7XG4gICAgICBsZXQgaWR4ID0gcmVtYWluaW5nLmZpbmRJbmRleChcbiAgICAgICAgKHMpID0+XG4gICAgICAgICAgKE1hdGguYWJzKHMueDEgLSB0YWlsKSA8IEVQUyAmJiBNYXRoLmFicyhzLnkxIC0gdGFpbFkpIDwgRVBTKSB8fFxuICAgICAgICAgIChNYXRoLmFicyhzLngyIC0gdGFpbCkgPCBFUFMgJiYgTWF0aC5hYnMocy55MiAtIHRhaWxZKSA8IEVQUyksXG4gICAgICApO1xuICAgICAgaWYgKGlkeCA9PT0gLTEpIGJyZWFrO1xuICAgICAgY29uc3Qgc2VnID0gcmVtYWluaW5nLnNwbGljZShpZHgsIDEpWzBdO1xuICAgICAgaWYgKE1hdGguYWJzKHNlZy54MiAtIHRhaWwpIDwgRVBTICYmIE1hdGguYWJzKHNlZy55MiAtIHRhaWxZKSA8IEVQUykge1xuICAgICAgICBsb29wLnB1c2goeyB4MTogc2VnLngyLCB5MTogc2VnLnkyLCB4Mjogc2VnLngxLCB5Mjogc2VnLnkxIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbG9vcC5wdXNoKHNlZyk7XG4gICAgICB9XG4gICAgICBjb25zdCBoZWFkID0gbG9vcFswXS54MTtcbiAgICAgIGNvbnN0IGhlYWRZID0gbG9vcFswXS55MTtcbiAgICAgIGNvbnN0IGxhc3QgPSBsb29wW2xvb3AubGVuZ3RoIC0gMV07XG4gICAgICBpZiAoTWF0aC5hYnMobGFzdC54MiAtIGhlYWQpIDwgRVBTICYmIE1hdGguYWJzKGxhc3QueTIgLSBoZWFkWSkgPCBFUFMpIGNsb3NlZCA9IHRydWU7XG4gICAgfVxuICAgIGlmICghY2xvc2VkKSBjb250aW51ZTsgLy8gXHUwNDNEXHUwNDM1XHUwNDM3XHUwNDMwXHUwNDNDXHUwNDNBXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQ0M1x1MDQ0Mlx1MDQzOCBcdTA0M0RcdTA0MzUgXHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQzXHUwNDRFXHUwNDQyIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0Q1xuXG4gICAgbGV0IGFyZWEgPSAwO1xuICAgIGxldCBwZXJpbWV0ZXIgPSAwO1xuICAgIGxldCBtaW5YID0gSW5maW5pdHk7XG4gICAgbGV0IG1pblkgPSBJbmZpbml0eTtcbiAgICBsZXQgbWF4WCA9IC1JbmZpbml0eTtcbiAgICBsZXQgbWF4WSA9IC1JbmZpbml0eTtcbiAgICBmb3IgKGNvbnN0IHMgb2YgbG9vcCkge1xuICAgICAgYXJlYSArPSBzLngxICogcy55MiAtIHMueDIgKiBzLnkxO1xuICAgICAgcGVyaW1ldGVyICs9IE1hdGguaHlwb3Qocy54MiAtIHMueDEsIHMueTIgLSBzLnkxKTtcbiAgICAgIG1pblggPSBNYXRoLm1pbihtaW5YLCBzLngxLCBzLngyKTtcbiAgICAgIG1pblkgPSBNYXRoLm1pbihtaW5ZLCBzLnkxLCBzLnkyKTtcbiAgICAgIG1heFggPSBNYXRoLm1heChtYXhYLCBzLngxLCBzLngyKTtcbiAgICAgIG1heFkgPSBNYXRoLm1heChtYXhZLCBzLnkxLCBzLnkyKTtcbiAgICB9XG4gICAgbG9vcHMucHVzaCh7IGFyZWE6IE1hdGguYWJzKGFyZWEpIC8gMiwgcGVyaW1ldGVyLCB3OiBtYXhYIC0gbWluWCwgaDogbWF4WSAtIG1pblkgfSk7XG4gIH1cbiAgcmV0dXJuIGxvb3BzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYW5hbHl6ZUR4Zih0ZXh0OiBzdHJpbmcpOiBEeGZHZW9tZXRyeSB7XG4gIGNvbnN0IHBhcnNlciA9IG5ldyBEeGZQYXJzZXIoKTtcbiAgbGV0IHBhcnNlZDogeyBlbnRpdGllcz86IHVua25vd25bXTsgaGVhZGVyPzogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfTtcbiAgdHJ5IHtcbiAgICBwYXJzZWQgPSBwYXJzZXIucGFyc2VTeW5jKHRleHQpIGFzIHR5cGVvZiBwYXJzZWQ7XG4gIH0gY2F0Y2gge1xuICAgIHRocm93IG5ldyBFcnJvcihcIlx1MDQxRFx1MDQzNSBcdTA0NDNcdTA0MzRcdTA0MzBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDQyXHUwNDRDIERYRi1cdTA0NDRcdTA0MzBcdTA0MzlcdTA0M0JcIik7XG4gIH1cbiAgY29uc3Qgc2NhbGUgPSB1bml0c1NjYWxlKHBhcnNlZD8uaGVhZGVyKTtcblxuICBjb25zdCBzZWdzOiBTZWdbXSA9IFtdO1xuICBjb25zdCBjaXJjbGVzOiBDaXJjbGVbXSA9IFtdO1xuICBjb25zdCBwcmV2aWV3U2VnczogbnVtYmVyW11bXSA9IFtdO1xuICBjb25zdCBhcmNQaWVjZXM6IHsgY3g6IG51bWJlcjsgY3k6IG51bWJlcjsgcjogbnVtYmVyOyBzd2VlcDogbnVtYmVyOyBjaG9yZFN0YXJ0OiBudW1iZXI7IGNob3JkRW5kOiBudW1iZXIgfVtdID0gW107XG4gIGxldCBtaW5YID0gSW5maW5pdHk7XG4gIGxldCBtaW5ZID0gSW5maW5pdHk7XG4gIGxldCBtYXhYID0gLUluZmluaXR5O1xuICBsZXQgbWF4WSA9IC1JbmZpbml0eTtcbiAgbGV0IGN1dE0gPSAwO1xuXG4gIGNvbnN0IHRyYWNrID0gKHg6IG51bWJlciwgeTogbnVtYmVyKSA9PiB7XG4gICAgaWYgKHggPCBtaW5YKSBtaW5YID0geDtcbiAgICBpZiAoeSA8IG1pblkpIG1pblkgPSB5O1xuICAgIGlmICh4ID4gbWF4WCkgbWF4WCA9IHg7XG4gICAgaWYgKHkgPiBtYXhZKSBtYXhZID0geTtcbiAgfTtcblxuICBmb3IgKGNvbnN0IGUgb2YgKHBhcnNlZD8uZW50aXRpZXMgPz8gW10pIGFzIFJlY29yZDxzdHJpbmcsIG5ldmVyPltdKSB7XG4gICAgY29uc3QgdHlwZSA9IGUudHlwZSBhcyBzdHJpbmc7XG4gICAgaWYgKHR5cGUgPT09IFwiTElORVwiKSB7XG4gICAgICBjb25zdCB2ID0gZSBhcyB1bmtub3duIGFzIHsgdmVydGljZXM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfVtdIH07XG4gICAgICBjb25zdCBbYSwgYl0gPSB2LnZlcnRpY2VzID8/IFtdO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcbiAgICAgIHNlZ3MucHVzaCh7IHgxOiBhLnggKiBzY2FsZSwgeTE6IGEueSAqIHNjYWxlLCB4MjogYi54ICogc2NhbGUsIHkyOiBiLnkgKiBzY2FsZSB9KTtcbiAgICAgIHRyYWNrKGEueCAqIHNjYWxlLCBhLnkgKiBzY2FsZSk7XG4gICAgICB0cmFjayhiLnggKiBzY2FsZSwgYi55ICogc2NhbGUpO1xuICAgICAgcHJldmlld1NlZ3MucHVzaChbYS54ICogc2NhbGUsIGEueSAqIHNjYWxlLCBiLnggKiBzY2FsZSwgYi55ICogc2NhbGVdKTtcbiAgICAgIGN1dE0gKz0gTWF0aC5oeXBvdCgoYi54IC0gYS54KSAqIHNjYWxlLCAoYi55IC0gYS55KSAqIHNjYWxlKSAvIDEwMDA7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkNJUkNMRVwiKSB7XG4gICAgICBjb25zdCBjID0gZSBhcyB1bmtub3duIGFzIHsgY2VudGVyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07IHJhZGl1czogbnVtYmVyIH07XG4gICAgICBpZiAoIWM/LmNlbnRlciB8fCBjLnJhZGl1cyA9PSBudWxsKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHIgPSBjLnJhZGl1cyAqIHNjYWxlO1xuICAgICAgY2lyY2xlcy5wdXNoKHsgY3g6IGMuY2VudGVyLnggKiBzY2FsZSwgY3k6IGMuY2VudGVyLnkgKiBzY2FsZSwgciB9KTtcbiAgICAgIHRyYWNrKGMuY2VudGVyLnggKiBzY2FsZSAtIHIsIGMuY2VudGVyLnkgKiBzY2FsZSAtIHIpO1xuICAgICAgdHJhY2soYy5jZW50ZXIueCAqIHNjYWxlICsgciwgYy5jZW50ZXIueSAqIHNjYWxlICsgcik7XG4gICAgICBjdXRNICs9ICgyICogTWF0aC5QSSAqIHIpIC8gMTAwMDtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiTFdQT0xZTElORVwiIHx8IHR5cGUgPT09IFwiUE9MWUxJTkVcIikge1xuICAgICAgY29uc3QgdiA9IGUgYXMgdW5rbm93biBhcyB7IHZlcnRpY2VzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH1bXTsgc2hhcGU/OiBib29sZWFuOyBjbG9zZWQ/OiBib29sZWFuIH07XG4gICAgICBjb25zdCBwdHMgPSAodi52ZXJ0aWNlcyA/PyBbXSkubWFwKChwKSA9PiAoeyB4OiBwLnggKiBzY2FsZSwgeTogcC55ICogc2NhbGUgfSkpO1xuICAgICAgaWYgKHB0cy5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGNsb3NlZEZsYWcgPSB0eXBlID09PSBcIkxXUE9MWUxJTkVcIiA/IEJvb2xlYW4odi5zaGFwZSkgOiBCb29sZWFuKHYuY2xvc2VkKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGEgPSBwdHNbaV07XG4gICAgICAgIGNvbnN0IGlzQ2xvc2luZyA9IGkgPT09IHB0cy5sZW5ndGggLSAxO1xuICAgICAgICBpZiAoaXNDbG9zaW5nICYmICFjbG9zZWRGbGFnKSBicmVhaztcbiAgICAgICAgY29uc3QgYiA9IHB0c1soaSArIDEpICUgcHRzLmxlbmd0aF07XG4gICAgICAgIHNlZ3MucHVzaCh7IHgxOiBhLngsIHkxOiBhLnksIHgyOiBiLngsIHkyOiBiLnkgfSk7XG4gICAgICAgIHByZXZpZXdTZWdzLnB1c2goW2EueCwgYS55LCBiLngsIGIueV0pO1xuICAgICAgICB0cmFjayhhLngsIGEueSk7XG4gICAgICAgIHRyYWNrKGIueCwgYi55KTtcbiAgICAgICAgY3V0TSArPSBNYXRoLmh5cG90KGIueCAtIGEueCwgYi55IC0gYS55KSAvIDEwMDA7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkFSQ1wiKSB7XG4gICAgICBjb25zdCBjID0gZSBhcyB1bmtub3duIGFzIHtcbiAgICAgICAgY2VudGVyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07XG4gICAgICAgIHJhZGl1czogbnVtYmVyO1xuICAgICAgICBzdGFydEFuZ2xlPzogbnVtYmVyO1xuICAgICAgICBlbmRBbmdsZT86IG51bWJlcjtcbiAgICAgICAgYW5nbGVMZW5ndGg/OiBudW1iZXI7XG4gICAgICB9O1xuICAgICAgaWYgKCFjPy5jZW50ZXIgfHwgYy5yYWRpdXMgPT0gbnVsbCkgY29udGludWU7XG4gICAgICBjb25zdCByID0gYy5yYWRpdXMgKiBzY2FsZTtcbiAgICAgIGNvbnN0IGN4ID0gYy5jZW50ZXIueCAqIHNjYWxlO1xuICAgICAgY29uc3QgY3kgPSBjLmNlbnRlci55ICogc2NhbGU7XG4gICAgICBjb25zdCBhMCA9IGMuc3RhcnRBbmdsZSA/PyAwO1xuICAgICAgY29uc3Qgc3dlZXAgPVxuICAgICAgICBjLmFuZ2xlTGVuZ3RoICE9IG51bGwgJiYgYy5hbmdsZUxlbmd0aCA+IDBcbiAgICAgICAgICA/IGMuYW5nbGVMZW5ndGhcbiAgICAgICAgICA6IChjLmVuZEFuZ2xlID8/IDApIC0gYTAgKyAoKGMuZW5kQW5nbGUgPz8gMCkgPD0gYTAgPyAyICogTWF0aC5QSSA6IDApO1xuICAgICAgY3V0TSArPSAociAqIHN3ZWVwKSAvIDEwMDA7XG4gICAgICAvLyBcdTA0MzRcdTA0NDNcdTA0MzNcdTA0MzAgXHUwNDMwXHUwNDNGXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0NVx1MDQzRVx1MDQ0MFx1MDQzNFx1MDQzMFx1MDQzQ1x1MDQzOCBcdTIwMTQgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0OVx1MDQzMFx1MDQzNFx1MDQzOCwgXHUwNDM3XHUwNDMwXHUwNDNDXHUwNDRCXHUwNDNBXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQzMCBcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDMwXG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDYsIE1hdGguY2VpbCgoc3dlZXAgLyAoMiAqIE1hdGguUEkpKSAqIDMyKSk7XG4gICAgICBjb25zdCBjaG9yZFN0YXJ0ID0gc2Vncy5sZW5ndGg7XG4gICAgICBsZXQgcHJldiA9IHsgeDogY3ggKyByICogTWF0aC5jb3MoYTApLCB5OiBjeSArIHIgKiBNYXRoLnNpbihhMCkgfTtcbiAgICAgIHRyYWNrKHByZXYueCwgcHJldi55KTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDw9IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgY29uc3QgYW5nID0gYTAgKyAoc3dlZXAgKiBpKSAvIHN0ZXBzO1xuICAgICAgICBjb25zdCBwdCA9IHsgeDogY3ggKyByICogTWF0aC5jb3MoYW5nKSwgeTogY3kgKyByICogTWF0aC5zaW4oYW5nKSB9O1xuICAgICAgICBzZWdzLnB1c2goeyB4MTogcHJldi54LCB5MTogcHJldi55LCB4MjogcHQueCwgeTI6IHB0LnkgfSk7XG4gICAgICAgIHByZXZpZXdTZWdzLnB1c2goW3ByZXYueCwgcHJldi55LCBwdC54LCBwdC55XSk7XG4gICAgICAgIHRyYWNrKHB0LngsIHB0LnkpO1xuICAgICAgICBwcmV2ID0gcHQ7XG4gICAgICB9XG4gICAgICBhcmNQaWVjZXMucHVzaCh7IGN4LCBjeSwgciwgc3dlZXAsIGNob3JkU3RhcnQsIGNob3JkRW5kOiBzZWdzLmxlbmd0aCB9KTtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiRUxMSVBTRVwiKSB7XG4gICAgICBjb25zdCBjID0gZSBhcyB1bmtub3duIGFzIHtcbiAgICAgICAgY2VudGVyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07XG4gICAgICAgIG1ham9yQXhpc0VuZFBvaW50OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07XG4gICAgICAgIGF4aXNSYXRpbz86IG51bWJlcjtcbiAgICAgICAgc3RhcnRBbmdsZURlZ3JlZXM/OiBudW1iZXI7XG4gICAgICAgIGVuZEFuZ2xlRGVncmVlcz86IG51bWJlcjtcbiAgICAgIH07XG4gICAgICBpZiAoIWM/LmNlbnRlciB8fCAhYy5tYWpvckF4aXNFbmRQb2ludCkgY29udGludWU7XG4gICAgICBjb25zdCByeCA9IE1hdGguaHlwb3QoYy5tYWpvckF4aXNFbmRQb2ludC54LCBjLm1ham9yQXhpc0VuZFBvaW50LnkpICogc2NhbGU7XG4gICAgICBjb25zdCByeSA9IHJ4ICogKGMuYXhpc1JhdGlvID8/IDEpO1xuICAgICAgY29uc3Qgcm90ID0gTWF0aC5hdGFuMihjLm1ham9yQXhpc0VuZFBvaW50LnksIGMubWFqb3JBeGlzRW5kUG9pbnQueCk7XG4gICAgICBjb25zdCBhMCA9IGMuc3RhcnRBbmdsZURlZ3JlZXMgPz8gMDtcbiAgICAgIGNvbnN0IGExID0gYy5lbmRBbmdsZURlZ3JlZXMgPz8gMiAqIE1hdGguUEk7XG4gICAgICBsZXQgcHJldjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8PSA0ODsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHQgPSBhMCArICgoYTEgLSBhMCkgKiBpKSAvIDQ4O1xuICAgICAgICBjb25zdCBleCA9IHJ4ICogTWF0aC5jb3ModCk7XG4gICAgICAgIGNvbnN0IGV5ID0gcnkgKiBNYXRoLnNpbih0KTtcbiAgICAgICAgY29uc3QgcHQgPSB7XG4gICAgICAgICAgeDogYy5jZW50ZXIueCAqIHNjYWxlICsgZXggKiBNYXRoLmNvcyhyb3QpIC0gZXkgKiBNYXRoLnNpbihyb3QpLFxuICAgICAgICAgIHk6IGMuY2VudGVyLnkgKiBzY2FsZSArIGV4ICogTWF0aC5zaW4ocm90KSArIGV5ICogTWF0aC5jb3Mocm90KSxcbiAgICAgICAgfTtcbiAgICAgICAgdHJhY2socHQueCwgcHQueSk7XG4gICAgICAgIGlmIChwcmV2KSB7XG4gICAgICAgICAgc2Vncy5wdXNoKHsgeDE6IHByZXYueCwgeTE6IHByZXYueSwgeDI6IHB0LngsIHkyOiBwdC55IH0pO1xuICAgICAgICAgIHByZXZpZXdTZWdzLnB1c2goW3ByZXYueCwgcHJldi55LCBwdC54LCBwdC55XSk7XG4gICAgICAgICAgY3V0TSArPSBNYXRoLmh5cG90KHB0LnggLSBwcmV2LngsIHB0LnkgLSBwcmV2LnkpIC8gMTAwMDtcbiAgICAgICAgfVxuICAgICAgICBwcmV2ID0gcHQ7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIlNQTElORVwiKSB7XG4gICAgICAvLyBcdTA0MzBcdTA0M0ZcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0NDFcdTA0MzhcdTA0M0NcdTA0MzBcdTA0NDZcdTA0MzhcdTA0NEYgXHUwNDNGXHUwNDNFIFx1MDQzRVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzQyBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0MzBcdTA0M0MgXHUyMDE0IFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzQVx1MDQzRSBcdTA0M0EgXHUwNDQwXHUwNDM1XHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDNDXHUwNDQzIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQ0MyBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0MzBcbiAgICAgIGNvbnN0IHYgPSBlIGFzIHVua25vd24gYXMgeyBjb250cm9sUG9pbnRzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH1bXTsgY2xvc2VkPzogYm9vbGVhbiB9O1xuICAgICAgY29uc3QgcHRzID0gKHYuY29udHJvbFBvaW50cyA/PyBbXSkubWFwKChwKSA9PiAoeyB4OiBwLnggKiBzY2FsZSwgeTogcC55ICogc2NhbGUgfSkpO1xuICAgICAgaWYgKHB0cy5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIGlmICh2LmNsb3NlZCAmJiBwdHMubGVuZ3RoID4gMikgcHRzLnB1c2gocHRzWzBdKTtcbiAgICAgIGxldCBwcmV2OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgICAgIGZvciAoY29uc3QgcHQgb2YgcHRzKSB7XG4gICAgICAgIHRyYWNrKHB0LngsIHB0LnkpO1xuICAgICAgICBpZiAocHJldikge1xuICAgICAgICAgIHNlZ3MucHVzaCh7IHgxOiBwcmV2LngsIHkxOiBwcmV2LnksIHgyOiBwdC54LCB5MjogcHQueSB9KTtcbiAgICAgICAgICBwcmV2aWV3U2Vncy5wdXNoKFtwcmV2LngsIHByZXYueSwgcHQueCwgcHQueV0pO1xuICAgICAgICAgIGN1dE0gKz0gTWF0aC5oeXBvdChwdC54IC0gcHJldi54LCBwdC55IC0gcHJldi55KSAvIDEwMDA7XG4gICAgICAgIH1cbiAgICAgICAgcHJldiA9IHB0O1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIFx1MDQxNFx1MDQ0M1x1MDQzM1x1MDQzOCwgXHUwNDMyIFx1MDQ0MVx1MDQ0M1x1MDQzQ1x1MDQzQ1x1MDQzNSBcdTA0NDFcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0NEZcdTA0NEVcdTA0NDlcdTA0MzhcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyAoXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFIFx1MDQzOCBcdTA0NDJcdTA0M0UgXHUwNDM2XHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzRSkgXHUyMDE0IFx1MDQ0RFx1MDQ0Mlx1MDQzRSBcdTA0M0VcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0MzUsXG4gIC8vIFx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEZcdTA0M0NcdTA0Mzg6IFx1MDQ0M1x1MDQzMVx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQzNVx1MDQzQyBcdTA0MzhcdTA0NDUgXHUwNDQ1XHUwNDNFXHUwNDQwXHUwNDM0XHUwNDRCIFx1MDQzOCBcdTA0NDBcdTA0MzVcdTA0MzNcdTA0MzhcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0MzVcdTA0M0MgXHUwNDNBXHUwNDMwXHUwNDNBIENJUkNMRVxuICBjb25zdCBncm91cHMgPSBuZXcgTWFwPHN0cmluZywgdHlwZW9mIGFyY1BpZWNlcz4oKTtcbiAgZm9yIChjb25zdCBhIG9mIGFyY1BpZWNlcykge1xuICAgIGNvbnN0IGtleSA9IGAke2EuY3gudG9GaXhlZCgxKX18JHthLmN5LnRvRml4ZWQoMSl9fCR7YS5yLnRvRml4ZWQoMSl9YDtcbiAgICBjb25zdCBhcnIgPSBncm91cHMuZ2V0KGtleSkgPz8gW107XG4gICAgYXJyLnB1c2goYSk7XG4gICAgZ3JvdXBzLnNldChrZXksIGFycik7XG4gIH1cbiAgY29uc3QgcmVtb3ZlSWR4ID0gbmV3IFNldDxudW1iZXI+KCk7XG4gIGNvbnN0IGRyb3BQcmV2aWV3ID0gbmV3IFNldDxudW1iZXI+KCk7XG4gIGZvciAoY29uc3QgWywgYXJyXSBvZiBncm91cHMpIHtcbiAgICBjb25zdCBzd2VlcCA9IGFyci5yZWR1Y2UoKHMsIGEpID0+IHMgKyBNYXRoLmFicyhhLnN3ZWVwKSwgMCk7XG4gICAgaWYgKHN3ZWVwID49IDIgKiBNYXRoLlBJIC0gMC4wNSkge1xuICAgICAgY29uc3QgeyBjeCwgY3ksIHIgfSA9IGFyclswXTtcbiAgICAgIGNpcmNsZXMucHVzaCh7IGN4LCBjeSwgciB9KTtcbiAgICAgIGZvciAoY29uc3QgYSBvZiBhcnIpIHtcbiAgICAgICAgZm9yIChsZXQgaSA9IGEuY2hvcmRTdGFydDsgaSA8IGEuY2hvcmRFbmQ7IGkrKykge1xuICAgICAgICAgIHJlbW92ZUlkeC5hZGQoaSk7XG4gICAgICAgICAgZHJvcFByZXZpZXcuYWRkKGkpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG4gIGlmIChyZW1vdmVJZHguc2l6ZSkge1xuICAgIGZvciAobGV0IGkgPSBzZWdzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBpZiAocmVtb3ZlSWR4LmhhcyhpKSkge1xuICAgICAgICBzZWdzLnNwbGljZShpLCAxKTtcbiAgICAgICAgcHJldmlld1NlZ3Muc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGxvb3BzID0gY2hhaW5Mb29wcyhzZWdzKTtcbiAgY29uc3QgdyA9IG1heFggPiBtaW5YID8gbWF4WCAtIG1pblggOiAwO1xuICBjb25zdCBoID0gbWF4WSA+IG1pblkgPyBtYXhZIC0gbWluWSA6IDA7XG5cbiAgLy8gXHUwNDEyXHUwNDNEXHUwNDM1XHUwNDQ4XHUwNDNEXHUwNDM4XHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MCBcdTIwMTQgXHUwNDNGXHUwNDM1XHUwNDQyXHUwNDNCXHUwNDRGIFx1MDQ0MSBcdTA0M0RcdTA0MzBcdTA0MzhcdTA0MzFcdTA0M0VcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzVcdTA0MzkgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQ5XHUwNDMwXHUwNDM0XHUwNDRDXHUwNDRFOyBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDM1XHUwNDQyXHUwNDNCXHUwNDM4IFx1MjAxNCBcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzgvXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDRCXG4gIGxldCBvdXRlckFyZWEgPSAwO1xuICBsZXQgaG9sZXNBcmVhID0gMDtcbiAgY29uc3QgY3V0b3V0czogeyBhcmVhTTI6IG51bWJlcjsgd01tOiBudW1iZXI7IGhNbTogbnVtYmVyIH1bXSA9IFtdO1xuICBjb25zdCBvdXRlcklkeCA9IGxvb3BzLnJlZHVjZSgobWksIGwsIGkpID0+IChsLmFyZWEgPiBsb29wc1ttaV0uYXJlYSA/IGkgOiBtaSksIDApO1xuICBsb29wcy5mb3JFYWNoKChsLCBpKSA9PiB7XG4gICAgaWYgKGkgPT09IG91dGVySWR4KSB7XG4gICAgICBvdXRlckFyZWEgPSBsLmFyZWE7XG4gICAgfSBlbHNlIHtcbiAgICAgIGhvbGVzQXJlYSArPSBsLmFyZWE7XG4gICAgICBjdXRvdXRzLnB1c2goeyBhcmVhTTI6IHJvdW5kOShsLmFyZWEgLyAxZTYpLCB3TW06IHJvdW5kMShsLncpLCBoTW06IHJvdW5kMShsLmgpIH0pO1xuICAgIH1cbiAgfSk7XG4gIGNvbnN0IGhvbGVMaW1pdCA9IE1hdGgubWluKHcsIGgpIC8gMiB8fCBJbmZpbml0eTtcbiAgY29uc3QgaG9sZXNCeUQgPSBuZXcgTWFwPG51bWJlciwgbnVtYmVyPigpO1xuICBmb3IgKGNvbnN0IGMgb2YgY2lyY2xlcykge1xuICAgIGN1dE0gKz0gMDsgLy8gXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMwIFx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCBcdTA0NDNcdTA0MzZcdTA0MzUgXHUwNDQzXHUwNDQ3XHUwNDQyXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzFcdTA0M0VcdTA0NDBcdTA0MzUgXHUwNDQxXHUwNDQzXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDM5XG4gICAgaWYgKGMuciAqIDIgPCBob2xlTGltaXQpIHtcbiAgICAgIGhvbGVzQXJlYSArPSBNYXRoLlBJICogYy5yICoqIDI7XG4gICAgICBjb25zdCBkID0gcm91bmQxKGMuciAqIDIpO1xuICAgICAgaG9sZXNCeUQuc2V0KGQsIChob2xlc0J5RC5nZXQoZCkgPz8gMCkgKyAxKTtcbiAgICB9XG4gIH1cbiAgY29uc3QgaG9sZXMgPSBbLi4uaG9sZXNCeUQuZW50cmllcygpXS5tYXAoKFtkLCBuXSkgPT4gKHsgZCwgbiB9KSk7XG5cbiAgcmV0dXJuIHtcbiAgICBjdXRMZW5ndGhNOiByb3VuZDQoY3V0TSksXG4gICAgaG9sZXMsXG4gICAgYXJlYU0yOiByb3VuZDkob3V0ZXJBcmVhIC8gMWU2KSxcbiAgICBob2xlc0FyZWFNMjogcm91bmQ5KGhvbGVzQXJlYSAvIDFlNiksXG4gICAgYm91bmRzTW06IHsgdzogcm91bmQxKHcpLCBoOiByb3VuZDEoaCkgfSxcbiAgICBjb250b3VyczogbG9vcHMubGVuZ3RoICsgY2lyY2xlcy5sZW5ndGgsXG4gICAgcHJldmlldzoge1xuICAgICAgc2VnczogcHJldmlld1NlZ3MsXG4gICAgICBjaXJjbGVzOiBjaXJjbGVzLm1hcCgoYykgPT4gW2MuY3gsIGMuY3ksIGMucl0pLFxuICAgIH0sXG4gICAgY3V0b3V0cyxcbiAgfTtcbn1cblxuY29uc3Qgcm91bmQ0ID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMTAwMDApIC8gMTAwMDA7XG5jb25zdCByb3VuZDkgPSAoeDogbnVtYmVyKSA9PiBNYXRoLnJvdW5kKHggKiAxZTkpIC8gMWU5O1xuY29uc3Qgcm91bmQxID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMTApIC8gMTA7XG4iLCAiaW1wb3J0IGZzIGZyb20gXCJub2RlOmZzXCI7XG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCI7XG5pbXBvcnQgeyBCRU5EX1JBTkdFUywgdHlwZSBCZW5kUmFuZ2VQcmljZSwgdHlwZSBNYXRlcmlhbCwgdHlwZSBUYXJpZmZzIH0gZnJvbSBcIi4vdHlwZXNcIjtcbmltcG9ydCB7IGRlZmF1bHRUYXJpZmZzLCBkZWZhdWx0TWF0ZXJpYWxzLCBkZWZhdWx0U2hlZXQsIERFRkFVTFRfTU9ERUwgfSBmcm9tIFwiLi9kZWZhdWx0c1wiO1xuaW1wb3J0IHsgZW5jcnlwdFNlY3JldCwgZGVjcnlwdFNlY3JldCB9IGZyb20gXCIuL2NyeXB0b1wiO1xuaW1wb3J0IHsgU1REX0JFTkRfVEhJQ0tORVNTRVMsIFNURF9MRUdTLCBTVERfVEhJQ0tORVNTRVMgfSBmcm9tIFwiLi9jYWxjXCI7XG5cbi8vIFx1MDQ0MFx1MDQzNVx1MDQ0RFx1MDQzQVx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0MiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQzRVx1MDQzMlx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzQ1x1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCAoXHUwNDQyXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRCKVxuZXhwb3J0IHsgREVGQVVMVF9NT0RFTCB9O1xuXG4vKiogXHUwNDFDXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDMwIFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0N1x1MDQzMCwgXHUwNDNBXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDQzXHUwNDRFIFx1MDQzMlx1MDQzOFx1MDQzNFx1MDQzOFx1MDQ0MiBcdTA0MzhcdTA0M0RcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NDRcdTA0MzVcdTA0MzlcdTA0NDEgXHUwNDMyXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDNFIFx1MDQ0MFx1MDQzNVx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0MzAgKi9cbmV4cG9ydCBjb25zdCBLRVlfTUFTSyA9IFwiXHUyMDIyXHUyMDIyXHUyMDIyXHUyMDIyXHUyMDIyXHUyMDIyXHUyMDIyXHUyMDIyXCI7XG5cbi8qKiBcdTA0MTJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0NEYgXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDMwIFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzQTogMyBcdTIwMTQgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDM4IFx1MDQzRVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOSwgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQ0MywgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDM4IFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQ0MywgXHUwNDMyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwIFx1MDQzMiBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzUgKi9cbmV4cG9ydCBjb25zdCBTQ0hFTUFfVkVSU0lPTiA9IDM7XG5cbnR5cGUgUm93ID0gUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG5cbi8qKiBcdTA0MjFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzNcdTA0M0VcdTA0MzUgXHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDNFOiBudWxsL3VuZGVmaW5lZC9cdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwIFx1MjE5MiBOYU4gKE51bWJlcihudWxsKSA9PT0gMCBcdTA0M0RcdTA0MzUgXHUwNDM0XHUwNDNFXHUwNDNCXHUwNDM2XHUwNDNEXHUwNDNFIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0NVx1MDQzRVx1MDQzNFx1MDQzOFx1MDQ0Mlx1MDQ0QyBcdTA0M0FcdTA0MzBcdTA0M0EgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwKSAqL1xuZnVuY3Rpb24gdG9OdW0odjogdW5rbm93bik6IG51bWJlciB7XG4gIGlmICh0eXBlb2YgdiA9PT0gXCJudW1iZXJcIikgcmV0dXJuIHY7XG4gIGlmICh0eXBlb2YgdiA9PT0gXCJzdHJpbmdcIiAmJiB2LnRyaW0oKSAhPT0gXCJcIikgcmV0dXJuIE51bWJlcih2KTtcbiAgcmV0dXJuIE5hTjtcbn1cblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzOSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2OiBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0NEIgXHUwMEFCXHUwNDM0XHUwNDNFIFggLyBcdTA0NDFcdTA0MzJcdTA0NEJcdTA0NDhcdTA0MzVcdTAwQkIgKFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzMyBtYXhNbSwgXHUwNDQzIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDRGXHUwNDRGIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMCBsZWdNbSA9IFx1MjIxRS9udWxsKSAqL1xuZnVuY3Rpb24gaXNPbGRSYW5nZXMocm93czogdW5rbm93bltdLCBvbGRLZXk6IFwibWF4TW1cIiB8IFwibGVnTW1cIik6IGJvb2xlYW4ge1xuICBjb25zdCByZWNzID0gcm93cy5maWx0ZXIoKHIpOiByIGlzIFJvdyA9PiAhIXIgJiYgdHlwZW9mIHIgPT09IFwib2JqZWN0XCIpO1xuICBpZiAoIXJlY3MubGVuZ3RoKSByZXR1cm4gZmFsc2U7XG4gIGlmIChvbGRLZXkgPT09IFwibWF4TW1cIikgcmV0dXJuIHJlY3Muc29tZSgocikgPT4gXCJtYXhNbVwiIGluIHIpO1xuICAvLyBcdTA0NDMgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzOSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDIgXHUwNDMyXHUwNDQxXHUwNDM1XHUwNDMzXHUwNDM0XHUwNDMwIFx1MDQzN1x1MDQzMFx1MDQzQVx1MDQzMFx1MDQzRFx1MDQ0N1x1MDQzOFx1MDQzMlx1MDQzMFx1MDQzQlx1MDQ0MVx1MDQ0RiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0M0VcdTA0MzkgXHUwMEFCXHUwNDQxXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwMEJCIChJbmZpbml0eSBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDM4XHUwNDQxXHUwNDM4IFx1MDQzMiBKU09OIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQ0MVx1MDQ0RiBudWxsKTpcbiAgLy8gXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDRGXHUwNDRGIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMCBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDM1XHUwNDQ3XHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQzMCwgXHUwNDMwIFx1MDQzMlx1MDQ0MVx1MDQzNSBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0NEJcdTA0MzRcdTA0NDNcdTA0NDlcdTA0MzhcdTA0MzUgXHUyMDE0IFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0RVx1MDQ0OVx1MDQzOFx1MDQzNSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzVcdTA0NDdcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDMwID4gMFxuICBjb25zdCBsYXN0TGVnID0gcmVjc1tyZWNzLmxlbmd0aCAtIDFdLmxlZ01tO1xuICBpZiAoIShsYXN0TGVnID09IG51bGwgfHwgIU51bWJlci5pc0Zpbml0ZShOdW1iZXIobGFzdExlZykpKSkgcmV0dXJuIGZhbHNlO1xuICBsZXQgcHJldiA9IDA7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcmVjcy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICBjb25zdCB2ID0gdG9OdW0ocmVjc1tpXS5sZWdNbSk7XG4gICAgaWYgKCFOdW1iZXIuaXNGaW5pdGUodikgfHwgdiA8PSAwIHx8IHYgPD0gcHJldikgcmV0dXJuIGZhbHNlO1xuICAgIHByZXYgPSB2O1xuICB9XG4gIHJldHVybiB0cnVlO1xufVxuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQ0QiBcdTIxOTIgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0FcdTA0NDBcdTA0MzVcdTA0NDJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEL1x1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQzRVx1MDQzMiAoXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDNFXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDRGXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGKSAqL1xuZnVuY3Rpb24gZXhwYW5kT2xkUmFuZ2VzKFxuICByb3dzOiBSb3dbXSxcbiAgb2xkS2V5OiBcIm1heE1tXCIgfCBcImxlZ01tXCIsXG4gIG5ld0tleTogc3RyaW5nLFxuICB2YWx1ZUtleTogc3RyaW5nLFxuICBzdGFuZGFyZDogbnVtYmVyW10sXG4pOiBSb3dbXSB7XG4gIGNvbnN0IGxpbWl0cyA9IHJvd3MubWFwKChyKSA9PiAocltvbGRLZXldID09IG51bGwgPyBJbmZpbml0eSA6IE51bWJlcihyW29sZEtleV0pKSk7XG4gIGNvbnN0IGV4dHJhID0gbGltaXRzLmZpbHRlcigodikgPT4gTnVtYmVyLmlzRmluaXRlKHYpICYmIHYgPiAwKTtcbiAgY29uc3Qga2V5cyA9IFsuLi5uZXcgU2V0KFsuLi5zdGFuZGFyZCwgLi4uZXh0cmFdKV0uc29ydCgoYSwgYikgPT4gYSAtIGIpO1xuICBjb25zdCBvdXQ6IFJvd1tdID0gW107XG4gIGZvciAoY29uc3QgayBvZiBrZXlzKSB7XG4gICAgbGV0IHZhbHVlID0gdG9OdW0ocm93c1tyb3dzLmxlbmd0aCAtIDFdPy5bdmFsdWVLZXldKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJvd3MubGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChrIDw9IGxpbWl0c1tpXSkge1xuICAgICAgICB2YWx1ZSA9IHRvTnVtKHJvd3NbaV1bdmFsdWVLZXldKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChOdW1iZXIuaXNGaW5pdGUodmFsdWUpICYmIHZhbHVlID49IDApIG91dC5wdXNoKHsgW25ld0tleV06IGssIFt2YWx1ZUtleV06IHZhbHVlIH0pO1xuICB9XG4gIHJldHVybiBvdXQ7XG59XG5cbi8qKiBcdTA0MjJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NEIgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0NFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzMDogXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDRGXHUwNDM1XHUwNDNDIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzOCBcdTA0NDEgXHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDNDIFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0N1x1MDQzRVx1MDQzQyA+IDAsIFx1MDQ0MVx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQzNVx1MDQzQyBcdTA0M0ZcdTA0M0UgXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFLCBcdTA0MzRcdTA0NDNcdTA0MzFcdTA0M0JcdTA0MzggXHUwNDQzXHUwNDMxXHUwNDM4XHUwNDQwXHUwNDMwXHUwNDM1XHUwNDNDICovXG5mdW5jdGlvbiBub3JtYWxpemVFeGFjdFJvd3Mocm93czogdW5rbm93bltdIHwgdW5kZWZpbmVkLCBrZXk6IHN0cmluZywgdmFsdWVLZXk6IHN0cmluZyk6IFJvd1tdIHtcbiAgY29uc3Qgb3V0OiBSb3dbXSA9IFtdO1xuICBmb3IgKGNvbnN0IHIgb2YgQXJyYXkuaXNBcnJheShyb3dzKSA/IHJvd3MgOiBbXSkge1xuICAgIGlmICghciB8fCB0eXBlb2YgciAhPT0gXCJvYmplY3RcIikgY29udGludWU7XG4gICAgY29uc3QgcmVjID0gciBhcyBSb3c7XG4gICAgY29uc3QgayA9IHRvTnVtKHJlY1trZXldKTtcbiAgICBjb25zdCB2ID0gdG9OdW0ocmVjW3ZhbHVlS2V5XSk7XG4gICAgaWYgKE51bWJlci5pc0Zpbml0ZShrKSAmJiBrID4gMCAmJiBOdW1iZXIuaXNGaW5pdGUodikgJiYgdiA+PSAwKSB7XG4gICAgICBvdXQucHVzaCh7IFtrZXldOiBrLCBbdmFsdWVLZXldOiB2IH0pO1xuICAgIH1cbiAgfVxuICBvdXQuc29ydCgoYSwgYikgPT4gKGFba2V5XSBhcyBudW1iZXIpIC0gKGJba2V5XSBhcyBudW1iZXIpKTtcbiAgY29uc3Qgc2VlbiA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICByZXR1cm4gb3V0LmZpbHRlcigocikgPT4ge1xuICAgIGNvbnN0IGsgPSByW2tleV0gYXMgbnVtYmVyO1xuICAgIGlmIChzZWVuLmhhcyhrKSkgcmV0dXJuIGZhbHNlO1xuICAgIHNlZW4uYWRkKGspO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbn1cblxuLyoqIFx1MDQyMlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMC1cdTA0MzdcdTA0MzBcdTA0MzNcdTA0M0JcdTA0NDNcdTA0NDhcdTA0M0FcdTA0MzAgXHUwNDM4XHUwNDM3IFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzOSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NEI6IFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzMCBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQ0NSBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEL1x1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQzRVx1MDQzMiAqL1xuZnVuY3Rpb24gc2VlZFRhYmxlKHN0YW5kYXJkOiBudW1iZXJbXSwga2V5OiBzdHJpbmcsIHZhbHVlS2V5OiBzdHJpbmcsIHZhbHVlOiBudW1iZXIpOiBSb3dbXSB7XG4gIGNvbnN0IHYgPSB0b051bSh2YWx1ZSk7XG4gIGlmICghTnVtYmVyLmlzRmluaXRlKHYpIHx8IHYgPCAwKSByZXR1cm4gW107XG4gIHJldHVybiBzdGFuZGFyZC5tYXAoKGspID0+ICh7IFtrZXldOiBrLCBbdmFsdWVLZXldOiB2IH0pKTtcbn1cblxuLyoqIFx1MDQxRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM4XHUwNDM3IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQ0NSBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzVcdTA0M0E6IFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzVcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDNEXHUwNDM1XHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM4XHUwNDQ2XHUwNDMwXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQzQlx1MDQzRSwgXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1IG51bGwgKFx1MDQzMVx1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQ0RiBcdTIxOTIgXHUwNDM0XHUwNDM1XHUwNDQ0XHUwNDNFXHUwNDNCXHUwNDQyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCkgKi9cbmZ1bmN0aW9uIGZsYXRQcmljZSh2OiB1bmtub3duKTogbnVtYmVyIHwgbnVsbCB7XG4gIGNvbnN0IG4gPSB0b051bSh2KTtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZShuKSAmJiBuID49IDAgPyBuIDogbnVsbDtcbn1cblxuY29uc3Qgcm91bmRNID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMTAwKSAvIDEwMDtcblxuLyoqIFx1MDQyMlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTAwQUJcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzAgXHUyMTkyIFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNVx1MDBCQjogXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQ0QiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NEVcdTA0NDJcdTA0NDFcdTA0NEYsIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzOSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDIgXHUwNDNEXHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDNCXHUwNDM4XHUwNDM3XHUwNDQzXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGLCBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NEYgXHUyMTkyIFx1MDQzNFx1MDQzNVx1MDQ0NFx1MDQzRVx1MDQzQlx1MDQ0MiAqL1xuZnVuY3Rpb24gbWlncmF0ZVRhYmxlKFxuICBzdG9yZWQ6IHVua25vd24sXG4gIG9sZEtleTogXCJtYXhNbVwiIHwgXCJsZWdNbVwiLFxuICBuZXdLZXk6IHN0cmluZyxcbiAgdmFsdWVLZXk6IHN0cmluZyxcbiAgc3RhbmRhcmQ6IG51bWJlcltdLFxuICBmYWxsYmFjazogUm93W10sXG4pOiBSb3dbXSB7XG4gIGlmICghQXJyYXkuaXNBcnJheShzdG9yZWQpIHx8ICFzdG9yZWQubGVuZ3RoKSByZXR1cm4gbm9ybWFsaXplRXhhY3RSb3dzKGZhbGxiYWNrLCBuZXdLZXksIHZhbHVlS2V5KTtcbiAgY29uc3Qgcm93cyA9IGlzT2xkUmFuZ2VzKHN0b3JlZCwgb2xkS2V5KVxuICAgID8gZXhwYW5kT2xkUmFuZ2VzKHN0b3JlZCBhcyBSb3dbXSwgb2xkS2V5LCBuZXdLZXksIHZhbHVlS2V5LCBzdGFuZGFyZClcbiAgICA6IG5vcm1hbGl6ZUV4YWN0Um93cyhzdG9yZWQsIG5ld0tleSwgdmFsdWVLZXkpO1xuICByZXR1cm4gcm93cy5sZW5ndGggPyByb3dzIDogbm9ybWFsaXplRXhhY3RSb3dzKGZhbGxiYWNrLCBuZXdLZXksIHZhbHVlS2V5KTtcbn1cblxuLyoqXG4gKiBcdTA0MTNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzA6IFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzM1x1MDQzNFx1MDQzMCBcdTA0NDJcdTA0NDBcdTA0MzggXHUwNDQ0XHUwNDM4XHUwNDNBXHUwNDQxXHUwNDM4XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzAgKDQ5OSAvIDE1MDAgLyAzMDAwIFx1MDQzQ1x1MDQzQyksXG4gKiBcdTA0MzJcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NDBcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIFx1MjAxNCBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0NEYgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MDQ0Nlx1MDQzNVx1MDQzRCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMC5cbiAqL1xuZnVuY3Rpb24gbm9ybWFsaXplQmVuZFJhbmdlcyhyYXc6IHVua25vd24sIGRlZmF1bHRzOiBCZW5kUmFuZ2VQcmljZVtdKTogQmVuZFJhbmdlUHJpY2VbXSB7XG4gIGNvbnN0IHNyYyA9IEFycmF5LmlzQXJyYXkocmF3KSA/IHJhdyA6IFtdO1xuICBjb25zdCBkZWZCeUxpbWl0ID0gbmV3IE1hcChkZWZhdWx0cy5tYXAoKHIpID0+IFtyLm1heEhhbGZQZXJpbU1tLCByLnRpZXJzXSkpO1xuICByZXR1cm4gQkVORF9SQU5HRVMubWFwKCh7IG1heEhhbGZQZXJpbU1tIH0pID0+IHtcbiAgICBjb25zdCBoaXQgPSBzcmMuZmluZChcbiAgICAgIChyKSA9PlxuICAgICAgICByICYmXG4gICAgICAgIHR5cGVvZiByID09PSBcIm9iamVjdFwiICYmXG4gICAgICAgIE1hdGguYWJzKHRvTnVtKChyIGFzIFJvdykubWF4SGFsZlBlcmltTW0pIC0gbWF4SGFsZlBlcmltTW0pIDwgMWUtOSxcbiAgICApIGFzIHsgdGllcnM/OiB1bmtub3duIH0gfCB1bmRlZmluZWQ7XG4gICAgY29uc3QgZGVmVGllcnMgPSBkZWZCeUxpbWl0LmdldChtYXhIYWxmUGVyaW1NbSkgPz8gW107XG4gICAgY29uc3QgdGllcnMgPSBub3JtYWxpemVFeGFjdFJvd3MoXG4gICAgICBBcnJheS5pc0FycmF5KGhpdD8udGllcnMpID8gKGhpdCEudGllcnMgYXMgdW5rbm93bltdKSA6IFtdLFxuICAgICAgXCJ0aGlja25lc3NNbVwiLFxuICAgICAgXCJwcmljZUVhY2hcIixcbiAgICApO1xuICAgIHJldHVybiB7XG4gICAgICBtYXhIYWxmUGVyaW1NbSxcbiAgICAgIHRpZXJzOiAodGllcnMubGVuZ3RoID8gdGllcnMgOiBub3JtYWxpemVFeGFjdFJvd3MoZGVmVGllcnMgYXMgdW5rbm93biBhcyBSb3dbXSwgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlRWFjaFwiKSkgYXMgdW5rbm93biBhcyBCZW5kUmFuZ2VQcmljZVtcInRpZXJzXCJdLFxuICAgIH07XG4gIH0pO1xufVxuXG4vKiogXHUwNDE1XHUwNDQxXHUwNDQyXHUwNDRDIFx1MDQzQlx1MDQzOCBcdTA0MzIgXHUwNDNEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM5XHUwNDNBXHUwNDMwXHUwNDQ1IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzOSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDM4XHUwNDQ0XHUwNDNFXHUwNDMyIChzY2hlbWEgPCAzLCBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0NEIgXHUwMEFCXHUwNDM0XHUwNDNFL1x1MDQ0MVx1MDQzMlx1MDQ0Qlx1MDQ0OFx1MDQzNVx1MDBCQiwgXHUwNDNBXHUwNDNFXHUwNDREXHUwNDQ0XHUwNDQ0XHUwNDM4XHUwNDQ2XHUwNDM4XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCLCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzAgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNSkgKi9cbmZ1bmN0aW9uIGhhc0xlZ2FjeVRhcmlmZnMoczogUGFydGlhbDxTZXR0aW5ncz4gfCB1bmRlZmluZWQpOiBib29sZWFuIHtcbiAgaWYgKCFzPy50YXJpZmZzKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IHQgPSBzLnRhcmlmZnMgYXMgUGFydGlhbDxUYXJpZmZzPiAmIHtcbiAgICBjdXRUaGlja25lc3NLPzogdW5rbm93bltdO1xuICAgIHdlbGRMZWdLPzogdW5rbm93bltdO1xuICAgIGJlbmRQcmljZVRpZXJzPzogdW5rbm93bjtcbiAgICBiZW5kRWFjaD86IHVua25vd247XG4gIH07XG4gIGlmICh0LmN1dFRoaWNrbmVzc0s/Lmxlbmd0aCB8fCB0LndlbGRMZWdLPy5sZW5ndGgpIHJldHVybiB0cnVlO1xuICBpZiAoXCJiZW5kUHJpY2VUaWVyc1wiIGluIHQgfHwgXCJiZW5kRWFjaFwiIGluIHQpIHJldHVybiB0cnVlO1xuICBpZiAoIUFycmF5LmlzQXJyYXkodC5iZW5kUHJpY2VSYW5nZXMpIHx8ICF0LmJlbmRQcmljZVJhbmdlcy5sZW5ndGgpIHJldHVybiB0cnVlO1xuICBjb25zdCByb3dzID0gKHY6IHVua25vd24pOiBSb3dbXSA9PiAoQXJyYXkuaXNBcnJheSh2KSA/ICh2IGFzIFJvd1tdKSA6IFtdKTtcbiAgY29uc3QgaGFzTWF4TW0gPSAodjogdW5rbm93bikgPT5cbiAgICByb3dzKHYpLnNvbWUoKHIpID0+IHIgJiYgdHlwZW9mIHIgPT09IFwib2JqZWN0XCIgJiYgXCJtYXhNbVwiIGluIHIpO1xuICBpZiAoaGFzTWF4TW0odC5nYXBCeVRoaWNrbmVzcykgfHwgaGFzTWF4TW0odC5jdXRQcmljZVRpZXJzKSkgcmV0dXJuIHRydWU7XG4gIGlmIChyb3dzKHQud2VsZFByaWNlVGllcnMpLnNvbWUoKHIpID0+IHIgJiYgdHlwZW9mIHIgPT09IFwib2JqZWN0XCIgJiYgKFwibGVnTW1cIiBpbiByIHx8IFwibWF4TW1cIiBpbiByKSkpIHtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuICBmb3IgKGNvbnN0IG0gb2Ygcy5tYXRlcmlhbHMgPz8gW10pIHtcbiAgICBpZiAoaGFzTWF4TW0obS5wcmljZVRpZXJzKSkgcmV0dXJuIHRydWU7XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG4vKipcbiAqIFx1MDQxQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQ0QjogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgKFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzNSBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0NEIgXHUyMTkyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NEIpLFxuICogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCAoXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDRGIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MzhcdTA0MzcgXHUwNDNFXHUwNDMxXHUwNDQ5XHUwNDM4XHUwNDQ1IFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0NFx1MDQzRVx1MDQzMikgXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0NDZcdTA0MzVcdTA0M0QgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzVcbiAqIChcdTA0NDFcdTA0MzJcdTA0M0VcdTA0NEYsIFx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDQ1IFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzQSBcdTIwMTQgXHUwNDNBXHUwNDNFXHUwNDNGXHUwNDM4XHUwNDRGIFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQzNVx1MDQzOSBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NEIgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4KS5cbiAqL1xuZnVuY3Rpb24gbWlncmF0ZU1hdGVyaWFscyhtYXRlcmlhbHM6IE1hdGVyaWFsW10sIHRhcmlmZnM6IFRhcmlmZnMsIHByZXZTY2hlbWE6IG51bWJlcik6IE1hdGVyaWFsW10ge1xuICBjb25zdCBmYWxsYmFja1BpZXJjZSA9IGZsYXRQcmljZSh0YXJpZmZzLnBpZXJjZUVhY2gpID8/IDEwO1xuICBjb25zdCBnbG9iYWxXZWxkID0gbm9ybWFsaXplRXhhY3RSb3dzKFxuICAgIHRhcmlmZnMud2VsZFByaWNlVGllcnMgYXMgdW5rbm93biBhcyBSb3dbXSxcbiAgICBcInRoaWNrbmVzc01tXCIsXG4gICAgXCJwcmljZVBlck1ldGVyXCIsXG4gICk7XG4gIGNvbnN0IGlzTmV3Rm9ybWF0ID0gcHJldlNjaGVtYSA+PSBTQ0hFTUFfVkVSU0lPTjtcbiAgcmV0dXJuIChBcnJheS5pc0FycmF5KG1hdGVyaWFscykgPyBtYXRlcmlhbHMgOiBbXSlcbiAgICAuZmlsdGVyKChtKSA9PiBtICYmIHR5cGVvZiBtID09PSBcIm9iamVjdFwiKVxuICAgIC5tYXAoKG0pID0+IHtcbiAgICAgIGNvbnN0IHJhdyA9IG0gYXMgTWF0ZXJpYWwgJiB7IHdlbGRQcmljZVRpZXJzPzogdW5rbm93bjsgcGllcmNlRWFjaD86IHVua25vd24gfTtcbiAgICAgIGNvbnN0IG93blBpZXJjZSA9IGZsYXRQcmljZShyYXcucGllcmNlRWFjaCk7XG4gICAgICBjb25zdCBwaWVyY2VFYWNoID0gb3duUGllcmNlICE9PSBudWxsID8gb3duUGllcmNlIDogZmFsbGJhY2tQaWVyY2U7XG4gICAgICBjb25zdCBvd25XZWxkID0gaXNOZXdGb3JtYXRcbiAgICAgICAgPyBub3JtYWxpemVFeGFjdFJvd3MoXG4gICAgICAgICAgICBBcnJheS5pc0FycmF5KHJhdy53ZWxkUHJpY2VUaWVycykgPyByYXcud2VsZFByaWNlVGllcnMgOiBbXSxcbiAgICAgICAgICAgIFwidGhpY2tuZXNzTW1cIixcbiAgICAgICAgICAgIFwicHJpY2VQZXJNZXRlclwiLFxuICAgICAgICAgIClcbiAgICAgICAgOiBbXTtcbiAgICAgIGNvbnN0IHdlbGRSb3dzID0gKG93bldlbGQubGVuZ3RoID8gb3duV2VsZCA6IGdsb2JhbFdlbGQpIGFzIHVua25vd24gYXMgTWF0ZXJpYWxbXCJ3ZWxkUHJpY2VUaWVyc1wiXTtcbiAgICAgIGNvbnN0IGJhc2U6IE1hdGVyaWFsID0geyAuLi5tLCBwaWVyY2VFYWNoLCB3ZWxkUHJpY2VUaWVyczogd2VsZFJvd3MgPyBbLi4ud2VsZFJvd3NdIDogW10gfTtcbiAgICAgIGlmICghbS5wcmljZVRpZXJzPy5sZW5ndGgpIHJldHVybiBiYXNlO1xuICAgICAgY29uc3QgdGllcnNSYXcgPSBtLnByaWNlVGllcnMgYXMgdW5rbm93biBhcyBSb3dbXTtcbiAgICAgIGNvbnN0IHJvd3MgPSBpc09sZFJhbmdlcyh0aWVyc1JhdywgXCJtYXhNbVwiKVxuICAgICAgICA/IGV4cGFuZE9sZFJhbmdlcyh0aWVyc1JhdywgXCJtYXhNbVwiLCBcInRoaWNrbmVzc01tXCIsIFwicHJpY2VQZXJUb25cIiwgU1REX1RISUNLTkVTU0VTKVxuICAgICAgICA6IG5vcm1hbGl6ZUV4YWN0Um93cyh0aWVyc1JhdywgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlUGVyVG9uXCIpO1xuICAgICAgaWYgKCFyb3dzLmxlbmd0aCkge1xuICAgICAgICBjb25zdCB7IHByaWNlVGllcnM6IF9kcm9wLCAuLi5yZXN0IH0gPSBiYXNlO1xuICAgICAgICByZXR1cm4gcmVzdDtcbiAgICAgIH1cbiAgICAgIC8vIFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzMCBcdTA0MzggXHUwNDQyXHUwNDMwIFx1MDQzNlx1MDQzNSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQ0NSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0QgXHUyMDE0IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0M0RcdTA0MzUgXHUwNDNEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwLCBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzBcbiAgICAgIGNvbnN0IHByaWNlcyA9IHJvd3MubWFwKChyKSA9PiBOdW1iZXIoci5wcmljZVBlclRvbikpO1xuICAgICAgaWYgKHByaWNlcy5ldmVyeSgocCkgPT4gcCA9PT0gcHJpY2VzWzBdKSkge1xuICAgICAgICBjb25zdCB7IHByaWNlVGllcnM6IF9kcm9wLCAuLi5yZXN0IH0gPSBiYXNlO1xuICAgICAgICByZXR1cm4geyAuLi5yZXN0LCBwcmljZVBlclRvbjogcHJpY2VzWzBdIH07XG4gICAgICB9XG4gICAgICByZXR1cm4geyAuLi5iYXNlLCBwcmljZVRpZXJzOiByb3dzIGFzIHVua25vd24gYXMgTWF0ZXJpYWxbXCJwcmljZVRpZXJzXCJdIH07XG4gICAgfSk7XG59XG5cbi8qKiBcdTA0MjVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0M0JcdTA0MzhcdTA0NDlcdTA0MzUgXHUyMDE0IEpTT04tXHUwNDQ0XHUwNDMwXHUwNDM5XHUwNDNCIFx1MDQzMiB1c2VyRGF0YSAoXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzRFx1MDQzMFx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0M0NcdTA0M0VcdTA0MzRcdTA0NDNcdTA0M0JcdTA0MzVcdTA0MzksIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0OVx1MDQzNSBcdTA0NDFcdTA0MzFcdTA0M0VcdTA0NDBcdTA0M0FcdTA0MzAgLmV4ZSkgKi9cbmV4cG9ydCB0eXBlIERiID0gc3RyaW5nO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNldHRpbmdzIHtcbiAgYXBpS2V5OiBzdHJpbmc7XG4gIG1vZGVsOiBzdHJpbmc7XG4gIC8qKiBcdTA0MTJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0MzhcdTA0NEYgXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDMwIFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0NFx1MDQzRVx1MDQzMjogMyBcdTIwMTQgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDM4IFx1MDQzRVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOSwgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDM4IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQ0MywgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDM4IFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQ0MywgXHUwNDMyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwIFx1MDQzMiBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzUgKi9cbiAgc2NoZW1hPzogbnVtYmVyO1xuICB0YXJpZmZzOiBUYXJpZmZzO1xuICBtYXRlcmlhbHM6IE1hdGVyaWFsW107XG4gIC8qKiBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyIFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgKi9cbiAgc2hlZXQ6IHsgdzogbnVtYmVyOyBoOiBudW1iZXI7IGtlcmY6IG51bWJlciB9O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIENhbGN1bGF0aW9uIHtcbiAgaWQ6IHN0cmluZztcbiAgdGl0bGU6IHN0cmluZztcbiAgc3RhdHVzOiBcImRyYWZ0XCIgfCBcInJlYWR5XCI7XG4gIGNyZWF0ZWRBdDogc3RyaW5nO1xuICB0b3RhbDogbnVtYmVyO1xuICBxdHk6IG51bWJlcjtcbiAgcGF5bG9hZDogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgU3RvcmUge1xuICBzZXR0aW5ncz86IFNldHRpbmdzO1xuICBoaXN0b3J5OiBDYWxjdWxhdGlvbltdO1xufVxuXG5mdW5jdGlvbiBsb2FkKGZpbGU6IERiKTogU3RvcmUge1xuICB0cnkge1xuICAgIHJldHVybiB7IGhpc3Rvcnk6IFtdLCAuLi4oSlNPTi5wYXJzZShmcy5yZWFkRmlsZVN5bmMoZmlsZSwgXCJ1dGY4XCIpKSBhcyBPbWl0PFN0b3JlLCBcImhpc3RvcnlcIj4gJiBQYXJ0aWFsPFN0b3JlPikgfTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHsgaGlzdG9yeTogW10gfTtcbiAgfVxufVxuXG5mdW5jdGlvbiBwZXJzaXN0KGZpbGU6IERiLCBzdG9yZTogU3RvcmUpOiB2b2lkIHtcbiAgZnMubWtkaXJTeW5jKHBhdGguZGlybmFtZShmaWxlKSwgeyByZWN1cnNpdmU6IHRydWUgfSk7XG4gIGZzLndyaXRlRmlsZVN5bmMoZmlsZSwgSlNPTi5zdHJpbmdpZnkoc3RvcmUsIG51bGwsIDEpLCBcInV0ZjhcIik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVTY2hlbWEoZGI6IERiKTogdm9pZCB7XG4gIHBlcnNpc3QoZGIsIGxvYWQoZGIpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFNldHRpbmdzKGRiOiBEYiwgb3B0cz86IHsgbWFza0tleT86IGJvb2xlYW4gfSk6IFNldHRpbmdzIHtcbiAgY29uc3QgZCA9IGRlZmF1bHRUYXJpZmZzKCk7XG4gIGNvbnN0IHM6IFBhcnRpYWw8U2V0dGluZ3M+ID1cbiAgICBsb2FkKGRiKS5zZXR0aW5ncyA/PyB7XG4gICAgICBhcGlLZXk6IFwiXCIsXG4gICAgICBtb2RlbDogREVGQVVMVF9NT0RFTCxcbiAgICAgIHRhcmlmZnM6IGQsXG4gICAgICBtYXRlcmlhbHM6IGRlZmF1bHRNYXRlcmlhbHMoKSxcbiAgICAgIHNoZWV0OiBkZWZhdWx0U2hlZXQoKSxcbiAgICB9O1xuICBjb25zdCBwcmV2U2NoZW1hID0gdHlwZW9mIHMuc2NoZW1hID09PSBcIm51bWJlclwiID8gcy5zY2hlbWEgOiAwO1xuICBjb25zdCB0YXJpZmZzID0gbWlncmF0ZVRhcmlmZnMocy50YXJpZmZzLCBkLCBwcmV2U2NoZW1hKTtcbiAgY29uc3QgZnVsbDogU2V0dGluZ3MgPSB7XG4gICAgLi4uKHMgYXMgU2V0dGluZ3MpLFxuICAgIC8vIFx1MDQ0N1x1MDQ0Mlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0MzRcdTA0MzAgXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDMyXHUwNDQwXHUwNDMwXHUwNDQ5XHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQ0QiBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDMwIChzY2hlbWEgMylcbiAgICBzY2hlbWE6IFNDSEVNQV9WRVJTSU9OLFxuICAgIC8vIFx1MDQzQ1x1MDQzRVx1MDQzNFx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0MzdcdTA0MzBcdTA0NDRcdTA0MzhcdTA0M0FcdTA0NDFcdTA0MzhcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzA6IFx1MDQzMlx1MDQ0Qlx1MDQzMVx1MDQzRVx1MDQ0MCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEUgXHUwNDNEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDM1XHUwNDNEXG4gICAgbW9kZWw6IERFRkFVTFRfTU9ERUwsXG4gICAgc2hlZXQ6IHMuc2hlZXQgPz8gZGVmYXVsdFNoZWV0KCksXG4gICAgdGFyaWZmcyxcbiAgICBtYXRlcmlhbHM6IG1pZ3JhdGVNYXRlcmlhbHMocy5tYXRlcmlhbHMgPz8gZGVmYXVsdE1hdGVyaWFscygpLCB0YXJpZmZzLCBwcmV2U2NoZW1hKSxcbiAgfTtcbiAgZnVsbC5hcGlLZXkgPSBkZWNyeXB0U2VjcmV0KGZ1bGwuYXBpS2V5KTtcbiAgaWYgKG9wdHM/Lm1hc2tLZXkgJiYgZnVsbC5hcGlLZXkpIGZ1bGwuYXBpS2V5ID0gS0VZX01BU0s7XG4gIHJldHVybiBmdWxsO1xufVxuXG4vKipcbiAqIFx1MDQxQ1x1MDQzOFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzhcdTA0NDRcdTA0M0VcdTA0MzIgXHUwNDM0XHUwNDNFIHNjaGVtYSAzOlxuICogLSBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0NEJcdTA0MzUgXHUwNDNBXHUwNDNFXHUwNDREXHUwNDQ0XHUwNDQ0XHUwNDM4XHUwNDQ2XHUwNDM4XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCIChcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzAgXHUwMEQ3aywgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwIFx1MDBEN2spIFx1MDQzOCBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0NEIgXHUwMEFCXHUwNDM0XHUwNDNFL1x1MDQ0MVx1MDQzMlx1MDQ0Qlx1MDQ0OFx1MDQzNVx1MDBCQiBcdTIxOTIgXHUwNDNGXHUwNDQwXHUwNDRGXHUwNDNDXHUwNDRCXHUwNDM1IFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDMwXHUwNDNDO1xuICogLSBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzA6IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNSAoYmVuZFByaWNlVGllcnMpIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIChiZW5kRWFjaCkgXHUyMTkyIFx1MDQ0Mlx1MDQ0MFx1MDQzOCBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0MzBcbiAqICAgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDQzXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDQwXHUwNDMwLCBcdTA0MzJcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NDBcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIFx1MjAxNCBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNTogXHUwNDMxXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTAwRDcxLCBcdTAwRDcyLCBcdTAwRDczIFx1MDQzNFx1MDQzQlx1MDQ0RiA1MDBcdTIwMTMxNTAwIFx1MDQzOCA+MTUwMCBcdTA0M0NcdTA0M0M7XG4gKiAgIFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDNCXHUwNDMwXHUwNDM0XHUwNDRCXHUwNDMyXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDRCIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCAoMVx1MjAyNjggXHUwNDNDXHUwNDNDKTtcbiAqIC0gXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwOiBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzBcdTA0NEYgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MDQzRlx1MDQzRSBcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDJcdTA0NDMgKGxlZ01tKSBcdTIxOTIgXHUwNDQyXHUwNDMwIFx1MDQzNlx1MDQzNSBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNSBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzAgKFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQzQlx1MDQzMCBcdTA0MzggXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQ0MVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQ0Rlx1MDQ0RVx1MDQ0Mlx1MDQ0MVx1MDQ0Rik7XG4gKiAtIFx1MDQzRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzOCBcdTA0M0VcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzkgKGN1dC9iZW5kL3dlbGQvemluYykgXHUwNDNGXHUwNDNFIFx1MDQ0M1x1MDQzQ1x1MDQzRVx1MDQzQlx1MDQ0N1x1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RSAwICUsIFx1MDQzMVx1MDQzOFx1MDQ0Mlx1MDQ0Qlx1MDQzNS9cdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzhcdTA0NDZcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzUgXHUyMTkyIDAuXG4gKi9cbmZ1bmN0aW9uIG1pZ3JhdGVUYXJpZmZzKHN0b3JlZDogUGFydGlhbDxUYXJpZmZzPiB8IHVuZGVmaW5lZCwgZDogVGFyaWZmcywgcHJldlNjaGVtYSA9IDApOiBUYXJpZmZzIHtcbiAgY29uc3QgaXNOZXdGb3JtYXQgPSBwcmV2U2NoZW1hID49IFNDSEVNQV9WRVJTSU9OO1xuICBjb25zdCBvbGQgPSAoc3RvcmVkID8/IHt9KSBhcyBQYXJ0aWFsPFRhcmlmZnM+ICYge1xuICAgIGN1dFRoaWNrbmVzc0s/OiB7IG1heE1tOiBudW1iZXI7IGs6IG51bWJlciB9W107XG4gICAgd2VsZExlZ0s/OiB7IGxlZ01tOiBudW1iZXI7IGs6IG51bWJlciB9W107XG4gICAgYmVuZFByaWNlVGllcnM/OiB1bmtub3duO1xuICAgIGJlbmRFYWNoPzogdW5rbm93bjtcbiAgfTtcblxuICAvLyAtLS0gXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwIFx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0MzdcdTA0M0VcdTA0NDA6IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzNSBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0NEIvXHUwNDNBXHUwNDNFXHUwNDREXHUwNDQ0XHUwNDQ0XHUwNDM4XHUwNDQ2XHUwNDM4XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDRCIFx1MjE5MiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0FcdTA0NDBcdTA0MzVcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDRCXG4gIGxldCBjdXRSYXc6IHVua25vd24gPSBvbGQuY3V0UHJpY2VUaWVycztcbiAgaWYgKCghQXJyYXkuaXNBcnJheShjdXRSYXcpIHx8ICFjdXRSYXcubGVuZ3RoKSAmJiBvbGQuY3V0VGhpY2tuZXNzSz8ubGVuZ3RoKSB7XG4gICAgY3V0UmF3ID0gb2xkLmN1dFRoaWNrbmVzc0subWFwKChyKSA9PiAoe1xuICAgICAgbWF4TW06IHIubWF4TW0sXG4gICAgICBwcmljZVBlck1ldGVyOiByb3VuZE0oci5rICogKHN0b3JlZD8uY3V0UGVyTWV0ZXIgPz8gZC5jdXRQZXJNZXRlcikpLFxuICAgIH0pKTtcbiAgfVxuICBjb25zdCBjdXRGbGF0ID0gZmxhdFByaWNlKHN0b3JlZD8uY3V0UGVyTWV0ZXIpO1xuICBjb25zdCBjdXRGYWxsYmFjayA9XG4gICAgY3V0RmxhdCAhPT0gbnVsbFxuICAgICAgPyBzZWVkVGFibGUoU1REX1RISUNLTkVTU0VTLCBcInRoaWNrbmVzc01tXCIsIFwicHJpY2VQZXJNZXRlclwiLCBjdXRGbGF0KVxuICAgICAgOiAoZC5jdXRQcmljZVRpZXJzIGFzIHVua25vd24gYXMgUm93W10pO1xuICBjb25zdCBjdXRQcmljZVRpZXJzID0gbWlncmF0ZVRhYmxlKFxuICAgIGN1dFJhdyxcbiAgICBcIm1heE1tXCIsXG4gICAgXCJ0aGlja25lc3NNbVwiLFxuICAgIFwicHJpY2VQZXJNZXRlclwiLFxuICAgIFNURF9USElDS05FU1NFUyxcbiAgICBjdXRGYWxsYmFjayxcbiAgKTtcbiAgY29uc3QgZ2FwQnlUaGlja25lc3MgPSBtaWdyYXRlVGFibGUoXG4gICAgc3RvcmVkPy5nYXBCeVRoaWNrbmVzcyxcbiAgICBcIm1heE1tXCIsXG4gICAgXCJ0aGlja25lc3NNbVwiLFxuICAgIFwiZ2FwTW1cIixcbiAgICBTVERfVEhJQ0tORVNTRVMsXG4gICAgZC5nYXBCeVRoaWNrbmVzcyBhcyB1bmtub3duIGFzIFJvd1tdLFxuICApO1xuXG4gIC8vIC0tLSBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzA6IFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAoXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzAgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDRGLCBcdTA0M0VcdTA0MzFcdTA0NDlcdTA0MzBcdTA0NEYgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MjAxNCBcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0RcdTA0MzBcdTA0NEYpXG4gIGxldCB3ZWxkUmF3OiB1bmtub3duID0gb2xkLndlbGRQcmljZVRpZXJzO1xuICBpZiAoKCFBcnJheS5pc0FycmF5KHdlbGRSYXcpIHx8ICF3ZWxkUmF3Lmxlbmd0aCkgJiYgb2xkLndlbGRMZWdLPy5sZW5ndGgpIHtcbiAgICB3ZWxkUmF3ID0gb2xkLndlbGRMZWdLLm1hcCgocikgPT4gKHtcbiAgICAgIGxlZ01tOiByLmxlZ01tLFxuICAgICAgcHJpY2VQZXJNZXRlcjogcm91bmRNKHIuayAqIChzdG9yZWQ/LndlbGRQZXJNZXRlciA/PyBkLndlbGRQZXJNZXRlcikpLFxuICAgIH0pKTtcbiAgfVxuICBjb25zdCB3ZWxkRmxhdCA9IGZsYXRQcmljZShzdG9yZWQ/LndlbGRQZXJNZXRlcik7XG4gIGNvbnN0IHdlbGRGYWxsYmFjayA9XG4gICAgd2VsZEZsYXQgIT09IG51bGxcbiAgICAgID8gc2VlZFRhYmxlKFNURF9USElDS05FU1NFUywgXCJ0aGlja25lc3NNbVwiLCBcInByaWNlUGVyTWV0ZXJcIiwgd2VsZEZsYXQpXG4gICAgICA6IChkLndlbGRQcmljZVRpZXJzIGFzIHVua25vd24gYXMgUm93W10pO1xuICBsZXQgd2VsZFByaWNlVGllcnM6IFJvd1tdO1xuICBpZiAoaXNOZXdGb3JtYXQpIHtcbiAgICBjb25zdCByb3dzID0gbm9ybWFsaXplRXhhY3RSb3dzKFxuICAgICAgQXJyYXkuaXNBcnJheSh3ZWxkUmF3KSA/IHdlbGRSYXcgOiB1bmRlZmluZWQsXG4gICAgICBcInRoaWNrbmVzc01tXCIsXG4gICAgICBcInByaWNlUGVyTWV0ZXJcIixcbiAgICApO1xuICAgIHdlbGRQcmljZVRpZXJzID0gcm93cy5sZW5ndGhcbiAgICAgID8gcm93c1xuICAgICAgOiBub3JtYWxpemVFeGFjdFJvd3Mod2VsZEZhbGxiYWNrLCBcInRoaWNrbmVzc01tXCIsIFwicHJpY2VQZXJNZXRlclwiKTtcbiAgfSBlbHNlIGlmICghQXJyYXkuaXNBcnJheSh3ZWxkUmF3KSB8fCAhd2VsZFJhdy5sZW5ndGgpIHtcbiAgICB3ZWxkUHJpY2VUaWVycyA9IG5vcm1hbGl6ZUV4YWN0Um93cyh3ZWxkRmFsbGJhY2ssIFwidGhpY2tuZXNzTW1cIiwgXCJwcmljZVBlck1ldGVyXCIpO1xuICB9IGVsc2Uge1xuICAgIGNvbnN0IHJhd1Jvd3MgPSB3ZWxkUmF3IGFzIFJvd1tdO1xuICAgIGNvbnN0IGFzTGVnUm93cyA9XG4gICAgICBwcmV2U2NoZW1hID09PSAyXG4gICAgICAgID8gbm9ybWFsaXplRXhhY3RSb3dzKHJhd1Jvd3MsIFwibGVnTW1cIiwgXCJwcmljZVBlck1ldGVyXCIpXG4gICAgICAgIDogaXNPbGRSYW5nZXMocmF3Um93cywgXCJsZWdNbVwiKVxuICAgICAgICAgID8gZXhwYW5kT2xkUmFuZ2VzKHJhd1Jvd3MsIFwibGVnTW1cIiwgXCJsZWdNbVwiLCBcInByaWNlUGVyTWV0ZXJcIiwgU1REX0xFR1MpXG4gICAgICAgICAgOiBub3JtYWxpemVFeGFjdFJvd3MocmF3Um93cywgXCJsZWdNbVwiLCBcInByaWNlUGVyTWV0ZXJcIik7XG4gICAgY29uc3QgbWFwcGVkID0gbm9ybWFsaXplRXhhY3RSb3dzKFxuICAgICAgYXNMZWdSb3dzLm1hcCgocikgPT4gKHsgdGhpY2tuZXNzTW06IHIubGVnTW0sIHByaWNlUGVyTWV0ZXI6IHIucHJpY2VQZXJNZXRlciB9KSksXG4gICAgICBcInRoaWNrbmVzc01tXCIsXG4gICAgICBcInByaWNlUGVyTWV0ZXJcIixcbiAgICApO1xuICAgIHdlbGRQcmljZVRpZXJzID0gbWFwcGVkLmxlbmd0aFxuICAgICAgPyBtYXBwZWRcbiAgICAgIDogbm9ybWFsaXplRXhhY3RSb3dzKGQud2VsZFByaWNlVGllcnMsIFwidGhpY2tuZXNzTW1cIiwgXCJwcmljZVBlck1ldGVyXCIpO1xuICB9XG5cbiAgLy8gLS0tIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMDogXHUwNDQyXHUwNDQwXHUwNDM4IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzAsIFx1MDQzMiBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0M0MgXHUwNDQxXHUwNDMyXHUwNDNFXHUwNDRGIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0NDZcdTA0MzVcdTA0M0QgXHUwNDNGXHUwNDNFIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzNVxuICBjb25zdCBkZWZhdWx0QmVuZCA9IG5vcm1hbGl6ZUJlbmRSYW5nZXMoZC5iZW5kUHJpY2VSYW5nZXMsIGQuYmVuZFByaWNlUmFuZ2VzKTtcbiAgbGV0IGJlbmRQcmljZVJhbmdlczogQmVuZFJhbmdlUHJpY2VbXTtcbiAgaWYgKGlzTmV3Rm9ybWF0KSB7XG4gICAgYmVuZFByaWNlUmFuZ2VzID0gbm9ybWFsaXplQmVuZFJhbmdlcyhzdG9yZWQ/LmJlbmRQcmljZVJhbmdlcywgZGVmYXVsdEJlbmQpO1xuICB9IGVsc2Uge1xuICAgIGNvbnN0IG9sZFRpZXJzUmF3ID1cbiAgICAgIEFycmF5LmlzQXJyYXkob2xkLmJlbmRQcmljZVRpZXJzKSAmJiBvbGQuYmVuZFByaWNlVGllcnMubGVuZ3RoXG4gICAgICAgID8gKG9sZC5iZW5kUHJpY2VUaWVycyBhcyBSb3dbXSlcbiAgICAgICAgOiBbXTtcbiAgICBsZXQgYmFzZVJvd3M6IFJvd1tdID0gW107XG4gICAgaWYgKG9sZFRpZXJzUmF3Lmxlbmd0aCkge1xuICAgICAgYmFzZVJvd3MgPSBvbGRUaWVyc1Jhdy5zb21lKChyKSA9PiByICYmIHR5cGVvZiByID09PSBcIm9iamVjdFwiICYmIFwibWF4TW1cIiBpbiByKVxuICAgICAgICA/IG5vcm1hbGl6ZUV4YWN0Um93cyhcbiAgICAgICAgICAgIGV4cGFuZE9sZFJhbmdlcyhvbGRUaWVyc1JhdywgXCJtYXhNbVwiLCBcInRoaWNrbmVzc01tXCIsIFwicHJpY2VFYWNoXCIsIFNURF9USElDS05FU1NFUyksXG4gICAgICAgICAgICBcInRoaWNrbmVzc01tXCIsXG4gICAgICAgICAgICBcInByaWNlRWFjaFwiLFxuICAgICAgICAgIClcbiAgICAgICAgOiBub3JtYWxpemVFeGFjdFJvd3Mob2xkVGllcnNSYXcsIFwidGhpY2tuZXNzTW1cIiwgXCJwcmljZUVhY2hcIik7XG4gICAgfVxuICAgIGlmICghYmFzZVJvd3MubGVuZ3RoKSB7XG4gICAgICBjb25zdCBmbGF0ID0gZmxhdFByaWNlKG9sZC5iZW5kRWFjaCk7XG4gICAgICBpZiAoZmxhdCAhPT0gbnVsbCkge1xuICAgICAgICBiYXNlUm93cyA9IG5vcm1hbGl6ZUV4YWN0Um93cyhcbiAgICAgICAgICBzZWVkVGFibGUoU1REX0JFTkRfVEhJQ0tORVNTRVMsIFwidGhpY2tuZXNzTW1cIiwgXCJwcmljZUVhY2hcIiwgZmxhdCksXG4gICAgICAgICAgXCJ0aGlja25lc3NNbVwiLFxuICAgICAgICAgIFwicHJpY2VFYWNoXCIsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfVxuICAgIGJlbmRQcmljZVJhbmdlcyA9IGJhc2VSb3dzLmxlbmd0aFxuICAgICAgPyBCRU5EX1JBTkdFUy5tYXAoKHIsIGkpID0+ICh7XG4gICAgICAgICAgbWF4SGFsZlBlcmltTW06IHIubWF4SGFsZlBlcmltTW0sXG4gICAgICAgICAgdGllcnM6IGJhc2VSb3dzLm1hcCgodCkgPT4gKHtcbiAgICAgICAgICAgIHRoaWNrbmVzc01tOiBOdW1iZXIodC50aGlja25lc3NNbSksXG4gICAgICAgICAgICBwcmljZUVhY2g6IHJvdW5kTShOdW1iZXIodC5wcmljZUVhY2gpICogKGkgKyAxKSksXG4gICAgICAgICAgfSkpLFxuICAgICAgICB9KSlcbiAgICAgIDogZGVmYXVsdEJlbmQ7XG4gIH1cblxuICBjb25zdCBtYXJrdXAgPSAodjogdW5rbm93bikgPT4ge1xuICAgIGNvbnN0IG4gPSB0b051bSh2KTtcbiAgICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKG4pICYmIG4gPj0gMCA/IG4gOiAwO1xuICB9O1xuXG4gIGNvbnN0IG91dDogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPSB7XG4gICAgLi4uZCxcbiAgICAuLi5zdG9yZWQsXG4gICAgd2FzdGVSYXRlOiBmbGF0UHJpY2Uoc3RvcmVkPy53YXN0ZVJhdGUpID8/IGQud2FzdGVSYXRlLFxuICAgIHppbmNQZXJUb246IGZsYXRQcmljZShzdG9yZWQ/LnppbmNQZXJUb24pID8/IGQuemluY1BlclRvbixcbiAgICBjdXRQZXJNZXRlcjogY3V0RmxhdCA/PyBkLmN1dFBlck1ldGVyLFxuICAgIHdlbGRQZXJNZXRlcjogd2VsZEZsYXQgPz8gZC53ZWxkUGVyTWV0ZXIsXG4gICAgcGllcmNlRWFjaDogZmxhdFByaWNlKHN0b3JlZD8ucGllcmNlRWFjaCkgPz8gZC5waWVyY2VFYWNoLFxuICAgIG1hcmt1cFBjdDogbWFya3VwKHN0b3JlZD8ubWFya3VwUGN0KSxcbiAgICBjdXRNYXJrdXBQY3Q6IG1hcmt1cChzdG9yZWQ/LmN1dE1hcmt1cFBjdCksXG4gICAgYmVuZE1hcmt1cFBjdDogbWFya3VwKHN0b3JlZD8uYmVuZE1hcmt1cFBjdCksXG4gICAgd2VsZE1hcmt1cFBjdDogbWFya3VwKHN0b3JlZD8ud2VsZE1hcmt1cFBjdCksXG4gICAgemluY01hcmt1cFBjdDogbWFya3VwKHN0b3JlZD8uemluY01hcmt1cFBjdCksXG4gICAgZ2FwQnlUaGlja25lc3MsXG4gICAgY3V0UHJpY2VUaWVycyxcbiAgICBiZW5kUHJpY2VSYW5nZXMsXG4gICAgd2VsZFByaWNlVGllcnMsXG4gIH07XG4gIGRlbGV0ZSBvdXQuY3V0VGhpY2tuZXNzSztcbiAgZGVsZXRlIG91dC53ZWxkTGVnSztcbiAgZGVsZXRlIG91dC5iZW5kUHJpY2VUaWVycztcbiAgZGVsZXRlIG91dC5iZW5kRWFjaDtcbiAgcmV0dXJuIG91dCBhcyB1bmtub3duIGFzIFRhcmlmZnM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlU2V0dGluZ3MoZGI6IERiLCBzOiBTZXR0aW5ncyk6IHZvaWQge1xuICBjb25zdCBzdG9yZWQ6IFNldHRpbmdzID1cbiAgICBzLmFwaUtleSA9PT0gS0VZX01BU0tcbiAgICAgID8geyAuLi5zLCBhcGlLZXk6IGdldFNldHRpbmdzKGRiKS5hcGlLZXkgfSAvLyBcdTA0M0NcdTA0MzBcdTA0NDFcdTA0M0FcdTA0MzAgXHUyMDE0IFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0NyBcdTA0M0RcdTA0MzUgXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDMwXHUwNDM1XHUwNDNDXG4gICAgICA6IHM7XG4gIC8vIHNjaGVtYSAzIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzOFx1MDQzQywgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQzXHUwNDM2XHUwNDM1IFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzAgKFx1MDQzOFx1MDQzNyBnZXRTZXR0aW5ncykgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzMiBcdTA0M0RcdTA0MzhcdTA0NDUgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQ0NSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0MzVcdTA0Mzk7XG4gIC8vIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzNSBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0M0RcdTA0NEJcdTA0MzUsIFx1MDQ0MVx1MDQzRVx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQ1MVx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0RcdTA0MzBcdTA0M0ZcdTA0NDBcdTA0NEZcdTA0M0NcdTA0NDNcdTA0NEUsIFx1MDQzRFx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0NcdTA0MzVcdTA0NDdcdTA0MzBcdTA0MzVcdTA0M0MgXHUyMDE0IFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0NDNcdTA0NEVcdTA0NDlcdTA0MzVcdTA0M0MgXHUwNDQ3XHUwNDQyXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM4IFx1MDQzRVx1MDQzRFx1MDQzOCBcdTA0M0NcdTA0MzhcdTA0MzNcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NEVcdTA0NDJcbiAgY29uc3QgbmV4dFNjaGVtYSA9XG4gICAgc3RvcmVkLnNjaGVtYSA9PT0gU0NIRU1BX1ZFUlNJT04gfHwgKHN0b3JlZC5zY2hlbWEgPT0gbnVsbCAmJiAhaGFzTGVnYWN5VGFyaWZmcyhzdG9yZWQpKVxuICAgICAgPyBTQ0hFTUFfVkVSU0lPTlxuICAgICAgOiBzdG9yZWQuc2NoZW1hO1xuICBjb25zdCBvdXQ6IFNldHRpbmdzID0ge1xuICAgIC4uLnN0b3JlZCxcbiAgICBzY2hlbWE6IG5leHRTY2hlbWEsXG4gICAgbW9kZWw6IERFRkFVTFRfTU9ERUwsXG4gICAgYXBpS2V5OiBzdG9yZWQuYXBpS2V5ID8gZW5jcnlwdFNlY3JldChzdG9yZWQuYXBpS2V5KSA6IFwiXCIsXG4gIH07XG4gIGNvbnN0IHN0b3JlID0gbG9hZChkYik7XG4gIHN0b3JlLnNldHRpbmdzID0gb3V0O1xuICBwZXJzaXN0KGRiLCBzdG9yZSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBsaXN0SGlzdG9yeShkYjogRGIpOiBDYWxjdWxhdGlvbltdIHtcbiAgcmV0dXJuIGxvYWQoZGIpLmhpc3Rvcnk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlQ2FsY3VsYXRpb24oZGI6IERiLCBjOiBDYWxjdWxhdGlvbik6IHZvaWQge1xuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xuICBzdG9yZS5oaXN0b3J5LnB1c2goYyk7XG4gIHBlcnNpc3QoZGIsIHN0b3JlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHVwZGF0ZUNhbGN1bGF0aW9uKGRiOiBEYiwgYzogQ2FsY3VsYXRpb24pOiB2b2lkIHtcbiAgY29uc3Qgc3RvcmUgPSBsb2FkKGRiKTtcbiAgc3RvcmUuaGlzdG9yeSA9IHN0b3JlLmhpc3RvcnkubWFwKCh4KSA9PiAoeC5pZCA9PT0gYy5pZCA/IGMgOiB4KSk7XG4gIHBlcnNpc3QoZGIsIHN0b3JlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRlbGV0ZUNhbGN1bGF0aW9uKGRiOiBEYiwgaWQ6IHN0cmluZyk6IHZvaWQge1xuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xuICBzdG9yZS5oaXN0b3J5ID0gc3RvcmUuaGlzdG9yeS5maWx0ZXIoKHgpID0+IHguaWQgIT09IGlkKTtcbiAgcGVyc2lzdChkYiwgc3RvcmUpO1xufVxuIiwgImV4cG9ydCB0eXBlIE9wZXJhdGlvbktleSA9IFwiY3V0XCIgfCBcImJlbmRcIiB8IFwid2VsZFwiIHwgXCJ6aW5jXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgTWF0ZXJpYWwge1xuICBpZDogc3RyaW5nO1xuICBuYW1lOiBzdHJpbmc7XG4gIC8qKiBcdTA0M0FcdTA0MzMvXHUwNDNDXHUwMEIzICovXG4gIGRlbnNpdHk6IG51bWJlcjtcbiAgLyoqIFx1MjBCRCBcdTA0MzdcdTA0MzAgXHUwNDQyXHUwNDNFXHUwNDNEXHUwNDNEXHUwNDQzIFx1MjAxNCBcdTA0MzFcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIChcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggcHJpY2VUaWVycyBcdTA0M0RcdTA0MzUgXHUwNDM3XHUwNDMwXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDRCKSAqL1xuICBwcmljZVBlclRvbjogbnVtYmVyO1xuICAvKiogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzN1x1MDQzMCBcdTA0NDJcdTA0M0VcdTA0M0RcdTA0M0RcdTA0NDMgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0Q7IFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0M0RcdTA0MzUgXHUwNDM3XHUwNDMwXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDRCIFx1MjAxNCBwcmljZVBlclRvbiAqL1xuICBwcmljZVRpZXJzPzogUHJpY2VUaWVyW107XG4gIG5vWmluYzogYm9vbGVhbjtcbiAgLyoqIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDMwIChcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzgpIFx1MDQzQlx1MDQzMFx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDREXHUwNDQyXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQzMCwgXHUyMEJEL1x1MDQ0OFx1MDQ0MjsgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzRFx1MDQzNSBcdTA0MzdcdTA0MzBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0MzAgXHUyMDE0IHRhcmlmZnMucGllcmNlRWFjaCAqL1xuICBwaWVyY2VFYWNoPzogbnVtYmVyO1xuICAvKiogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDNDIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0NERcdTA0NDJcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwOyBcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDNEXHUwNDM1IFx1MDQzN1x1MDQzMFx1MDQzNFx1MDQzMFx1MDQzRFx1MDQzMCBcdTIwMTQgXHUwNDNFXHUwNDMxXHUwNDQ5XHUwNDMwXHUwNDRGIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0MzhcdTA0MzcgXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDM4XHUwNDQ0XHUwNDNFXHUwNDMyICovXG4gIHdlbGRQcmljZVRpZXJzPzogV2VsZFByaWNlVGllcltdO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEdhcENvZWZmIHtcbiAgLyoqIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzAsIFx1MDQzQ1x1MDQzQyAqL1xuICB0aGlja25lc3NNbTogbnVtYmVyO1xuICBnYXBNbTogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFByaWNlVGllciB7XG4gIC8qKiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwLCBcdTA0M0NcdTA0M0MgKi9cbiAgdGhpY2tuZXNzTW06IG51bWJlcjtcbiAgcHJpY2VQZXJUb246IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDdXRQcmljZVRpZXIge1xuICAvKiogXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDMwIFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMCwgXHUwNDNDXHUwNDNDICovXG4gIHRoaWNrbmVzc01tOiBudW1iZXI7XG4gIC8qKiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0M0MgKi9cbiAgcHJpY2VQZXJNZXRlcjogbnVtYmVyO1xufVxuXG4vKiogXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDMzXHUwNDM4XHUwNDMxIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0M0FcdTA0NDBcdTA0MzVcdTA0NDJcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDRCIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAqL1xuZXhwb3J0IGludGVyZmFjZSBCZW5kUHJpY2VUaWVyIHtcbiAgLyoqIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzAsIFx1MDQzQ1x1MDQzQyAqL1xuICB0aGlja25lc3NNbTogbnVtYmVyO1xuICAvKiogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDMzXHUwNDM4XHUwNDMxICovXG4gIHByaWNlRWFjaDogbnVtYmVyO1xufVxuXG4vKiogXHUwNDE0XHUwNDM4XHUwNDMwXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDNEIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzMCBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzggKFx1MDQ0OFx1MDQzOFx1MDQ0MFx1MDQzOFx1MDQzRFx1MDQzMCArIFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQ0Mlx1MDQzMCk6IFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDQ2XHUwNDM1XHUwNDNEIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzBcdTA0M0MgKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmVuZFJhbmdlUHJpY2Uge1xuICAvKiogXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ1XHUwNDNEXHUwNDRGXHUwNDRGIFx1MDQzM1x1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzAgXHUwNDMyXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFLCBcdTA0M0NcdTA0M0MgKi9cbiAgbWF4SGFsZlBlcmltTW06IG51bWJlcjtcbiAgLyoqIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzM1x1MDQzOFx1MDQzMSBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAqL1xuICB0aWVyczogQmVuZFByaWNlVGllcltdO1xufVxuXG4vKiogXHUwNDI0XHUwNDM4XHUwNDNBXHUwNDQxXHUwNDM4XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQ0QiBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzAgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzODogXHUwNDM0XHUwNDNFIDQ5OSwgNTAwXHUyMDEzMTUwMCwgXHUwNDQxXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1IDE1MDAgXHUwNDM0XHUwNDNFIDMwMDAgXHUwNDNDXHUwNDNDICovXG5leHBvcnQgY29uc3QgQkVORF9SQU5HRVM6IHsgbWF4SGFsZlBlcmltTW06IG51bWJlcjsgbGFiZWw6IHN0cmluZyB9W10gPSBbXG4gIHsgbWF4SGFsZlBlcmltTW06IDQ5OSwgbGFiZWw6IFwiXHUwNDM0XHUwNDNFIDQ5OSBcdTA0M0NcdTA0M0NcIiB9LFxuICB7IG1heEhhbGZQZXJpbU1tOiAxNTAwLCBsYWJlbDogXCI1MDBcdTIwMTMxNTAwIFx1MDQzQ1x1MDQzQ1wiIH0sXG4gIHsgbWF4SGFsZlBlcmltTW06IDMwMDAsIGxhYmVsOiBcIlx1MDQ0MVx1MDQzMlx1MDQ0Qlx1MDQ0OFx1MDQzNSAxNTAwIFx1MDQzNFx1MDQzRSAzMDAwIFx1MDQzQ1x1MDQzQ1wiIH0sXG5dO1xuXG5leHBvcnQgaW50ZXJmYWNlIFdlbGRQcmljZVRpZXIge1xuICAvKiogXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDMwIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCwgXHUwNDNDXHUwNDNDICovXG4gIHRoaWNrbmVzc01tOiBudW1iZXI7XG4gIC8qKiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0M0MgKi9cbiAgcHJpY2VQZXJNZXRlcjogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFRhcmlmZnMge1xuICB3YXN0ZVJhdGU6IG51bWJlcjtcbiAgLyoqIFx1MDQzMVx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0MzNcdTA0MzhcdTA0MzEgKFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBmYWxsYmFjayBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNFXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDRDIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQ0NSBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzhcdTA0M0FcdTA0M0VcdTA0MzIgXHUwNDMxXHUwNDM1XHUwNDM3IGJlbmRQcmljZVJhbmdlcykgKi9cbiAgYmVuZEVhY2g/OiBudW1iZXI7XG4gIC8qKiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0MzNcdTA0MzhcdTA0MzEgXHUwNDNGXHUwNDNFIFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQzMFx1MDQzQyBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0MzAgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4ICovXG4gIGJlbmRQcmljZVJhbmdlczogQmVuZFJhbmdlUHJpY2VbXTtcbiAgemluY1BlclRvbjogbnVtYmVyO1xuICAvKiogXHUwNDM4XHUwNDQyXHUwNDNFXHUwNDMzXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDRGIFx1MDQzRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0NDFcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NEIsICUgKi9cbiAgbWFya3VwUGN0OiBudW1iZXI7XG4gIC8qKiBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0MzAgXHUwNDNFXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4IFx1MDBBQlx1MDQxQlx1MDQzMFx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzBcdTAwQkIsICUgXHUyMDE0IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0Rlx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0EgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDQzIFx1MDQzOCBcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzUgKi9cbiAgY3V0TWFya3VwUGN0OiBudW1iZXI7XG4gIC8qKiBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0MzAgXHUwNDNFXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4IFx1MDBBQlx1MDQxM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMFx1MDBCQiwgJSAqL1xuICBiZW5kTWFya3VwUGN0OiBudW1iZXI7XG4gIC8qKiBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0MzAgXHUwNDNFXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4IFx1MDBBQlx1MDQyMVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzMFx1MDBCQiwgJSAqL1xuICB3ZWxkTWFya3VwUGN0OiBudW1iZXI7XG4gIC8qKiBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0MzAgXHUwNDNFXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4IFx1MDBBQlx1MDQyNlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzNVx1MDBCQiwgJSAqL1xuICB6aW5jTWFya3VwUGN0OiBudW1iZXI7XG4gIC8qKiBcdTIwQkQgXHUwNDM3XHUwNDMwIFx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzRCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0M0VcdTA0M0IgKFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQ0MykgXHUwNDNCXHUwNDMwXHUwNDM3XHUwNDM1XHUwNDQwXHUwNDMwIFx1MjAxNCBcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0NDFcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwLCBcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDQzIFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQlx1MDQzMCBcdTA0M0RcdTA0MzUgXHUwNDM3XHUwNDMwXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDMwIFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQ0RiAqL1xuICBwaWVyY2VFYWNoOiBudW1iZXI7XG4gIC8qKiBcdTA0MzdcdTA0MzBcdTA0MzdcdTA0M0VcdTA0NDAgXHUwNDNDXHUwNDM1XHUwNDM2XHUwNDM0XHUwNDQzIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0Rlx1MDQzQ1x1MDQzOCBcdTA0M0RcdTA0MzAgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDM1IFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwICovXG4gIGdhcEJ5VGhpY2tuZXNzOiBHYXBDb2VmZltdO1xuICAvKiogXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDNDIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgKFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDMwIFx1MjAxNCBjdXRQZXJNZXRlcikgKi9cbiAgY3V0UHJpY2VUaWVyczogQ3V0UHJpY2VUaWVyW107XG4gIC8qKiBcdTA0MzFcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDNDIChmYWxsYmFjaykgKi9cbiAgY3V0UGVyTWV0ZXI6IG51bWJlcjtcbiAgLyoqIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzQyBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAoXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQzMCBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzAgXHUyMDE0IHdlbGRQZXJNZXRlcikgKi9cbiAgd2VsZFByaWNlVGllcnM6IFdlbGRQcmljZVRpZXJbXTtcbiAgLyoqIFx1MDQzMVx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MjBCRC9cdTA0M0MgKGZhbGxiYWNrKSAqL1xuICB3ZWxkUGVyTWV0ZXI6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBXZWxkIHtcbiAgbGVuZ3RoTTogbnVtYmVyO1xuICAvKiogXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MDQ0OFx1MDQzMlx1MDQzMCBcdTA0MzhcdTA0MzcgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDQ1IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzOFx1MDQzQVx1MDQzRVx1MDQzMi9QREY7IFx1MDQzRFx1MDQzMCBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NDMgXHUwNDNEXHUwNDM1IFx1MDQzMlx1MDQzQlx1MDQzOFx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTIwMTQgXHUwNDNFXHUwNDNEXHUwNDMwIFx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQ1MVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAqL1xuICBsZWdNbT86IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBTbWV0YUlucHV0IHtcbiAgY3V0TGVuZ3RoTTogbnVtYmVyO1xuICBob2xlczogeyBkOiBudW1iZXI7IG46IG51bWJlciB9W107XG4gIGFyZWFNMjogbnVtYmVyO1xuICBob2xlc0FyZWFNMjogbnVtYmVyO1xuICAvKiogXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDQzXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDQyXHUwNDQwIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCAoXHUwNDQ4XHUwNDM4XHUwNDQwXHUwNDM4XHUwNDNEXHUwNDMwICsgXHUwNDMyXHUwNDRCXHUwNDQxXHUwNDNFXHUwNDQyXHUwNDMwIFx1MDQzRlx1MDQzRSBEWEYgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzMlx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzRFx1MDQ0M1x1MDQ0RSksIFx1MDQzQ1x1MDQzQyBcdTIwMTQgXHUwNDNGXHUwNDNFIFx1MDQzRFx1MDQzNVx1MDQzQ1x1MDQ0MyBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM4ICovXG4gIGhhbGZQZXJpbU1tOiBudW1iZXI7XG4gIHRoaWNrbmVzc01tOiBudW1iZXI7XG4gIGJlbmRzOiBudW1iZXI7XG4gIHdlbGRzOiBXZWxkW107XG4gIG1hdGVyaWFsOiBNYXRlcmlhbCB8IG51bGw7XG4gIHF0eTogbnVtYmVyO1xuICBvcGVyYXRpb25zOiBPcGVyYXRpb25LZXlbXTtcbiAgLyoqIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQiBcdTA0MzdcdTA0MzBcdTA0M0FcdTA0MzBcdTA0MzdcdTA0NDdcdTA0MzhcdTA0M0FcdTA0MzAgKFx1MDQzNFx1MDQzMFx1MDQzMlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzNSkgXHUyMDE0IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMCBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzAgXHUwNDM4XHUwNDQxXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3XHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGICovXG4gIGN1c3RvbWVyTWV0YWw6IGJvb2xlYW47XG4gIC8qKiBcdTA0NDdcdTA0MzhcdTA0NDFcdTA0M0JcdTA0M0UgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDMyIChcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0VcdTA0M0EpIFx1MDQzQlx1MDQzMFx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzMCAqL1xuICBwaWVyY2luZ3M6IG51bWJlcjtcbiAgLyoqIFx1MDQ0OFx1MDQ0Mlx1MDQ0M1x1MDQzQSBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzVcdTA0MzkgXHUwNDMyIFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzNTsgMCA9IFx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQzQVx1MDQzQlx1MDQzMFx1MDQzNFx1MDQzQVx1MDQzMCBcdTA0M0RcdTA0MzUgXHUwNDM3XHUwNDMwXHUwNDM0XHUwNDMwXHUwNDNEXHUwNDMwICovXG4gIHBhcnRzUGVyU2hlZXQ6IG51bWJlcjtcbiAgLyoqIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzQ1x1MDQzNVx1MDQ0MCBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzAgXHUwNDMyIFx1MDQzQ1x1MDQzQyAqL1xuICBzaGVldDogeyB3OiBudW1iZXI7IGg6IG51bWJlciB9IHwgbnVsbDtcbiAgLyoqIFx1MDQzMlx1MDQzNVx1MDQ0MSBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzggXHUwNDMyXHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDNEXHUwNDQzXHUwNDRFIChcdTA0M0FcdTA0M0VcdTA0MzNcdTA0MzRcdTA0MzAgRFhGIFx1MDQzRFx1MDQzNVx1MDQ0MiwgXHUwNDMwIFx1MDQzMlx1MDQzNVx1MDQ0MSBcdTA0M0RcdTA0NDNcdTA0MzZcdTA0MzVcdTA0M0QgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMC9cdTA0NDZcdTA0MzhcdTA0M0RcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEYpICovXG4gIG1hbnVhbFdlaWdodEtnPzogbnVtYmVyIHwgbnVsbDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBTbWV0YVJvdyB7XG4gIGtleTogT3BlcmF0aW9uS2V5IHwgXCJtZXRhbFwiO1xuICBsYWJlbDogc3RyaW5nO1xuICBhbW91bnQ6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBNZXRhbEluZm8ge1xuICBzaGVldHM6IG51bWJlcjtcbiAgcGFydHNQZXJTaGVldDogbnVtYmVyO1xuICBzaGVldFdlaWdodEtnOiBudW1iZXI7XG4gIHNoZWV0Q29zdDogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNtZXRhUmVzdWx0IHtcbiAgcm93czogU21ldGFSb3dbXTtcbiAgdG90YWw6IG51bWJlcjtcbiAgdW5pdFRvdGFsOiBudW1iZXI7XG4gIHdlaWdodEtnOiBudW1iZXI7XG4gIG1ldGFsSW5mbzogTWV0YWxJbmZvIHwgbnVsbDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBEeGZHZW9tZXRyeSB7XG4gIGN1dExlbmd0aE06IG51bWJlcjtcbiAgaG9sZXM6IHsgZDogbnVtYmVyOyBuOiBudW1iZXIgfVtdO1xuICBhcmVhTTI6IG51bWJlcjtcbiAgaG9sZXNBcmVhTTI6IG51bWJlcjtcbiAgYm91bmRzTW06IHsgdzogbnVtYmVyOyBoOiBudW1iZXIgfTtcbiAgLyoqIFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQzQlx1MDQzRSBcdTA0MzdcdTA0MzBcdTA0M0NcdTA0M0FcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NEJcdTA0NDUgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDMyID0gXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDMyIChcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0VcdTA0M0EpIFx1MDQzQlx1MDQzMFx1MDQzN1x1MDQzNVx1MDQ0MFx1MDQzMCAqL1xuICBjb250b3VyczogbnVtYmVyO1xuICBwcmV2aWV3OiB7XG4gICAgc2VnczogbnVtYmVyW11bXTtcbiAgICBjaXJjbGVzOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl1bXTtcbiAgfTtcbiAgLyoqIFx1MDQzMlx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzRFx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzdcdTA0MzBcdTA0M0NcdTA0M0FcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NEJcdTA0MzUgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDRCIFx1MjAxNCBcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzggXHUwNDM4IFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQ0QiAoXHUwNDMyXHUwNDRCXHUwNDQ3XHUwNDQyXHUwNDM1XHUwNDNEXHUwNDRCIFx1MDQzOFx1MDQzNyBcdTA0MzJcdTA0MzVcdTA0NDFcdTA0MzAsIFx1MDQzNFx1MDQzRVx1MDQzMVx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTA0M0EgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDQzKSAqL1xuICBjdXRvdXRzOiB7IGFyZWFNMjogbnVtYmVyOyB3TW06IG51bWJlcjsgaE1tOiBudW1iZXIgfVtdO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIERyYXdpbmdEYXRhIHtcbiAgYmVuZHM6IG51bWJlcjtcbiAgd2VsZHM6IFdlbGRbXTtcbn1cblxuZXhwb3J0IGNvbnN0IHJvdW5kMiA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoKHggKyBOdW1iZXIuRVBTSUxPTikgKiAxMDApIC8gMTAwO1xuIiwgImltcG9ydCB0eXBlIHsgTWF0ZXJpYWwsIFRhcmlmZnMsIFdlbGRQcmljZVRpZXIgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG4vKiogXHUwNDFDXHUwNDNFXHUwNDM0XHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQxOFx1MDQxOCBcdTA0M0ZcdTA0M0UgXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFIChcdTA0MzFcdTA0NEJcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzBcdTA0NEYsIFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDM1XHUwNDM2XHUwNDM4KSAqL1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfTU9ERUwgPSBcImdwdC02LWx1bmFcIjtcblxuLyoqIFx1MDQxNFx1MDQzNVx1MDQ0NFx1MDQzRVx1MDQzQlx1MDQ0Mlx1MDQzRFx1MDQzMFx1MDQ0RiAoXHUwNDQxXHUwNDM4XHUwNDNEXHUwNDQyXHUwNDM1XHUwNDQyXHUwNDM4XHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGKSBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDQ2XHUwNDM1XHUwNDNEIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDNDIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwIFx1MjAxNCBcdTA0M0VcdTA0MzFcdTA0NDlcdTA0MzBcdTA0NEYgXHUwNDM4IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0NEJcdTA0NDUgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDNFXHUwNDMyICovXG5mdW5jdGlvbiBkZWZhdWx0V2VsZFRpZXJzKCk6IFdlbGRQcmljZVRpZXJbXSB7XG4gIHJldHVybiBbXG4gICAgeyB0aGlja25lc3NNbTogMSwgcHJpY2VQZXJNZXRlcjogNTAwIH0sXG4gICAgeyB0aGlja25lc3NNbTogMS41LCBwcmljZVBlck1ldGVyOiA1MjAgfSxcbiAgICB7IHRoaWNrbmVzc01tOiAyLCBwcmljZVBlck1ldGVyOiA1NjAgfSxcbiAgICB7IHRoaWNrbmVzc01tOiAzLCBwcmljZVBlck1ldGVyOiA2NDAgfSxcbiAgICB7IHRoaWNrbmVzc01tOiA0LCBwcmljZVBlck1ldGVyOiA4MDAgfSxcbiAgICB7IHRoaWNrbmVzc01tOiA1LCBwcmljZVBlck1ldGVyOiAxMDQwIH0sXG4gICAgeyB0aGlja25lc3NNbTogNiwgcHJpY2VQZXJNZXRlcjogMTM2MCB9LFxuICAgIHsgdGhpY2tuZXNzTW06IDgsIHByaWNlUGVyTWV0ZXI6IDE2MDAgfSxcbiAgICB7IHRoaWNrbmVzc01tOiAxMCwgcHJpY2VQZXJNZXRlcjogMTkwMCB9LFxuICAgIHsgdGhpY2tuZXNzTW06IDEyLCBwcmljZVBlck1ldGVyOiAyMjAwIH0sXG4gICAgeyB0aGlja25lc3NNbTogMTYsIHByaWNlUGVyTWV0ZXI6IDI3MDAgfSxcbiAgICB7IHRoaWNrbmVzc01tOiAyMCwgcHJpY2VQZXJNZXRlcjogMzIwMCB9LFxuICBdO1xufVxuXG4vKipcbiAqIFx1MDQyMVx1MDQzOFx1MDQzRFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzNSBcdTA0MzRcdTA0MzVcdTA0NDRcdTA0M0VcdTA0M0JcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDM4XHUwNDQ0XHUwNDRCIChcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDBcdTA0NEIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NENcdTA0MzdcdTA0M0VcdTA0MzJcdTA0MzBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0NEYsIFx1MDQzRFx1MDQzNSBcdTA0NDBcdTA0MzBcdTA0MzFcdTA0M0VcdTA0NDdcdTA0MzhcdTA0MzkgXHUwNDNGXHUwNDQwXHUwNDMwXHUwNDM5XHUwNDQxKSxcbiAqIFx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0RVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0MzIgXHUwNDNEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM5XHUwNDNBXHUwNDMwXHUwNDQ1LiBcdTA0MjBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzAgXHUwNDM4IFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzMCBcdTA0MzdcdTA0MzBcdTA0MzRcdTA0MzBcdTA0M0RcdTA0NEIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0QgKFx1MDQzQ1x1MDQzQyksXG4gKiBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzAgXHUyMDE0IFx1MDQzRlx1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NDMgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4LiBcdTA0MURcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0MzggXHUwNDNFXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM5IFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgMCAlLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZGVmYXVsdFRhcmlmZnMoKTogVGFyaWZmcyB7XG4gIHJldHVybiB7XG4gICAgd2FzdGVSYXRlOiAwLjE1LFxuICAgIGJlbmRQcmljZVJhbmdlczogW1xuICAgICAge1xuICAgICAgICBtYXhIYWxmUGVyaW1NbTogNDk5LFxuICAgICAgICB0aWVyczogW1xuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDEsIHByaWNlRWFjaDogMjUgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiAxLjUsIHByaWNlRWFjaDogMjggfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiAyLCBwcmljZUVhY2g6IDMwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogMywgcHJpY2VFYWNoOiA0MCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDQsIHByaWNlRWFjaDogNTAgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiA1LCBwcmljZUVhY2g6IDYwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogNiwgcHJpY2VFYWNoOiA3MCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDgsIHByaWNlRWFjaDogOTAgfSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIG1heEhhbGZQZXJpbU1tOiAxNTAwLFxuICAgICAgICB0aWVyczogW1xuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDEsIHByaWNlRWFjaDogNTAgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiAxLjUsIHByaWNlRWFjaDogNTYgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiAyLCBwcmljZUVhY2g6IDYwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogMywgcHJpY2VFYWNoOiA4MCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDQsIHByaWNlRWFjaDogMTAwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogNSwgcHJpY2VFYWNoOiAxMjAgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiA2LCBwcmljZUVhY2g6IDE0MCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDgsIHByaWNlRWFjaDogMTgwIH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBtYXhIYWxmUGVyaW1NbTogMzAwMCxcbiAgICAgICAgdGllcnM6IFtcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiAxLCBwcmljZUVhY2g6IDc1IH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogMS41LCBwcmljZUVhY2g6IDg0IH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogMiwgcHJpY2VFYWNoOiA5MCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDMsIHByaWNlRWFjaDogMTIwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogNCwgcHJpY2VFYWNoOiAxNTAgfSxcbiAgICAgICAgICB7IHRoaWNrbmVzc01tOiA1LCBwcmljZUVhY2g6IDE4MCB9LFxuICAgICAgICAgIHsgdGhpY2tuZXNzTW06IDYsIHByaWNlRWFjaDogMjEwIH0sXG4gICAgICAgICAgeyB0aGlja25lc3NNbTogOCwgcHJpY2VFYWNoOiAyNzAgfSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgXSxcbiAgICB6aW5jUGVyVG9uOiAzNjAwMCxcbiAgICBtYXJrdXBQY3Q6IDAsXG4gICAgY3V0TWFya3VwUGN0OiAwLFxuICAgIGJlbmRNYXJrdXBQY3Q6IDAsXG4gICAgd2VsZE1hcmt1cFBjdDogMCxcbiAgICB6aW5jTWFya3VwUGN0OiAwLFxuICAgIHBpZXJjZUVhY2g6IDEwLFxuICAgIGdhcEJ5VGhpY2tuZXNzOiBbXG4gICAgICB7IHRoaWNrbmVzc01tOiAxLCBnYXBNbTogMyB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMS41LCBnYXBNbTogMyB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMiwgZ2FwTW06IDMgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDMsIGdhcE1tOiA1IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiA0LCBnYXBNbTogNSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogNSwgZ2FwTW06IDUgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDYsIGdhcE1tOiA1IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiA4LCBnYXBNbTogNiB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMTAsIGdhcE1tOiA2IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAxMiwgZ2FwTW06IDYgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDE2LCBnYXBNbTogOCB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMjAsIGdhcE1tOiA4IH0sXG4gICAgXSxcbiAgICBjdXRQZXJNZXRlcjogMzUsXG4gICAgY3V0UHJpY2VUaWVyczogW1xuICAgICAgeyB0aGlja25lc3NNbTogMSwgcHJpY2VQZXJNZXRlcjogMjggfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDEuNSwgcHJpY2VQZXJNZXRlcjogMjggfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDIsIHByaWNlUGVyTWV0ZXI6IDI4IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAzLCBwcmljZVBlck1ldGVyOiAzNSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogNCwgcHJpY2VQZXJNZXRlcjogMzUgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDUsIHByaWNlUGVyTWV0ZXI6IDM1IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiA2LCBwcmljZVBlck1ldGVyOiAzNSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogOCwgcHJpY2VQZXJNZXRlcjogNDkgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDEwLCBwcmljZVBlck1ldGVyOiA0OSB9LFxuICAgICAgeyB0aGlja25lc3NNbTogMTIsIHByaWNlUGVyTWV0ZXI6IDQ5IH0sXG4gICAgICB7IHRoaWNrbmVzc01tOiAxNiwgcHJpY2VQZXJNZXRlcjogNzAgfSxcbiAgICAgIHsgdGhpY2tuZXNzTW06IDIwLCBwcmljZVBlck1ldGVyOiA3MCB9LFxuICAgIF0sXG4gICAgd2VsZFBlck1ldGVyOiA4MDAsXG4gICAgd2VsZFByaWNlVGllcnM6IGRlZmF1bHRXZWxkVGllcnMoKSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRlZmF1bHRNYXRlcmlhbHMoKTogTWF0ZXJpYWxbXSB7XG4gIHJldHVybiBbXG4gICAge1xuICAgICAgaWQ6IFwic3QzXCIsXG4gICAgICBuYW1lOiBcIlx1MDQyMVx1MDQ0MjMgKFx1MDQ0N1x1MDQ1MVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQ0RilcIixcbiAgICAgIGRlbnNpdHk6IDc4NTAsXG4gICAgICBwcmljZVBlclRvbjogNzUwMDAsXG4gICAgICBwcmljZVRpZXJzOiBbXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDEsIHByaWNlUGVyVG9uOiA4MDAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiAxLjUsIHByaWNlUGVyVG9uOiA4MDAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiAyLCBwcmljZVBlclRvbjogODAwMDAgfSxcbiAgICAgICAgeyB0aGlja25lc3NNbTogMywgcHJpY2VQZXJUb246IDc1MDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDQsIHByaWNlUGVyVG9uOiA3NTAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiA1LCBwcmljZVBlclRvbjogNzIwMDAgfSxcbiAgICAgICAgeyB0aGlja25lc3NNbTogNiwgcHJpY2VQZXJUb246IDcyMDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDgsIHByaWNlUGVyVG9uOiA3MjAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiAxMCwgcHJpY2VQZXJUb246IDcwMDAwIH0sXG4gICAgICAgIHsgdGhpY2tuZXNzTW06IDEyLCBwcmljZVBlclRvbjogNzAwMDAgfSxcbiAgICAgICAgeyB0aGlja25lc3NNbTogMTYsIHByaWNlUGVyVG9uOiA3MDAwMCB9LFxuICAgICAgICB7IHRoaWNrbmVzc01tOiAyMCwgcHJpY2VQZXJUb246IDcwMDAwIH0sXG4gICAgICBdLFxuICAgICAgbm9aaW5jOiBmYWxzZSxcbiAgICAgIHBpZXJjZUVhY2g6IDEwLFxuICAgICAgd2VsZFByaWNlVGllcnM6IGRlZmF1bHRXZWxkVGllcnMoKSxcbiAgICB9LFxuICAgIHsgaWQ6IFwiMDlnMnNcIiwgbmFtZTogXCIwOVx1MDQxMzJcdTA0MjEgKFx1MDQzRFx1MDQzOFx1MDQzN1x1MDQzQVx1MDQzRVx1MDQzQlx1MDQzNVx1MDQzM1x1MDQzOFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzRFx1MDQzMFx1MDQ0RilcIiwgZGVuc2l0eTogNzg1MCwgcHJpY2VQZXJUb246IDgyMDAwLCBub1ppbmM6IGZhbHNlLCBwaWVyY2VFYWNoOiAxMCwgd2VsZFByaWNlVGllcnM6IGRlZmF1bHRXZWxkVGllcnMoKSB9LFxuICAgIHsgaWQ6IFwiaW5veFwiLCBuYW1lOiBcIlx1MDQxRFx1MDQzNVx1MDQ0MFx1MDQzNlx1MDQzMFx1MDQzMlx1MDQzNVx1MDQzOVx1MDQzQVx1MDQzMCBBSVNJIDMwNFwiLCBkZW5zaXR5OiA3OTAwLCBwcmljZVBlclRvbjogMjYwMDAwLCBub1ppbmM6IHRydWUsIHBpZXJjZUVhY2g6IDE1LCB3ZWxkUHJpY2VUaWVyczogZGVmYXVsdFdlbGRUaWVycygpIH0sXG4gICAgeyBpZDogXCJhbHVcIiwgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0NEVcdTA0M0NcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDEwXHUwNDFDXHUwNDMzXCIsIGRlbnNpdHk6IDI3MDAsIHByaWNlUGVyVG9uOiAzMjAwMDAsIG5vWmluYzogdHJ1ZSwgcGllcmNlRWFjaDogMTIsIHdlbGRQcmljZVRpZXJzOiBkZWZhdWx0V2VsZFRpZXJzKCkgfSxcbiAgXTtcbn1cblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDIgXHUwNDNGXHUwNDNFIFx1MDQ0M1x1MDQzQ1x1MDQzRVx1MDQzQlx1MDQ0N1x1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RSwgXHUwNDNDXHUwNDNDICovXG5leHBvcnQgZnVuY3Rpb24gZGVmYXVsdFNoZWV0KCkge1xuICByZXR1cm4geyB3OiAxMjUwLCBoOiAyNTAwLCBrZXJmOiAzIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQ2lwaGVyaXYsIGNyZWF0ZURlY2lwaGVyaXYsIHJhbmRvbUJ5dGVzLCBjcmVhdGVIYXNoIH0gZnJvbSBcIm5vZGU6Y3J5cHRvXCI7XG5cbmNvbnN0IFNFQ1JFVCA9IFwicmFzY2hldC1hcHA6Om9jLXNrOjp2MVwiO1xuXG5mdW5jdGlvbiBrZXlCeXRlcygpOiBCdWZmZXIge1xuICByZXR1cm4gY3JlYXRlSGFzaChcInNoYTI1NlwiKS51cGRhdGUoU0VDUkVUKS5kaWdlc3QoKTtcbn1cblxuLyoqIFx1MDQyOFx1MDQzOFx1MDQ0NFx1MDQ0MFx1MDQ0M1x1MDQzNVx1MDQ0MiBcdTA0NDFcdTA0MzVcdTA0M0FcdTA0NDBcdTA0MzVcdTA0NDIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQ0NVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0RcdTA0MzAgXHUwNDM0XHUwNDM4XHUwNDQxXHUwNDNBXHUwNDM1OiBcdTAwQUJlbmM6XHUwMEJCICsgYmFzZTY0KGl2ICsgY2lwaGVydGV4dCkgKi9cbmV4cG9ydCBmdW5jdGlvbiBlbmNyeXB0U2VjcmV0KHBsYWluOiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCBpdiA9IHJhbmRvbUJ5dGVzKDEyKTtcbiAgY29uc3QgY2lwaGVyID0gY3JlYXRlQ2lwaGVyaXYoXCJhZXMtMjU2LWdjbVwiLCBrZXlCeXRlcygpLCBpdik7XG4gIGNvbnN0IGVuYyA9IEJ1ZmZlci5jb25jYXQoW2NpcGhlci51cGRhdGUocGxhaW4sIFwidXRmOFwiKSwgY2lwaGVyLmZpbmFsKCldKTtcbiAgY29uc3QgdGFnID0gY2lwaGVyLmdldEF1dGhUYWcoKTtcbiAgcmV0dXJuIGBlbmM6JHtCdWZmZXIuY29uY2F0KFtpdiwgdGFnLCBlbmNdKS50b1N0cmluZyhcImJhc2U2NFwiKX1gO1xufVxuXG4vKiogXHUwNDIwXHUwNDMwXHUwNDQxXHUwNDQ4XHUwNDM4XHUwNDQ0XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDMyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDBBQmVuYzpcdTIwMjZcdTAwQkI7IFx1MDQzRVx1MDQzMVx1MDQ0Qlx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDJcdTA0MzVcdTA0M0FcdTA0NDFcdTA0NDIgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzQVx1MDQzMFx1MDQzQSBcdTA0MzVcdTA0NDFcdTA0NDJcdTA0NEMgKi9cbmV4cG9ydCBmdW5jdGlvbiBkZWNyeXB0U2VjcmV0KHN0b3JlZDogc3RyaW5nKTogc3RyaW5nIHtcbiAgaWYgKCFzdG9yZWQuc3RhcnRzV2l0aChcImVuYzpcIikpIHJldHVybiBzdG9yZWQ7XG4gIGNvbnN0IGJ1ZiA9IEJ1ZmZlci5mcm9tKHN0b3JlZC5zbGljZSg0KSwgXCJiYXNlNjRcIik7XG4gIGNvbnN0IGl2ID0gYnVmLnN1YmFycmF5KDAsIDEyKTtcbiAgY29uc3QgdGFnID0gYnVmLnN1YmFycmF5KDEyLCAyOCk7XG4gIGNvbnN0IGVuYyA9IGJ1Zi5zdWJhcnJheSgyOCk7XG4gIGNvbnN0IGRlY2lwaGVyID0gY3JlYXRlRGVjaXBoZXJpdihcImFlcy0yNTYtZ2NtXCIsIGtleUJ5dGVzKCksIGl2KTtcbiAgZGVjaXBoZXIuc2V0QXV0aFRhZyh0YWcpO1xuICByZXR1cm4gQnVmZmVyLmNvbmNhdChbZGVjaXBoZXIudXBkYXRlKGVuYyksIGRlY2lwaGVyLmZpbmFsKCldKS50b1N0cmluZyhcInV0ZjhcIik7XG59XG4iLCAiaW1wb3J0IHsgcm91bmQyLCB0eXBlIE1hdGVyaWFsLCB0eXBlIE1ldGFsSW5mbywgdHlwZSBPcGVyYXRpb25LZXksIHR5cGUgU21ldGFJbnB1dCwgdHlwZSBTbWV0YVJlc3VsdCwgdHlwZSBTbWV0YVJvdywgdHlwZSBUYXJpZmZzIH0gZnJvbSBcIi4vdHlwZXNcIjtcblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NEIgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwLCBcdTA0M0NcdTA0M0MgXHUyMDE0IFx1MDQ0OFx1MDQzMFx1MDQzMyBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDQ1IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQSBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDYgXHUwNDQ2XHUwNDM1XHUwNDNEICovXG5leHBvcnQgY29uc3QgU1REX1RISUNLTkVTU0VTID0gWzEsIDEuNSwgMiwgMywgNCwgNSwgNiwgOCwgMTAsIDEyLCAxNiwgMjBdO1xuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0Mlx1MDQ0QiBcdTA0NDhcdTA0MzJcdTA0MzAgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDQ1IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQzOSwgXHUwNDNDXHUwNDNDIFx1MjAxNCBcdTA0M0RcdTA0NDNcdTA0MzZcdTA0M0RcdTA0NEIgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0NcdTA0MzhcdTA0MzNcdTA0NDBcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzggXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDRCIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCAqL1xuZXhwb3J0IGNvbnN0IFNURF9MRUdTID0gWzMsIDQsIDUsIDYsIDgsIDEwXTtcblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NEIgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0NiBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzgsIFx1MDQzQ1x1MDQzQyAoOCBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzksIFx1MDQzQVx1MDQzMFx1MDQzQSBcdTA0MzIgXHUwNDQyXHUwNDM4XHUwNDNGXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDQ1IFx1MDQzRlx1MDQ0MFx1MDQzMFx1MDQzOVx1MDQ0MVx1MDQzMFx1MDQ0NSkgKi9cbmV4cG9ydCBjb25zdCBTVERfQkVORF9USElDS05FU1NFUyA9IFsxLCAxLjUsIDIsIDMsIDQsIDUsIDYsIDhdO1xuXG4vKipcbiAqIFx1MDQxN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzhcdTA0MzcgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDRCIFx1MDBBQlx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCBcdTIxOTIgXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDMwXHUwMEJCOiBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDQxXHUwNDNFXHUwNDMyXHUwNDNGXHUwNDMwXHUwNDM0XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1LFxuICogXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1IFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzOVx1MDQ0OFx1MDQzNVx1MDQzNSBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgKFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0NDBcdTA0MzBcdTA0MzJcdTA0MzVcdTA0M0RcdTA0NDFcdTA0NDJcdTA0MzJcdTA0MzUgXHUyMDE0IFx1MDQzMVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzNVx1MDQzNSwgXHUwNDQyLlx1MDQzNS4gXHUwNDMxXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDM1IFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0MVx1MDQ0Mlx1MDQ0Qlx1MDQzOSBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0IpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gbG9va3VwQnlLZXk8VD4ocm93czogVFtdIHwgdW5kZWZpbmVkLCBrZXk6IGtleW9mIFQsIHZhbHVlOiBudW1iZXIpOiBUIHwgbnVsbCB7XG4gIGlmICghcm93cz8ubGVuZ3RoKSByZXR1cm4gbnVsbDtcbiAgbGV0IGJlc3Q6IFQgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJlc3RLZXkgPSAwO1xuICBsZXQgYmVzdERpZmYgPSBJbmZpbml0eTtcbiAgZm9yIChjb25zdCByIG9mIHJvd3MpIHtcbiAgICBjb25zdCBrID0gTnVtYmVyKHJba2V5XSk7XG4gICAgaWYgKCFOdW1iZXIuaXNGaW5pdGUoaykpIGNvbnRpbnVlO1xuICAgIGNvbnN0IGRpZmYgPSBNYXRoLmFicyhrIC0gdmFsdWUpO1xuICAgIGlmIChkaWZmIDwgYmVzdERpZmYgLSAxZS05IHx8IChNYXRoLmFicyhkaWZmIC0gYmVzdERpZmYpIDw9IDFlLTkgJiYgayA+IGJlc3RLZXkpKSB7XG4gICAgICBiZXN0ID0gcjtcbiAgICAgIGJlc3RLZXkgPSBrO1xuICAgICAgYmVzdERpZmYgPSBkaWZmO1xuICAgIH1cbiAgfVxuICByZXR1cm4gYmVzdDtcbn1cblxuLyoqIFx1MDQxN1x1MDQzMFx1MDQzN1x1MDQzRVx1MDQ0MCBcdTA0M0NcdTA0MzVcdTA0MzZcdTA0MzRcdTA0NDMgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRGXHUwNDNDXHUwNDM4IFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzUgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEICovXG5leHBvcnQgZnVuY3Rpb24gZ2FwRm9yKHRhcmlmZnM6IFRhcmlmZnMsIHRoaWNrbmVzc01tOiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gbG9va3VwQnlLZXkodGFyaWZmcy5nYXBCeVRoaWNrbmVzcywgXCJ0aGlja25lc3NNbVwiLCB0aGlja25lc3NNbSk/LmdhcE1tID8/IDM7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgTmVzdFBvc2l0aW9uIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIE5lc3RSZXN1bHQge1xuICBjb3VudDogbnVtYmVyO1xuICBwb3NpdGlvbnM6IE5lc3RQb3NpdGlvbltdO1xufVxuXG4vKipcbiAqIFx1MDQxQVx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQzNFx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0RcdTA0MzVcdTA0NDFcdTA0NDJcdTA0MzhcdTA0M0RcdTA0MzMgXHUwNDNFXHUwNDM0XHUwNDM4XHUwNDNEXHUwNDMwXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDQ1IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzNVx1MDQzOTogXHUwNDQwXHUwNDRGXHUwNDM0XHUwNDRCIFx1MDQ0MSBcdTA0MzJcdTA0NEJcdTA0MzFcdTA0M0VcdTA0NDBcdTA0M0VcdTA0M0MgXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4LFxuICogXHUwNDNFXHUwNDQyXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGIFx1MDQzRVx1MDQ0MiBcdTA0M0FcdTA0NDBcdTA0MzBcdTA0NEYgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwIFx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0MzdcdTA0M0VcdTA0NDAgXHUwNDNDXHUwNDM1XHUwNDM2XHUwNDM0XHUwNDQzIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0Rlx1MDQzQ1x1MDQzOCBcdTIwMTQgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDM0XHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFLiBcdTA0MTRcdTA0MzVcdTA0NDJcdTA0MzVcdTA0NDBcdTA0M0NcdTA0MzhcdTA0M0RcdTA0MzhcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0QuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBuZXN0T25TaGVldChcbiAgc2hlZXRXOiBudW1iZXIsXG4gIHNoZWV0SDogbnVtYmVyLFxuICBidzogbnVtYmVyLFxuICBiaDogbnVtYmVyLFxuICBtYXJnaW46IG51bWJlcixcbiAgZ2FwOiBudW1iZXIsXG4pOiBOZXN0UmVzdWx0IHtcbiAgY29uc3QgcG9zaXRpb25zOiBOZXN0UG9zaXRpb25bXSA9IFtdO1xuICBpZiAoIShzaGVldFcgPiAwICYmIHNoZWV0SCA+IDAgJiYgYncgPiAwICYmIGJoID4gMCkpIHJldHVybiB7IGNvdW50OiAwLCBwb3NpdGlvbnMgfTtcbiAgY29uc3QgZnJlZVcgPSBzaGVldFcgLSAyICogbWFyZ2luO1xuICBjb25zdCBmcmVlSCA9IHNoZWV0SCAtIDIgKiBtYXJnaW47XG4gIGlmIChmcmVlVyA8PSAwIHx8IGZyZWVIIDw9IDApIHJldHVybiB7IGNvdW50OiAwLCBwb3NpdGlvbnMgfTtcblxuICBjb25zdCBvcmllbnRhdGlvbnM6IFtudW1iZXIsIG51bWJlcl1bXSA9IFtcbiAgICBbYncsIGJoXSxcbiAgICBbYmgsIGJ3XSxcbiAgXTtcblxuICBsZXQgeSA9IG1hcmdpbjtcbiAgLy8gXHUwNDM3XHUwNDMwXHUwNDQ5XHUwNDM4XHUwNDQyXHUwNDMwIFx1MDQzRVx1MDQ0MiBcdTA0MzFcdTA0MzVcdTA0NDFcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzVcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQ2XHUwNDM4XHUwNDNBXHUwNDNCXHUwNDMwOiBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMsIFx1MDQzRFx1MDQzNSBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0MzdcdTA0MzBcdTA0NEVcdTA0NDlcdTA0MzBcdTA0NEYgXHUwNDNGXHUwNDNFIFx1MDQzMlx1MDQ0Qlx1MDQ0MVx1MDQzRVx1MDQ0Mlx1MDQzNSBcdTA0M0RcdTA0MzggXHUwNDMyIFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRVx1MDQzOSBcdTA0M0VcdTA0NDBcdTA0MzhcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzBcdTA0NDZcdTA0MzhcdTA0MzhcbiAgY29uc3QgbWluSCA9IE1hdGgubWluKGJ3LCBiaCk7XG4gIHdoaWxlIChmcmVlSCAtICh5IC0gbWFyZ2luKSA+PSBtaW5IKSB7XG4gICAgLy8gXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDNFXHUwNDQwIFx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOCBcdTA0NDBcdTA0NEZcdTA0MzRcdTA0MzA6IFx1MDQzM1x1MDQzNFx1MDQzNSBcdTA0MzIgXHUwNDQwXHUwNDRGXHUwNDM0IFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzN1x1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzFcdTA0M0VcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzUgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM1XHUwNDM5XG4gICAgbGV0IGJlc3Q6IHsgbjogbnVtYmVyOyB3OiBudW1iZXI7IGg6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gICAgZm9yIChjb25zdCBbcHcsIHBoXSBvZiBvcmllbnRhdGlvbnMpIHtcbiAgICAgIGlmIChwdyA+IGZyZWVXIHx8IHBoID4gZnJlZUggLSAoeSAtIG1hcmdpbikpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgbiA9IE1hdGguZmxvb3IoKGZyZWVXICsgZ2FwKSAvIChwdyArIGdhcCkpO1xuICAgICAgaWYgKG4gPiAwICYmICghYmVzdCB8fCBuID4gYmVzdC5uKSkgYmVzdCA9IHsgbiwgdzogcHcsIGg6IHBoIH07XG4gICAgfVxuICAgIGlmICghYmVzdCkgYnJlYWs7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBiZXN0Lm47IGkrKykge1xuICAgICAgcG9zaXRpb25zLnB1c2goeyB4OiBtYXJnaW4gKyBpICogKGJlc3QudyArIGdhcCksIHksIHc6IGJlc3QudywgaDogYmVzdC5oIH0pO1xuICAgIH1cbiAgICB5ICs9IGJlc3QuaCArIGdhcDtcbiAgfVxuXG4gIHJldHVybiB7IGNvdW50OiBwb3NpdGlvbnMubGVuZ3RoLCBwb3NpdGlvbnMgfTtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzAgXHUyMEJEL1x1MDQ0MiBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMCAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1hdGVyaWFsUHJpY2UobWF0ZXJpYWw6IE1hdGVyaWFsLCB0aGlja25lc3NNbTogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIGxvb2t1cEJ5S2V5KG1hdGVyaWFsLnByaWNlVGllcnMsIFwidGhpY2tuZXNzTW1cIiwgdGhpY2tuZXNzTW0pPy5wcmljZVBlclRvbiA/PyBtYXRlcmlhbC5wcmljZVBlclRvbjtcbn1cblxuLyoqIFx1MDQxRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzMCBcdTA0MzIgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDMwXHUwNDQ1IFx1MDQzQSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzUgKDAsIFx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NDIgXHUwNDNEXHUwNDM1IFx1MDQzN1x1MDQzMFx1MDQzNFx1MDQzMFx1MDQzRC9cdTA0MzFcdTA0MzhcdTA0NDJcdTA0NEJcdTA0MzkpICovXG5leHBvcnQgZnVuY3Rpb24gd2l0aE1hcmt1cChwcmljZTogbnVtYmVyLCBtYXJrdXBQY3Q6IG51bWJlciB8IHVuZGVmaW5lZCk6IG51bWJlciB7XG4gIGNvbnN0IHAgPSBOdW1iZXIuaXNGaW5pdGUoTnVtYmVyKG1hcmt1cFBjdCkpID8gTnVtYmVyKG1hcmt1cFBjdCkgOiAwO1xuICBjb25zdCBiYXNlID0gTnVtYmVyLmlzRmluaXRlKHByaWNlKSA/IHByaWNlIDogMDtcbiAgcmV0dXJuIGJhc2UgKiAoMSArIHAgLyAxMDApO1xufVxuXG4vKiogXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDNDIFx1MDQzRlx1MDQzRSBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDMwIChcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDM4KSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGN1dEJhc2VQcmljZSh0YXJpZmZzOiBUYXJpZmZzLCB0aGlja25lc3NNbTogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIGxvb2t1cEJ5S2V5KHRhcmlmZnMuY3V0UHJpY2VUaWVycywgXCJ0aGlja25lc3NNbVwiLCB0aGlja25lc3NNbSk/LnByaWNlUGVyTWV0ZXIgPz8gdGFyaWZmcy5jdXRQZXJNZXRlcjtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzQyBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzMCBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzRVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOCBcdTAwQUJcdTA0MUJcdTA0MzBcdTA0MzdcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwXHUwMEJCICovXG5leHBvcnQgZnVuY3Rpb24gY3V0UHJpY2UodGFyaWZmczogVGFyaWZmcywgdGhpY2tuZXNzTW06IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiB3aXRoTWFya3VwKGN1dEJhc2VQcmljZSh0YXJpZmZzLCB0aGlja25lc3NNbSksIHRhcmlmZnMuY3V0TWFya3VwUGN0KTtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzggKFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQzMCkgXHUyMEJEL1x1MDQ0OFx1MDQ0MiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0Mzg6IFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQ0RiBcdTA0NDMgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwLCBcdTA0MzhcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzUgXHUwNDNFXHUwNDMxXHUwNDQ5XHUwNDMwXHUwNDRGIFx1MDQzOFx1MDQzNyBcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzhcdTA0NDRcdTA0M0VcdTA0MzIgKi9cbmV4cG9ydCBmdW5jdGlvbiBwaWVyY2VCYXNlUHJpY2UodGFyaWZmczogVGFyaWZmcywgbWF0ZXJpYWw/OiBNYXRlcmlhbCB8IG51bGwpOiBudW1iZXIge1xuICBjb25zdCBvd24gPSBtYXRlcmlhbD8ucGllcmNlRWFjaDtcbiAgaWYgKG93biAhPSBudWxsICYmIE51bWJlci5pc0Zpbml0ZShOdW1iZXIob3duKSkpIHJldHVybiBOdW1iZXIob3duKTtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh0YXJpZmZzLnBpZXJjZUVhY2gpID8gdGFyaWZmcy5waWVyY2VFYWNoIDogMDtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzggKFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQzMCkgXHUyMEJEL1x1MDQ0OFx1MDQ0MiBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzRVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOCBcdTAwQUJcdTA0MUJcdTA0MzBcdTA0MzdcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwXHUwMEJCICovXG5leHBvcnQgZnVuY3Rpb24gcGllcmNlUHJpY2UodGFyaWZmczogVGFyaWZmcywgbWF0ZXJpYWw/OiBNYXRlcmlhbCB8IG51bGwpOiBudW1iZXIge1xuICByZXR1cm4gd2l0aE1hcmt1cChwaWVyY2VCYXNlUHJpY2UodGFyaWZmcywgbWF0ZXJpYWwpLCB0YXJpZmZzLmN1dE1hcmt1cFBjdCk7XG59XG5cbi8qKlxuICogXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzOCBcdTIwQkQvXHUwNDMzXHUwNDM4XHUwNDMxIChcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDM4KTogXHUwNDQxXHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDNCXHUwNDMwIFx1MDQzMlx1MDQ0Qlx1MDQzMVx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0QgXHUwNDNGXHUwNDNFIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQ0MyBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzhcbiAqIChcdTA0MzRcdTA0M0UgNDk5IFx1MDQzQ1x1MDQzQywgNTAwXHUyMDEzMTUwMCBcdTA0M0NcdTA0M0MsIFx1MDQ0MVx1MDQzMlx1MDQ0Qlx1MDQ0OFx1MDQzNSAxNTAwIFx1MDQzNFx1MDQzRSAzMDAwIFx1MDQzQ1x1MDQzQzsgXHUwNDMxXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDQ4XHUwNDM1IDMwMDAgXHUyMDE0IFx1MDQzRlx1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzVcdTA0M0NcdTA0NDMpLFxuICogXHUwNDM3XHUwNDMwXHUwNDQyXHUwNDM1XHUwNDNDIFx1MDQzMlx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0MFx1MDQzOCBcdTA0MzRcdTA0MzhcdTA0MzBcdTA0M0ZcdTA0MzBcdTA0MzdcdTA0M0VcdTA0M0RcdTA0MzAgXHUyMDE0IFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDRCIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDM1IFx1MDQzNFx1MDQzOFx1MDQzMFx1MDQzRlx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzRFx1MDQzMC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJlbmRCYXNlUHJpY2UodGFyaWZmczogVGFyaWZmcywgdGhpY2tuZXNzTW06IG51bWJlciwgaGFsZlBlcmltTW06IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IHJhbmdlcyA9IEFycmF5LmlzQXJyYXkodGFyaWZmcy5iZW5kUHJpY2VSYW5nZXMpXG4gICAgPyB0YXJpZmZzLmJlbmRQcmljZVJhbmdlcy5maWx0ZXIoXG4gICAgICAgIChyKSA9PlxuICAgICAgICAgIE51bWJlci5pc0Zpbml0ZShOdW1iZXIoci5tYXhIYWxmUGVyaW1NbSkpICYmXG4gICAgICAgICAgQXJyYXkuaXNBcnJheShyLnRpZXJzKSAmJlxuICAgICAgICAgIHIudGllcnMubGVuZ3RoID4gMCxcbiAgICAgIClcbiAgICA6IFtdO1xuICBpZiAoIXJhbmdlcy5sZW5ndGgpIHJldHVybiB0YXJpZmZzLmJlbmRFYWNoID8/IDQwO1xuICBjb25zdCBzb3J0ZWQgPSBbLi4ucmFuZ2VzXS5zb3J0KChhLCBiKSA9PiBhLm1heEhhbGZQZXJpbU1tIC0gYi5tYXhIYWxmUGVyaW1NbSk7XG4gIGNvbnN0IGggPSBOdW1iZXIuaXNGaW5pdGUoaGFsZlBlcmltTW0pID8gaGFsZlBlcmltTW0gOiAwO1xuICBjb25zdCByYW5nZSA9IHNvcnRlZC5maW5kKChyKSA9PiBoIDw9IHIubWF4SGFsZlBlcmltTW0pID8/IHNvcnRlZFtzb3J0ZWQubGVuZ3RoIC0gMV07XG4gIGNvbnN0IGhpdCA9IGxvb2t1cEJ5S2V5KHJhbmdlLnRpZXJzLCBcInRoaWNrbmVzc01tXCIsIHRoaWNrbmVzc01tKTtcbiAgcmV0dXJuIGhpdCA/IE51bWJlcihoaXQucHJpY2VFYWNoKSA6ICh0YXJpZmZzLmJlbmRFYWNoID8/IDQwKTtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzM1x1MDQzOFx1MDQzMSBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzOCBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NDMgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQ0MSBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDNFXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4IFx1MDBBQlx1MDQxM1x1MDQzOFx1MDQzMVx1MDQzQVx1MDQzMFx1MDBCQiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJlbmRQcmljZSh0YXJpZmZzOiBUYXJpZmZzLCB0aGlja25lc3NNbTogbnVtYmVyLCBoYWxmUGVyaW1NbTogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIHdpdGhNYXJrdXAoYmVuZEJhc2VQcmljZSh0YXJpZmZzLCB0aGlja25lc3NNbSwgaGFsZlBlcmltTW0pLCB0YXJpZmZzLmJlbmRNYXJrdXBQY3QpO1xufVxuXG4vKipcbiAqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzQyBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCAoXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzRFx1MDQzMFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzQVx1MDQzOCk6IFx1MDQ0MVx1MDQzMlx1MDQzRVx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwLFxuICogXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1IFx1MDQzRVx1MDQzMVx1MDQ0OVx1MDQzMFx1MDQ0RiBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0MzAgXHUwNDM4XHUwNDM3IFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0NFx1MDQzRVx1MDQzMiwgXHUwNDM4XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1IFx1MDQzMVx1MDQzMFx1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDM3XHUwNDMwIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHdlbGRCYXNlUHJpY2UoXG4gIHRhcmlmZnM6IFRhcmlmZnMsXG4gIHRoaWNrbmVzc01tOiBudW1iZXIsXG4gIG1hdGVyaWFsPzogTWF0ZXJpYWwgfCBudWxsLFxuKTogbnVtYmVyIHtcbiAgY29uc3Qgb3duID0gbWF0ZXJpYWw/LndlbGRQcmljZVRpZXJzO1xuICBpZiAoQXJyYXkuaXNBcnJheShvd24pICYmIG93bi5sZW5ndGgpIHtcbiAgICBjb25zdCBoaXQgPSBsb29rdXBCeUtleShvd24sIFwidGhpY2tuZXNzTW1cIiwgdGhpY2tuZXNzTW0pO1xuICAgIGlmIChoaXQpIHJldHVybiBOdW1iZXIoaGl0LnByaWNlUGVyTWV0ZXIpO1xuICB9XG4gIHJldHVybiBsb29rdXBCeUtleSh0YXJpZmZzLndlbGRQcmljZVRpZXJzLCBcInRoaWNrbmVzc01tXCIsIHRoaWNrbmVzc01tKT8ucHJpY2VQZXJNZXRlciA/PyB0YXJpZmZzLndlbGRQZXJNZXRlcjtcbn1cblxuLyoqIFx1MDQyNlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzggXHUyMEJEL1x1MDQzQyBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDQ2XHUwNDM1XHUwNDNEXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzRVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQzOCBcdTAwQUJcdTA0MjFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzBcdTAwQkIgKi9cbmV4cG9ydCBmdW5jdGlvbiB3ZWxkUHJpY2UoXG4gIHRhcmlmZnM6IFRhcmlmZnMsXG4gIHRoaWNrbmVzc01tOiBudW1iZXIsXG4gIG1hdGVyaWFsPzogTWF0ZXJpYWwgfCBudWxsLFxuKTogbnVtYmVyIHtcbiAgcmV0dXJuIHdpdGhNYXJrdXAod2VsZEJhc2VQcmljZSh0YXJpZmZzLCB0aGlja25lc3NNbSwgbWF0ZXJpYWwpLCB0YXJpZmZzLndlbGRNYXJrdXBQY3QpO1xufVxuXG4vKiogXHUwNDI2XHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQ0Nlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RiBcdTIwQkQvXHUwNDQyIFx1MDQ0MSBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0M0VcdTA0MzkgXHUwNDNFXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4IFx1MDBBQlx1MDQyNlx1MDQzOFx1MDQzRFx1MDQzQVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzNVx1MDBCQiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHppbmNQcmljZSh0YXJpZmZzOiBUYXJpZmZzKTogbnVtYmVyIHtcbiAgcmV0dXJuIHdpdGhNYXJrdXAodGFyaWZmcy56aW5jUGVyVG9uLCB0YXJpZmZzLnppbmNNYXJrdXBQY3QpO1xufVxuXG4vKiogXHUwNDIxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDQzXHUwNDRFXHUwNDQ5XHUwNDM1XHUwNDM1IFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNSBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzOCBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NEI6IFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzNlx1MDQzMFx1MDQzOVx1MDQ0OFx1MDQzOFx1MDQzOSBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQ4XHUwNDMwXHUwNDMzIFx1MDQzMVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzNSBcdTA0M0NcdTA0MzBcdTA0M0FcdTA0NDFcdTA0MzhcdTA0M0NcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgKi9cbmV4cG9ydCBmdW5jdGlvbiBuZXh0Um93VmFsdWUoZXhpc3Rpbmc6IG51bWJlcltdLCBzdGFuZGFyZDogbnVtYmVyW10pOiBudW1iZXIge1xuICBjb25zdCBtYXggPSBleGlzdGluZy5sZW5ndGggPyBNYXRoLm1heCguLi5leGlzdGluZykgOiAwO1xuICByZXR1cm4gc3RhbmRhcmQuZmluZCgodikgPT4gdiA+IG1heCkgPz8gTWF0aC5yb3VuZCgobWF4ICsgMSkgKiAxMCkgLyAxMDtcbn1cblxuLyoqIFx1MDQxRFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0RiBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzAgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDRCIFx1MDBBQlx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMC9cdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUyMTkyIFx1MDQzN1x1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzNVx1MDBCQjogXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDQzXHUwNDRFXHUwNDQ5XHUwNDM1XHUwNDM1IFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUsIFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0MzBcdTA0M0EgXHUwNDQzIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQzRFx1MDQzNVx1MDQzOSBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0MzggKi9cbmV4cG9ydCBmdW5jdGlvbiBhZGRUaWVyUm93PFQgZXh0ZW5kcyBvYmplY3Q+KHJvd3M6IFRbXSwga2V5OiBrZXlvZiBULCBzdGFuZGFyZDogbnVtYmVyW10pOiBUW10ge1xuICBpZiAoIXJvd3MubGVuZ3RoKSByZXR1cm4gcm93cztcbiAgY29uc3QgbGFzdCA9IHJvd3Nbcm93cy5sZW5ndGggLSAxXTtcbiAgcmV0dXJuIFsuLi5yb3dzLCB7IC4uLmxhc3QsIFtrZXldOiBuZXh0Um93VmFsdWUocm93cy5tYXAoKHIpID0+IE51bWJlcihyW2tleV0pKSwgc3RhbmRhcmQpIH0gYXMgVF07XG59XG5cbi8qKiBcdTA0MjNcdTA0MzRcdTA0MzBcdTA0M0JcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDM4IFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQ0QjsgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDRFXHUwNDRFIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQ0MyBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0NEZcdTA0MzVcdTA0M0MgKi9cbmV4cG9ydCBmdW5jdGlvbiByZW1vdmVUaWVyUm93PFQ+KHJvd3M6IFRbXSwgaTogbnVtYmVyKTogVFtdIHtcbiAgcmV0dXJuIHJvd3MubGVuZ3RoIDw9IDEgPyByb3dzIDogcm93cy5maWx0ZXIoKF8sIGlkeCkgPT4gaWR4ICE9PSBpKTtcbn1cblxuLyoqIFx1MDQxNFx1MDQzRVx1MDQzMVx1MDQzMFx1MDQzMlx1MDQzQlx1MDQ0Rlx1MDQzNVx1MDQ0MiBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0NDMgXHUwNDMyIFx1MDQ0Mlx1MDQzMFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQ0Nlx1MDQ0MyBcdTA0NDZcdTA0MzVcdTA0M0QgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXHUwNDMwOiBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzJcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDMwIFx1MjAxNCAyIFx1MDQzQ1x1MDQzQywgXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDRDXHUwNDQ4XHUwNDM1IFx1MjAxNCBcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0NDNcdTA0NEVcdTA0NDlcdTA0MzBcdTA0NEYgXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQzMCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFkZFByaWNlVGllcihcbiAgdGllcnM6IHsgdGhpY2tuZXNzTW06IG51bWJlcjsgcHJpY2VQZXJUb246IG51bWJlciB9W10gfCB1bmRlZmluZWQsXG4gIGJhc2VQcmljZVBlclRvbjogbnVtYmVyLFxuKTogeyB0aGlja25lc3NNbTogbnVtYmVyOyBwcmljZVBlclRvbjogbnVtYmVyIH1bXSB7XG4gIGlmICghdGllcnM/Lmxlbmd0aCkge1xuICAgIHJldHVybiBbeyB0aGlja25lc3NNbTogMiwgcHJpY2VQZXJUb246IGJhc2VQcmljZVBlclRvbiB9XTtcbiAgfVxuICBjb25zdCBsYXN0ID0gdGllcnNbdGllcnMubGVuZ3RoIC0gMV07XG4gIHJldHVybiBbLi4udGllcnMsIHsgLi4ubGFzdCwgdGhpY2tuZXNzTW06IG5leHRSb3dWYWx1ZSh0aWVycy5tYXAoKHQpID0+IHQudGhpY2tuZXNzTW0pLCBTVERfVEhJQ0tORVNTRVMpIH1dO1xufVxuXG4vKiogXHUwNDEyXHUwNDM1XHUwNDQxIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCwgXHUwNDNBXHUwNDMzOiBcdTA0NDBcdTA0NDNcdTA0NDdcdTA0M0RcdTA0M0VcdTA0MzkgXHUwNDMyXHUwNDMyXHUwNDNFXHUwNDM0LCBcdTA0M0JcdTA0MzhcdTA0MzFcdTA0M0UgKFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0OVx1MDQzMFx1MDQzNFx1MDQ0QyBcdTIyMTIgXHUwNDNFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDRGKSBcdTAwRDcgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDMwIFx1MDBENyBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJ0V2VpZ2h0S2coaW5wdXQ6IFNtZXRhSW5wdXQpOiBudW1iZXIge1xuICBpZiAoaW5wdXQubWFudWFsV2VpZ2h0S2cgIT0gbnVsbCAmJiBpbnB1dC5tYW51YWxXZWlnaHRLZyA+IDApIHJldHVybiBpbnB1dC5tYW51YWxXZWlnaHRLZztcbiAgY29uc3QgeyBhcmVhTTIsIGhvbGVzQXJlYU0yLCB0aGlja25lc3NNbSwgbWF0ZXJpYWwgfSA9IGlucHV0O1xuICBpZiAoIW1hdGVyaWFsKSByZXR1cm4gMDtcbiAgcmV0dXJuIChhcmVhTTIgLSBob2xlc0FyZWFNMikgKiAodGhpY2tuZXNzTW0gLyAxMDAwKSAqIG1hdGVyaWFsLmRlbnNpdHk7XG59XG5cbmNvbnN0IGxhYmVsczogUmVjb3JkPE9wZXJhdGlvbktleSB8IFwibWV0YWxcIiwgc3RyaW5nPiA9IHtcbiAgbWV0YWw6IFwiXHUwNDFDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXCIsXG4gIGN1dDogXCJcdTA0MUJcdTA0MzBcdTA0MzdcdTA0MzVcdTA0NDBcdTA0M0RcdTA0MzBcdTA0NEYgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwXCIsXG4gIGJlbmQ6IFwiXHUwNDEzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwXCIsXG4gIHdlbGQ6IFwiXHUwNDIxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwXCIsXG4gIHppbmM6IFwiXHUwNDI2XHUwNDM4XHUwNDNEXHUwNDNBXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDM1XCIsXG59O1xuXG4vKipcbiAqIFx1MDQxNFx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzQ1x1MDQzOFx1MDQzRFx1MDQzOFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDBcdTA0MzBcdTA0NDFcdTA0NDdcdTA0NTFcdTA0NDIgXHUwNDQxXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDRCIFx1MDQzMiBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0NDBcdTA0MzVcdTA0MzdcdTA0MzUgMSBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzguXG4gKiBxdHkgPiAxIFx1MDQ0M1x1MDQzQ1x1MDQzRFx1MDQzRVx1MDQzNlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0MzJcdTA0NDFcdTA0MzUgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDM4OyBcdTA0M0RcdTA0MzBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0M0FcdTA0MzAgXHUyMDE0ICUgXHUwNDNBIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQzRVx1MDQzQ1x1MDQ0MyBcdTA0MzhcdTA0NDJcdTA0M0VcdTA0MzNcdTA0NDMgKFx1MDQ0MFx1MDQzMFx1MDQzMVx1MDQzRVx1MDQ0Mlx1MDQ0QiArIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQikuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlU21ldGEoaW5wdXQ6IFNtZXRhSW5wdXQsIHRhcmlmZnM6IFRhcmlmZnMsIG1hcmt1cFBjdDogbnVtYmVyKTogU21ldGFSZXN1bHQge1xuICBjb25zdCBxdHkgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKGlucHV0LnF0eSkgfHwgMSk7XG4gIGNvbnN0IHdlaWdodEtnID0gcGFydFdlaWdodEtnKGlucHV0KTtcbiAgY29uc3Qgd2VpZ2h0VG9uID0gd2VpZ2h0S2cgLyAxMDAwO1xuICBjb25zdCBvcHMgPSBuZXcgU2V0PE9wZXJhdGlvbktleT4oaW5wdXQub3BlcmF0aW9ucyk7XG4gIGlmIChpbnB1dC5tYXRlcmlhbD8ubm9aaW5jKSBvcHMuZGVsZXRlKFwiemluY1wiKTtcblxuICBjb25zdCByb3dzOiBTbWV0YVJvd1tdID0gW107XG5cbiAgbGV0IG1ldGFsSW5mbzogTWV0YWxJbmZvIHwgbnVsbCA9IG51bGw7XG4gIC8vIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQiBcdTA0NDFcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQzQVx1MDQzRVx1MDQzM1x1MDQzNFx1MDQzMCBcdTA0M0NcdTA0NEIgXHUwNDQxXHUwNDMwXHUwNDNDXHUwNDM4IFx1MDQ0MFx1MDQzNVx1MDQzNlx1MDQzNVx1MDQzQyAoXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRDIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzMCkgXHUwNDM4IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQiBcdTA0M0RcdTA0MzUgXHUwNDM0XHUwNDMwXHUwNDMyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDQ3XHUwNDM1XHUwNDQxXHUwNDNBXHUwNDM4XHUwNDM5XG4gIGlmICghaW5wdXQuY3VzdG9tZXJNZXRhbCAmJiBvcHMuaGFzKFwiY3V0XCIpKSB7XG4gICAgY29uc3QgcHJpY2VQZXJUb24gPSBtYXRlcmlhbFByaWNlKGlucHV0Lm1hdGVyaWFsISwgaW5wdXQudGhpY2tuZXNzTW0pO1xuICAgIGxldCBtZXRhbEFtb3VudDogbnVtYmVyO1xuICAgIGlmIChpbnB1dC5wYXJ0c1BlclNoZWV0ID4gMCAmJiBpbnB1dC5zaGVldCkge1xuICAgICAgLy8gXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCIFx1MDQzRlx1MDQzRSBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0M6IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0MiBcdTA0NDZcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzksIFx1MDQzRVx1MDQ0Mlx1MDQ0NVx1MDQzRVx1MDQzNCBcdTA0M0RcdTA0MzUgXHUwNDNGXHUwNDQwXHUwNDM4XHUwNDNDXHUwNDM1XHUwNDNEXHUwNDRGXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGXG4gICAgICBjb25zdCBzaGVldE0yID0gKGlucHV0LnNoZWV0LncgKiBpbnB1dC5zaGVldC5oKSAvIDFlNjtcbiAgICAgIGNvbnN0IHNoZWV0V2VpZ2h0S2cgPSBzaGVldE0yICogKGlucHV0LnRoaWNrbmVzc01tIC8gMTAwMCkgKiBpbnB1dC5tYXRlcmlhbCEuZGVuc2l0eTtcbiAgICAgIGNvbnN0IHNoZWV0Q29zdCA9IHJvdW5kMigoc2hlZXRXZWlnaHRLZyAvIDEwMDApICogcHJpY2VQZXJUb24pO1xuICAgICAgY29uc3Qgc2hlZXRzID0gTWF0aC5jZWlsKHF0eSAvIGlucHV0LnBhcnRzUGVyU2hlZXQpO1xuICAgICAgbWV0YWxBbW91bnQgPSByb3VuZDIoKHNoZWV0cyAqIHNoZWV0Q29zdCkgLyBxdHkpO1xuICAgICAgbWV0YWxJbmZvID0ge1xuICAgICAgICBzaGVldHMsXG4gICAgICAgIHBhcnRzUGVyU2hlZXQ6IGlucHV0LnBhcnRzUGVyU2hlZXQsXG4gICAgICAgIHNoZWV0V2VpZ2h0S2c6IHJvdW5kMihzaGVldFdlaWdodEtnKSxcbiAgICAgICAgc2hlZXRDb3N0LFxuICAgICAgfTtcbiAgICB9IGVsc2Uge1xuICAgICAgbWV0YWxBbW91bnQgPSByb3VuZDIod2VpZ2h0VG9uICogcHJpY2VQZXJUb24gKiAoMSArIHRhcmlmZnMud2FzdGVSYXRlKSk7XG4gICAgfVxuICAgIHJvd3MucHVzaCh7IGtleTogXCJtZXRhbFwiLCBsYWJlbDogbGFiZWxzLm1ldGFsLCBhbW91bnQ6IG1ldGFsQW1vdW50IH0pO1xuICB9XG5cbiAgaWYgKG9wcy5oYXMoXCJjdXRcIikpIHtcbiAgICBjb25zdCBwaWVyY2VDb3N0ID0gaW5wdXQucGllcmNpbmdzICogcGllcmNlUHJpY2UodGFyaWZmcywgaW5wdXQubWF0ZXJpYWwpO1xuICAgIHJvd3MucHVzaCh7XG4gICAgICBrZXk6IFwiY3V0XCIsXG4gICAgICBsYWJlbDogbGFiZWxzLmN1dCxcbiAgICAgIGFtb3VudDogcm91bmQyKFxuICAgICAgICBpbnB1dC5jdXRMZW5ndGhNICogY3V0UHJpY2UodGFyaWZmcywgaW5wdXQudGhpY2tuZXNzTW0pICsgcGllcmNlQ29zdCxcbiAgICAgICksXG4gICAgfSk7XG4gIH1cbiAgaWYgKG9wcy5oYXMoXCJiZW5kXCIpKSB7XG4gICAgcm93cy5wdXNoKHtcbiAgICAgIGtleTogXCJiZW5kXCIsXG4gICAgICBsYWJlbDogbGFiZWxzLmJlbmQsXG4gICAgICBhbW91bnQ6IHJvdW5kMihpbnB1dC5iZW5kcyAqIGJlbmRQcmljZSh0YXJpZmZzLCBpbnB1dC50aGlja25lc3NNbSwgaW5wdXQuaGFsZlBlcmltTW0pKSxcbiAgICB9KTtcbiAgfVxuICBpZiAob3BzLmhhcyhcIndlbGRcIikpIHtcbiAgICAvLyBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDM4IFx1MjAxNCBcdTA0M0ZcdTA0M0UgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMCBcdTA0MzhcdTA0MzcgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDRCIFx1MDQzMlx1MDQ0Qlx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0MzBcbiAgICBjb25zdCBwZXJNZXRlciA9IHdlbGRQcmljZSh0YXJpZmZzLCBpbnB1dC50aGlja25lc3NNbSwgaW5wdXQubWF0ZXJpYWwpO1xuICAgIGNvbnN0IHdlbGRTdW0gPSBpbnB1dC53ZWxkcy5yZWR1Y2UoKHN1bSwgdykgPT4gc3VtICsgdy5sZW5ndGhNICogcGVyTWV0ZXIsIDApO1xuICAgIHJvd3MucHVzaCh7IGtleTogXCJ3ZWxkXCIsIGxhYmVsOiBsYWJlbHMud2VsZCwgYW1vdW50OiByb3VuZDIod2VsZFN1bSkgfSk7XG4gIH1cbiAgaWYgKG9wcy5oYXMoXCJ6aW5jXCIpKSB7XG4gICAgcm93cy5wdXNoKHtcbiAgICAgIGtleTogXCJ6aW5jXCIsXG4gICAgICBsYWJlbDogbGFiZWxzLnppbmMsXG4gICAgICBhbW91bnQ6IHJvdW5kMih3ZWlnaHRUb24gKiB6aW5jUHJpY2UodGFyaWZmcykpLFxuICAgIH0pO1xuICB9XG5cbiAgY29uc3QgdW5pdFRvdGFsID0gcm91bmQyKHJvd3MucmVkdWNlKChzLCByKSA9PiBzICsgci5hbW91bnQsIDApKTtcbiAgY29uc3QgdG90YWwgPSByb3VuZDIodW5pdFRvdGFsICogcXR5ICogKDEgKyBtYXJrdXBQY3QgLyAxMDApKTtcbiAgcmV0dXJuIHsgcm93cywgdG90YWwsIHVuaXRUb3RhbCwgd2VpZ2h0S2c6IHJvdW5kMih3ZWlnaHRLZyksIG1ldGFsSW5mbyB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdmFsaWRhdGVJbnB1dChpbnB1dDogU21ldGFJbnB1dCk6IHN0cmluZ1tdIHtcbiAgY29uc3QgZXJyb3JzOiBzdHJpbmdbXSA9IFtdO1xuICBjb25zdCBvcHMgPSBuZXcgU2V0KGlucHV0Lm9wZXJhdGlvbnMpO1xuXG4gIC8vIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzMCBcdTA0NDJcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NDNcdTA0MzVcdTA0NDIgRFhGLVx1MDQzM1x1MDQzNVx1MDQzRVx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzOFx1MDQ0RSAoXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDQzIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzMCBcdTA0MzhcdTA0MzcgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDMwKVxuICBpZiAob3BzLmhhcyhcImN1dFwiKSAmJiAhKGlucHV0LmN1dExlbmd0aE0gPiAwKSkge1xuICAgIGVycm9ycy5wdXNoKFwiXHUwNDE0XHUwNDNCXHUwNDRGIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTA0MzdcdTA0MzBcdTA0MzNcdTA0NDBcdTA0NDNcdTA0MzdcdTA0MzhcdTA0NDJcdTA0MzUgRFhGIFx1MDQ0MSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0M0VcdTA0M0MgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4XCIpO1xuICB9XG5cbiAgLy8gXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCLCBcdTA0NDZcdTA0MzhcdTA0M0RcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDM4IFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzMCBcdTA0NDJcdTA0NDBcdTA0MzVcdTA0MzFcdTA0NDNcdTA0NEVcdTA0NDIgXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzOFx1MDQzMFx1MDQzQiAoXHUwNDQzIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzOCBcdTA0NDFcdTA0MzJcdTA0M0VcdTA0NEYgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDMwIFx1MDQ0Nlx1MDQzNVx1MDQzRCBcdTA0M0RcdTA0MzAgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCKVxuICBpZiAob3BzLmhhcyhcInppbmNcIikgfHwgb3BzLmhhcyhcIndlbGRcIikgfHwgKCFpbnB1dC5jdXN0b21lck1ldGFsICYmIG9wcy5oYXMoXCJjdXRcIikpKSB7XG4gICAgaWYgKCFpbnB1dC5tYXRlcmlhbCkgZXJyb3JzLnB1c2goXCJcdTA0MTJcdTA0NEJcdTA0MzFcdTA0MzVcdTA0NDBcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDNDXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDM4XHUwNDMwXHUwNDNCXCIpO1xuICB9XG5cbiAgLy8gXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCIFx1MDQzOCBcdTA0NDZcdTA0MzhcdTA0M0RcdTA0M0FcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzhcdTA0MzUgXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDMxXHUwNDQzXHUwNDRFXHUwNDQyIFx1MDQzMlx1MDQzNVx1MDQ0MSBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzhcbiAgaWYgKG9wcy5oYXMoXCJ6aW5jXCIpIHx8ICghaW5wdXQuY3VzdG9tZXJNZXRhbCAmJiBvcHMuaGFzKFwiY3V0XCIpKSkge1xuICAgIGNvbnN0IHcgPSBwYXJ0V2VpZ2h0S2coaW5wdXQpO1xuICAgIGlmICghKHcgPiAwKSkgZXJyb3JzLnB1c2goXCJcdTA0MjNcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDMyXHUwNDM1XHUwNDQxIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCBcdTA0MzJcdTA0NDBcdTA0NDNcdTA0NDdcdTA0M0RcdTA0NDNcdTA0NEVcIik7XG4gIH1cblxuICAvLyBcdTA0NDJcdTA0M0VcdTA0M0JcdTA0NDlcdTA0MzhcdTA0M0RcdTA0MzAgXHUwNDNEXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzNSwgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNBXHUwNDM1IFx1MDQzOCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzUgXHUyMDE0IFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0MzkgXHUwNDNFXHUwNDNGXHUwNDM1XHUwNDQwXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDM4IFx1MDQzN1x1MDQzMFx1MDQzMlx1MDQzOFx1MDQ0MVx1MDQzOFx1MDQ0MiBcdTA0M0VcdTA0NDIgXHUwNDQyXHUwNDNFXHUwNDNCXHUwNDQ5XHUwNDM4XHUwNDNEXHUwNDRCIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzQlx1MDQzMFxuICBpZiAoKG9wcy5oYXMoXCJjdXRcIikgfHwgb3BzLmhhcyhcImJlbmRcIikgfHwgb3BzLmhhcyhcIndlbGRcIikpICYmICEoaW5wdXQudGhpY2tuZXNzTW0gPiAwKSkge1xuICAgIGVycm9ycy5wdXNoKFwiXHUwNDIzXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0OVx1MDQzOFx1MDQzRFx1MDQ0MyBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzAgXHUwNDMxXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDQ4XHUwNDM1IDBcIik7XG4gIH1cblxuICAvLyBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzAgXHUwNDQxXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzRlx1MDQzRSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NDMgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4XG4gIGlmIChvcHMuaGFzKFwiYmVuZFwiKSAmJiAhKGlucHV0LmhhbGZQZXJpbU1tID4gMCkpIHtcbiAgICBlcnJvcnMucHVzaChcIlx1MDQyM1x1MDQzQVx1MDQzMFx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDAgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQzMVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzNSAwXCIpO1xuICB9XG5cbiAgLy8gXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNBXHUwNDMwIFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0NDhcdTA0MzJcdTA0M0VcdTA0MzIgXHUwNDM0XHUwNDMwXHUwNDUxXHUwNDQyIFx1MDQzRFx1MDQ0M1x1MDQzQlx1MDQzNVx1MDQzMlx1MDQ0M1x1MDQ0RSBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0M0FcdTA0NDMgXHUyMDE0IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQzOFx1MDQzQyBcdTA0NDNcdTA0M0FcdTA0MzBcdTA0MzdcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDQzXG4gIGlmIChvcHMuaGFzKFwid2VsZFwiKSAmJiAhaW5wdXQud2VsZHMuc29tZSgodykgPT4gdy5sZW5ndGhNID4gMCkpIHtcbiAgICBlcnJvcnMucHVzaChcIlx1MDQyM1x1MDQzQVx1MDQzMFx1MDQzNlx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0NDMgXHUwNDQxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQ0OFx1MDQzMlx1MDQzRVx1MDQzMiBcdTA0MzIgXHUwNDNDXHUwNDNDXCIpO1xuICB9XG5cbiAgcmV0dXJuIGVycm9ycztcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBLCtDQUFBQSxVQUFBQyxTQUFBO0FBQUEsTUFBQyxTQUFTLEdBQUUsR0FBRTtBQUFDLGtCQUFVLE9BQU9ELFlBQVMsWUFBVSxPQUFPQyxVQUFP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LE1BQUcsT0FBSyxXQUFXQyxFQUFDLElBQUVELE1BQUcsUUFBTUEsTUFBRyxPQUFLLFNBQVNDLEVBQUMsS0FBRyxRQUFRLElBQUksd0RBQXVELEVBQUMsTUFBS0QsSUFBRSxPQUFNQyxHQUFDLENBQUMsR0FBRUE7QUFBQSxVQUFFO0FBQUMsZ0JBQU0sSUFBRSxDQUFDLEdBQUUsVUFBUyxVQUFTLE9BQU0sT0FBTSxLQUFJLFVBQVMsVUFBUyxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxNQUFLLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxNQUFLLFNBQVEsTUFBSyxTQUFRLE1BQUssU0FBUSxLQUFJLFNBQVEsS0FBSSxTQUFRLEtBQUksU0FBUSxLQUFJLFNBQVEsSUFBRyxTQUFRLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFFBQVE7QUFBRSxtQkFBUyxFQUFFRCxJQUFFO0FBQUMsa0JBQU1DLEtBQUUsQ0FBQztBQUFFLFlBQUFELEdBQUUsT0FBTztBQUFFLGdCQUFJRSxLQUFFRixHQUFFLEtBQUssR0FBRUcsS0FBRUQsR0FBRTtBQUFLLGdCQUFHRCxHQUFFLElBQUVDLEdBQUUsT0FBTUMsTUFBRyxJQUFHRCxLQUFFRixHQUFFLEtBQUssR0FBRUUsR0FBRSxRQUFNQyxHQUFFLE9BQU0sSUFBSSxNQUFNLHlDQUF1Q0EsS0FBRSxjQUFZRCxHQUFFLE9BQUssR0FBRztBQUFFLG1CQUFPRCxHQUFFLElBQUVDLEdBQUUsT0FBTUMsTUFBRyxJQUFHRCxLQUFFRixHQUFFLEtBQUssR0FBRUUsR0FBRSxRQUFNQyxNQUFHSCxHQUFFLE9BQU8sR0FBRUMsT0FBSUEsR0FBRSxJQUFFQyxHQUFFLE9BQU1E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RUFBRSxhQUFhLEtBQUssV0FBVyxHQUFHO0FBQUEsVUFDbEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsUUFDbEM7QUFBQSxNQUNGO0FBQUEsTUFDQTtBQUFBLFFBQ0UsZ0JBQWdCO0FBQUEsUUFDaEIsT0FBTztBQUFBLFVBQ0wsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEtBQUssV0FBVyxHQUFHO0FBQUEsVUFDbEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsUUFDbkM7QUFBQSxNQUNGO0FBQUEsTUFDQTtBQUFBLFFBQ0UsZ0JBQWdCO0FBQUEsUUFDaEIsT0FBTztBQUFBLFVBQ0wsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEtBQUssV0FBVyxHQUFHO0FBQUEsVUFDbEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxHQUFHO0FBQUEsVUFDaEMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FBVyxJQUFJO0FBQUEsVUFDakMsRUFBRSxhQUFhLEdBQUcsV0FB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QUM7QUFDRCxRQUFJO0FBQ0YsWUFBTSxPQUFPO0FBQUEsUUFDWCxnQ0FBZ0MsbUJBQW1CLFFBQVEsSUFBSSxDQUFDO0FBQUEsTUFDbEU7QUFDQSxZQUFNLE1BQU0sTUFBTSxPQUFPLFlBQVksV0FBVyxFQUFFLGlCQUFpQixNQUFNLFVBQVUsS0FBSyxDQUFDO0FBQ3pGLHNCQUFBQyxRQUFHLGNBQWMsVUFBVSxPQUFPLEtBQUssR0FBRyxDQUFDO0FBQzNDLGFBQU8sRUFBRSxNQUFNLFNBQVM7QUFBQSxJQUMxQixVQUFFO0FBQ0EsYUFBTyxRQUFRO0FBQUEsSUFDakI7QUFBQSxFQUNGLENBQUM7QUFDSDtBQUVBLFNBQVMsZUFBZTtBQUN0QixRQUFNLElBQUksK0JBQWM7QUFBQSxJQUN0QixPQUFPO0FBQUEsSUFDUCxRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixXQUFXO0FBQUEsSUFDWCxpQkFBaUI7QUFBQSxJQUNqQixpQkFBaUI7QUFBQSxJQUNqQixnQkFBZ0I7QUFBQSxNQUNkLFNBQVMsa0JBQUFELFFBQUssS0FBSyxXQUFXLGFBQWE7QUFBQSxNQUMzQyxrQkFBa0I7QUFBQSxNQUNsQixpQkFBaUI7QUFBQSxJQUNuQjtBQUFBLEVBQ0YsQ0FBQztBQUVELE1BQUksT0FBTztBQUNULFFBQUksUUFBUSx1QkFBdUI7QUFDbkMsUUFBSSxZQUFZLGFBQWEsRUFBRSxNQUFNLFNBQVMsQ0FBQztBQUFBLEVBQ2pELE9BQU87QUFDTCxRQUFJLFNBQVMsa0JBQUFBLFFBQUssS0FBSyxXQUFXLE1BQU0sUUFBUSxZQUFZLENBQUM7QUFBQSxFQUMvRDtBQUNGO0FBRUEscUJBQUksVUFBVSxFQUFFLEtBQUssTUFBTTtBQUN6QixjQUFZO0FBQ1osY0FBWTtBQUNaLGVBQWE7QUFDYix1QkFBSSxHQUFHLFlBQVksTUFBTTtBQUN2QixRQUFJLCtCQUFjLGNBQWMsRUFBRSxXQUFXLEVBQUcsY0FBYTtBQUFBLEVBQy9ELENBQUM7QUFDSCxDQUFDO0FBRUQscUJBQUksR0FBRyxxQkFBcUIsTUFBTTtBQUNoQyxNQUFJLFFBQVEsYUFBYSxTQUFVLHNCQUFJLEtBQUs7QUFDOUMsQ0FBQzsiLAogICJuYW1lcyI6IFsiZXhwb3J0cyIsICJtb2R1bGUiLCAiZSIsICJhIiwgInQiLCAiciIsICJuIiwgInMiLCAibyIsICJsIiwgInUiLCAiZCIsICJjIiwgImkiLCAiaCIsICJ4IiwgImsiLCAidiIsICJmIiwgInAiLCAiYiIsICJpbXBvcnRfZWxlY3Ryb24iLCAiaW1wb3J0X25vZGVfcGF0aCIsICJpbXBvcnRfbm9kZV9mcyIsICJEeGZQYXJzZXIiLCAiZnMiLCAicGF0aCIsICJkYiIsICJwYXRoIiwgImZzIl0KfQo=
