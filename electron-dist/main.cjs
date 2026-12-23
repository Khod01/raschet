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
      setState({ status: "available", version: ver, mode: "manual", url: rel.html_url, error: void 0 });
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
function defaultTariffs() {
  return {
    wasteRate: 0.15,
    bendEach: 40,
    zincPerTon: 36e3,
    markupPct: 0,
    pierceEach: 10,
    gapByThickness: [
      { maxMm: 2, gapMm: 3 },
      { maxMm: 6, gapMm: 5 },
      { maxMm: 12, gapMm: 6 },
      { maxMm: Infinity, gapMm: 8 }
    ],
    cutPerMeter: 35,
    cutPriceTiers: [
      { maxMm: 2, pricePerMeter: 28 },
      { maxMm: 6, pricePerMeter: 35 },
      { maxMm: 12, pricePerMeter: 49 },
      { maxMm: Infinity, pricePerMeter: 70 }
    ],
    weldPerMeter: 800,
    weldPriceTiers: [
      { legMm: 3, pricePerMeter: 640 },
      { legMm: 4, pricePerMeter: 800 },
      { legMm: 5, pricePerMeter: 1040 },
      { legMm: Infinity, pricePerMeter: 1360 }
    ]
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
        { maxMm: 2, pricePerTon: 8e4 },
        { maxMm: 4, pricePerTon: 75e3 },
        { maxMm: 8, pricePerTon: 72e3 },
        { maxMm: Infinity, pricePerTon: 7e4 }
      ],
      noZinc: false
    },
    { id: "09g2s", name: "09\u04132\u0421 (\u043D\u0438\u0437\u043A\u043E\u043B\u0435\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F)", density: 7850, pricePerTon: 82e3, noZinc: false },
    { id: "inox", name: "\u041D\u0435\u0440\u0436\u0430\u0432\u0435\u0439\u043A\u0430 AISI 304", density: 7900, pricePerTon: 26e4, noZinc: true },
    { id: "alu", name: "\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439 \u0410\u041C\u0433", density: 2700, pricePerTon: 32e4, noZinc: true }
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

// src/core/store.ts
var KEY_MASK = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
function normalizeTiers(arr, key) {
  const clean = arr.filter((r, i) => {
    if (i === arr.length - 1) return true;
    const v2 = r[key];
    return v2 != null && Number.isFinite(v2);
  });
  if (!clean.length) return clean;
  const last = clean[clean.length - 1];
  const v = last[key];
  if (v !== Infinity) {
    clean[clean.length - 1] = { ...last, [key]: Infinity };
  }
  return clean;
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
  const full = {
    ...s,
    // модель зафиксирована: выбор пользователю недоступен
    model: DEFAULT_MODEL,
    sheet: s.sheet ?? defaultSheet(),
    tariffs: migrateTariffs(s.tariffs, d)
  };
  full.materials = full.materials.map(
    (m) => m.priceTiers?.length ? { ...m, priceTiers: normalizeTiers(m.priceTiers, "maxMm") } : m
  );
  full.apiKey = decryptSecret(full.apiKey);
  if (opts?.maskKey && full.apiKey) full.apiKey = KEY_MASK;
  return full;
}
function migrateTariffs(stored, d) {
  const old = stored ?? {};
  let cutTiers = stored?.cutPriceTiers?.length ? stored.cutPriceTiers : [];
  let weldTiers = stored?.weldPriceTiers?.length ? stored.weldPriceTiers : [];
  if (!cutTiers.length && old.cutThicknessK?.length) {
    cutTiers = old.cutThicknessK.map((r) => ({
      maxMm: r.maxMm,
      pricePerMeter: roundM(r.k * (stored?.cutPerMeter ?? d.cutPerMeter))
    }));
  }
  if (!weldTiers.length && old.weldLegK?.length) {
    weldTiers = old.weldLegK.map((r) => ({
      legMm: r.legMm,
      pricePerMeter: roundM(r.k * (stored?.weldPerMeter ?? d.weldPerMeter))
    }));
  }
  return {
    ...d,
    ...stored,
    pierceEach: stored?.pierceEach ?? d.pierceEach,
    gapByThickness: normalizeTiers(
      stored?.gapByThickness?.length ? stored.gapByThickness : d.gapByThickness,
      "maxMm"
    ),
    cutPriceTiers: normalizeTiers(cutTiers, "maxMm"),
    weldPriceTiers: normalizeTiers(weldTiers, "legMm"),
    cutThicknessK: void 0,
    weldLegK: void 0
  };
}
var roundM = (x) => Math.round(x * 100) / 100;
function saveSettings(db2, s) {
  const stored = s.apiKey === KEY_MASK ? { ...s, apiKey: getSettings(db2).apiKey } : s;
  const out = {
    ...stored,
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL2R4Zi1wYXJzZXIvZGlzdC9keGYtcGFyc2VyLmpzIiwgIi4uL2VsZWN0cm9uL21haW4udHMiLCAiLi4vZWxlY3Ryb24vemVuLnRzIiwgIi4uL2VsZWN0cm9uL3VwZGF0ZXIudHMiLCAiLi4vc3JjL2NvcmUvdXBkYXRlLnRzIiwgIi4uL3NyYy9jb3JlL2R4Zi50cyIsICIuLi9zcmMvY29yZS9zdG9yZS50cyIsICIuLi9zcmMvY29yZS9kZWZhdWx0cy50cyIsICIuLi9zcmMvY29yZS9jcnlwdG8udHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIiFmdW5jdGlvbihlLGEpe1wib2JqZWN0XCI9PXR5cGVvZiBleHBvcnRzJiZcIm9iamVjdFwiPT10eXBlb2YgbW9kdWxlP21vZHVsZS5leHBvcnRzPWEoKTpcImZ1bmN0aW9uXCI9PXR5cGVvZiBkZWZpbmUmJmRlZmluZS5hbWQ/ZGVmaW5lKFtdLGEpOlwib2JqZWN0XCI9PXR5cGVvZiBleHBvcnRzP2V4cG9ydHMuRHhmUGFyc2VyPWEoKTplLkR4ZlBhcnNlcj1hKCl9KFwidW5kZWZpbmVkXCIhPXR5cGVvZiBzZWxmP3NlbGY6dGhpcywoZnVuY3Rpb24oKXtyZXR1cm4oKCk9Pnt2YXIgZT17NDM6ZnVuY3Rpb24oZSxhLHQpe3ZhciByLG47IWZ1bmN0aW9uKHMsbyl7XCJ1c2Ugc3RyaWN0XCI7dm9pZCAwPT09KG49XCJmdW5jdGlvblwiPT10eXBlb2Yocj1mdW5jdGlvbigpe3ZhciBlPWZ1bmN0aW9uKCl7fSxhPVwidW5kZWZpbmVkXCIsdD10eXBlb2Ygd2luZG93IT09YSYmdHlwZW9mIHdpbmRvdy5uYXZpZ2F0b3IhPT1hJiYvVHJpZGVudFxcL3xNU0lFIC8udGVzdCh3aW5kb3cubmF2aWdhdG9yLnVzZXJBZ2VudCkscj1bXCJ0cmFjZVwiLFwiZGVidWdcIixcImluZm9cIixcIndhcm5cIixcImVycm9yXCJdO2Z1bmN0aW9uIG4oZSxhKXt2YXIgdD1lW2FdO2lmKFwiZnVuY3Rpb25cIj09dHlwZW9mIHQuYmluZClyZXR1cm4gdC5iaW5kKGUpO3RyeXtyZXR1cm4gRnVuY3Rpb24ucHJvdG90eXBlLmJpbmQuY2FsbCh0LGUpfWNhdGNoKGEpe3JldHVybiBmdW5jdGlvbigpe3JldHVybiBGdW5jdGlvbi5wcm90b3R5cGUuYXBwbHkuYXBwbHkodCxbZSxhcmd1bWVudHNdKX19fWZ1bmN0aW9uIHMoKXtjb25zb2xlLmxvZyYmKGNvbnNvbGUubG9nLmFwcGx5P2NvbnNvbGUubG9nLmFwcGx5KGNvbnNvbGUsYXJndW1lbnRzKTpGdW5jdGlvbi5wcm90b3R5cGUuYXBwbHkuYXBwbHkoY29uc29sZS5sb2csW2NvbnNvbGUsYXJndW1lbnRzXSkpLGNvbnNvbGUudHJhY2UmJmNvbnNvbGUudHJhY2UoKX1mdW5jdGlvbiBvKHIpe3JldHVyblwiZGVidWdcIj09PXImJihyPVwibG9nXCIpLHR5cGVvZiBjb25zb2xlIT09YSYmKFwidHJhY2VcIj09PXImJnQ/czp2b2lkIDAhPT1jb25zb2xlW3JdP24oY29uc29sZSxyKTp2b2lkIDAhPT1jb25zb2xlLmxvZz9uKGNvbnNvbGUsXCJsb2dcIik6ZSl9ZnVuY3Rpb24gYyhhLHQpe2Zvcih2YXIgbj0wO248ci5sZW5ndGg7bisrKXt2YXIgcz1yW25dO3RoaXNbc109bjxhP2U6dGhpcy5tZXRob2RGYWN0b3J5KHMsYSx0KX10aGlzLmxvZz10aGlzLmRlYnVnfWZ1bmN0aW9uIGwoZSx0LHIpe3JldHVybiBmdW5jdGlvbigpe3R5cGVvZiBjb25zb2xlIT09YSYmKGMuY2FsbCh0aGlzLHQsciksdGhpc1tlXS5hcHBseSh0aGlzLGFyZ3VtZW50cykpfX1mdW5jdGlvbiBpKGUsYSx0KXtyZXR1cm4gbyhlKXx8bC5hcHBseSh0aGlzLGFyZ3VtZW50cyl9ZnVuY3Rpb24gdShlLHQsbil7dmFyIHMsbz10aGlzLGw9XCJsb2dsZXZlbFwiO2Z1bmN0aW9uIHUoKXt2YXIgZTtpZih0eXBlb2Ygd2luZG93IT09YSYmbCl7dHJ5e2U9d2luZG93LmxvY2FsU3RvcmFnZVtsXX1jYXRjaChlKXt9aWYodHlwZW9mIGU9PT1hKXRyeXt2YXIgdD13aW5kb3cuZG9jdW1lbnQuY29va2llLHI9dC5pbmRleE9mKGVuY29kZVVSSUNvbXBvbmVudChsKStcIj1cIik7LTEhPT1yJiYoZT0vXihbXjtdKykvLmV4ZWModC5zbGljZShyKSlbMV0pfWNhdGNoKGUpe31yZXR1cm4gdm9pZCAwPT09by5sZXZlbHNbZV0mJihlPXZvaWQgMCksZX19XCJzdHJpbmdcIj09dHlwZW9mIGU/bCs9XCI6XCIrZTpcInN5bWJvbFwiPT10eXBlb2YgZSYmKGw9dm9pZCAwKSxvLm5hbWU9ZSxvLmxldmVscz17VFJBQ0U6MCxERUJVRzoxLElORk86MixXQVJOOjMsRVJST1I6NCxTSUxFTlQ6NX0sby5tZXRob2RGYWN0b3J5PW58fGksby5nZXRMZXZlbD1mdW5jdGlvbigpe3JldHVybiBzfSxvLnNldExldmVsPWZ1bmN0aW9uKHQsbil7aWYoXCJzdHJpbmdcIj09dHlwZW9mIHQmJnZvaWQgMCE9PW8ubGV2ZWxzW3QudG9VcHBlckNhc2UoKV0mJih0PW8ubGV2ZWxzW3QudG9VcHBlckNhc2UoKV0pLCEoXCJudW1iZXJcIj09dHlwZW9mIHQmJnQ+PTAmJnQ8PW8ubGV2ZWxzLlNJTEVOVCkpdGhyb3dcImxvZy5zZXRMZXZlbCgpIGNhbGxlZCB3aXRoIGludmFsaWQgbGV2ZWw6IFwiK3Q7aWYocz10LCExIT09biYmZnVuY3Rpb24oZSl7dmFyIHQ9KHJbZV18fFwic2lsZW50XCIpLnRvVXBwZXJDYXNlKCk7aWYodHlwZW9mIHdpbmRvdyE9PWEmJmwpe3RyeXtyZXR1cm4gdm9pZCh3aW5kb3cubG9jYWxTdG9yYWdlW2xdPXQpfWNhdGNoKGUpe310cnl7d2luZG93LmRvY3VtZW50LmNvb2tpZT1lbmNvZGVVUklDb21wb25lbnQobCkrXCI9XCIrdCtcIjtcIn1jYXRjaChlKXt9fX0odCksYy5jYWxsKG8sdCxlKSx0eXBlb2YgY29uc29sZT09PWEmJnQ8by5sZXZlbHMuU0lMRU5UKXJldHVyblwiTm8gY29uc29sZSBhdmFpbGFibGUgZm9yIGxvZ2dpbmdcIn0sby5zZXREZWZhdWx0TGV2ZWw9ZnVuY3Rpb24oZSl7dSgpfHxvLnNldExldmVsKGUsITEpfSxvLmVuYWJsZUFsbD1mdW5jdGlvbihlKXtvLnNldExldmVsKG8ubGV2ZWxzLlRSQUNFLGUpfSxvLmRpc2FibGVBbGw9ZnVuY3Rpb24oZSl7by5zZXRMZXZlbChvLmxldmVscy5TSUxFTlQsZSl9O3ZhciBkPXUoKTtudWxsPT1kJiYoZD1udWxsPT10P1wiV0FSTlwiOnQpLG8uc2V0TGV2ZWwoZCwhMSl9dmFyIGQ9bmV3IHUsdj17fTtkLmdldExvZ2dlcj1mdW5jdGlvbihlKXtpZihcInN5bWJvbFwiIT10eXBlb2YgZSYmXCJzdHJpbmdcIiE9dHlwZW9mIGV8fFwiXCI9PT1lKXRocm93IG5ldyBUeXBlRXJyb3IoXCJZb3UgbXVzdCBzdXBwbHkgYSBuYW1lIHdoZW4gY3JlYXRpbmcgYSBsb2dnZXIuXCIpO3ZhciBhPXZbZV07cmV0dXJuIGF8fChhPXZbZV09bmV3IHUoZSxkLmdldExldmVsKCksZC5tZXRob2RGYWN0b3J5KSksYX07dmFyIGI9dHlwZW9mIHdpbmRvdyE9PWE/d2luZG93LmxvZzp2b2lkIDA7cmV0dXJuIGQubm9Db25mbGljdD1mdW5jdGlvbigpe3JldHVybiB0eXBlb2Ygd2luZG93IT09YSYmd2luZG93LmxvZz09PWQmJih3aW5kb3cubG9nPWIpLGR9LGQuZ2V0TG9nZ2Vycz1mdW5jdGlvbigpe3JldHVybiB2fSxkLmRlZmF1bHQ9ZCxkfSk/ci5jYWxsKGEsdCxhLGUpOnIpfHwoZS5leHBvcnRzPW4pfSgpfX0sYT17fTtmdW5jdGlvbiB0KHIpe3ZhciBuPWFbcl07aWYodm9pZCAwIT09bilyZXR1cm4gbi5leHBvcnRzO3ZhciBzPWFbcl09e2V4cG9ydHM6e319O3JldHVybiBlW3JdLmNhbGwocy5leHBvcnRzLHMscy5leHBvcnRzLHQpLHMuZXhwb3J0c310Lm49ZT0+e3ZhciBhPWUmJmUuX19lc01vZHVsZT8oKT0+ZS5kZWZhdWx0OigpPT5lO3JldHVybiB0LmQoYSx7YX0pLGF9LHQuZD0oZSxhKT0+e2Zvcih2YXIgciBpbiBhKXQubyhhLHIpJiYhdC5vKGUscikmJk9iamVjdC5kZWZpbmVQcm9wZXJ0eShlLHIse2VudW1lcmFibGU6ITAsZ2V0OmFbcl19KX0sdC5vPShlLGEpPT5PYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwoZSxhKTt2YXIgcj17fTtyZXR1cm4oKCk9PntcInVzZSBzdHJpY3RcIjt0LmQocix7RHhmUGFyc2VyOigpPT5UfSk7Y2xhc3MgZXtjb25zdHJ1Y3RvcihlKXt0aGlzLl9wb2ludGVyPTAsdGhpcy5fZW9mPSExLHRoaXMuX2RhdGE9ZX1uZXh0KCl7aWYoIXRoaXMuaGFzTmV4dCgpKXRocm93IHRoaXMuX2VvZj9uZXcgRXJyb3IoXCJDYW5ub3QgY2FsbCAnbmV4dCcgYWZ0ZXIgRU9GIGdyb3VwIGhhcyBiZWVuIHJlYWRcIik6bmV3IEVycm9yKFwiVW5leHBlY3RlZCBlbmQgb2YgaW5wdXQ6IEVPRiBncm91cCBub3QgcmVhZCBiZWZvcmUgZW5kIG9mIGZpbGUuIEVuZGVkIG9uIGNvZGUgXCIrdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSk7Y29uc3QgZT17Y29kZTpwYXJzZUludCh0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKX07cmV0dXJuIHRoaXMuX3BvaW50ZXIrKyxlLnZhbHVlPWEoZS5jb2RlLHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0udHJpbSgpKSx0aGlzLl9wb2ludGVyKyssMD09PWUuY29kZSYmXCJFT0ZcIj09PWUudmFsdWUmJih0aGlzLl9lb2Y9ITApLHRoaXMubGFzdFJlYWRHcm91cD1lLGV9cGVlaygpe2lmKCF0aGlzLmhhc05leHQoKSl0aHJvdyB0aGlzLl9lb2Y/bmV3IEVycm9yKFwiQ2Fubm90IGNhbGwgJ25leHQnIGFmdGVyIEVPRiBncm91cCBoYXMgYmVlbiByZWFkXCIpOm5ldyBFcnJvcihcIlVuZXhwZWN0ZWQgZW5kIG9mIGlucHV0OiBFT0YgZ3JvdXAgbm90IHJlYWQgYmVmb3JlIGVuZCBvZiBmaWxlLiBFbmRlZCBvbiBjb2RlIFwiK3RoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0pO2NvbnN0IGU9e2NvZGU6cGFyc2VJbnQodGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSl9O3JldHVybiBlLnZhbHVlPWEoZS5jb2RlLHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcisxXS50cmltKCkpLGV9cmV3aW5kKGU9MSl7dGhpcy5fcG9pbnRlcj10aGlzLl9wb2ludGVyLTIqZX1oYXNOZXh0KCl7cmV0dXJuISh0aGlzLl9lb2Z8fHRoaXMuX3BvaW50ZXI+dGhpcy5fZGF0YS5sZW5ndGgtMil9aXNFT0YoKXtyZXR1cm4gdGhpcy5fZW9mfX1mdW5jdGlvbiBhKGUsYSl7cmV0dXJuIGU8PTk/YTplPj0xMCYmZTw9NTk/cGFyc2VGbG9hdChhKTplPj02MCYmZTw9OTk/cGFyc2VJbnQoYSk6ZT49MTAwJiZlPD0xMDk/YTplPj0xMTAmJmU8PTE0OT9wYXJzZUZsb2F0KGEpOmU+PTE2MCYmZTw9MTc5P3BhcnNlSW50KGEpOmU+PTIxMCYmZTw9MjM5P3BhcnNlRmxvYXQoYSk6ZT49MjcwJiZlPD0yODk/cGFyc2VJbnQoYSk6ZT49MjkwJiZlPD0yOTk/ZnVuY3Rpb24oZSl7aWYoXCIwXCI9PT1lKXJldHVybiExO2lmKFwiMVwiPT09ZSlyZXR1cm4hMDt0aHJvdyBUeXBlRXJyb3IoXCJTdHJpbmcgJ1wiK2UrXCInIGNhbm5vdCBiZSBjYXN0IHRvIEJvb2xlYW4gdHlwZVwiKX0oYSk6ZT49MzAwJiZlPD0zNjk/YTplPj0zNzAmJmU8PTM4OT9wYXJzZUludChhKTplPj0zOTAmJmU8PTM5OT9hOmU+PTQwMCYmZTw9NDA5P3BhcnNlSW50KGEpOmU+PTQxMCYmZTw9NDE5P2E6ZT49NDIwJiZlPD00Mjk/cGFyc2VJbnQoYSk6ZT49NDMwJiZlPD00Mzk/YTplPj00NDAmJmU8PTQ1OT9wYXJzZUludChhKTplPj00NjAmJmU8PTQ2OT9wYXJzZUZsb2F0KGEpOmU+PTQ3MCYmZTw9NDgxfHw5OTk9PT1lfHxlPj0xZTMmJmU8PTEwMDk/YTplPj0xMDEwJiZlPD0xMDU5P3BhcnNlRmxvYXQoYSk6ZT49MTA2MCYmZTw9MTA3MT9wYXJzZUludChhKTooY29uc29sZS5sb2coXCJXQVJOSU5HOiBHcm91cCBjb2RlIGRvZXMgbm90IGhhdmUgYSBkZWZpbmVkIHR5cGU6ICVqXCIse2NvZGU6ZSx2YWx1ZTphfSksYSl9Y29uc3Qgbj1bMCwxNjcxMTY4MCwxNjc3Njk2MCw2NTI4MCw2NTUzNSwyNTUsMTY3MTE5MzUsMTY3NzcyMTUsODQyMTUwNCwxMjYzMjI1NiwxNjcxMTY4MCwxNjc0NDMxOSwxMzM2OTM0NCwxMzM5NTU1OCwxMDAyNzAwOCwxMDA0NjU0MCw4MzIzMDcyLDgzMzkyNjMsNDk4MDczNiw0OTkwNTAyLDE2NzI3ODA4LDE2NzUyNTExLDEzMzgyNDAwLDEzNDAxOTU4LDEwMDM2NzM2LDEwMDUxNDA0LDgzMzEwMDgsODM0MzM1OSw0OTg1NjAwLDQ5OTI4MDYsMTY3NDQxOTIsMTY3NjA3MDMsMTMzOTU0NTYsMTM0MDg2MTQsMTAwNDY0NjQsMTAwNTYyNjgsODMzOTIwMCw4MzQ3NDU1LDQ5OTA0NjQsNDk5NTM2NiwxNjc2MDU3NiwxNjc2ODg5NSwxMzQwODUxMiwxMzQxNTAxNCwxMDA1NjE5MiwxMDA2MTEzMiw4MzQ3MzkyLDgzNTE1NTEsNDk5NTMyOCw0OTk3NjcwLDE2Nzc2OTYwLDE2Nzc3MDg3LDEzNDIxNTY4LDEzNDIxNjcwLDEwMDAwMzg0LDEwMDAwNDYwLDgzNTU1ODQsODM1NTY0Nyw1MDAwMTkyLDUwMDAyMzAsMTI1ODI2NTYsMTQ2Nzk5MzUsMTAwNzkyMzIsMTE3MTc3MzQsNzUxMDAxNiw4NzU1Mjc2LDYyNTg0MzIsNzMwNzA3MSwzNzU1MDA4LDQzNDQ4NzAsODM4ODM1MiwxMjU4Mjc4Myw2NzM2ODk2LDEwMDc5MzM0LDUwMTk2NDgsNzUxMDA5Miw0MTYxMjgwLDYyNTg0OTUsMjUwOTgyNCwzNzU1MDQ2LDQxOTQwNDgsMTA0ODU2MzEsMzM5NDU2MCw4Mzc1Mzk4LDI1MjkyODAsNjI2NDkwOCwyMDY0MTI4LDUyMDk5MTksMTI2NDY0MCwzMDk5Njg2LDY1MjgwLDgzODg0NzksNTIyMjQsNjczNjk5OCwzODkxMiw1MDE5NzI0LDMyNTEyLDQxNjEzNDMsMTk0NTYsMjUwOTg2Miw2NTM0Myw4Mzg4NTExLDUyMjc1LDY3MzcwMjMsMzg5NTAsNTAxOTc0MywzMjU0Myw0MTYxMzU5LDE5NDc1LDI1MDk4NzEsNjU0MDcsODM4ODU0Myw1MjMyNiw2NzM3MDQ5LDM4OTg4LDUwMTk3NjIsMzI1NzUsNDE2MTM3NSwxOTQ5NCwyNTA5ODgxLDY1NDcxLDgzODg1NzUsNTIzNzcsNjczNzA3NCwzOTAyNiw1MDE5NzgxLDMyNjA3LDQxNjEzOTEsMTk1MTMsMjUwOTg5MCw2NTUzNSw4Mzg4NjA3LDUyNDI4LDY3MzcxMDAsMzkwNjQsNTAxOTgwMCwzMjYzOSw0MTYxNDA3LDE5NTMyLDI1MDk5MDAsNDkxNTEsODM4MDQxNSwzOTM3Miw2NzMwNDQ0LDI5MzM2LDUwMTQ5MzYsMjQ0NDcsNDE1NzMxMSwxNDY2OCwyNTA3MzQwLDMyNzY3LDgzNzIyMjMsMjYzMTYsNjcyNDA0NCwxOTYwOCw1MDEwMDcyLDE2MjU1LDQxNTMyMTUsOTgwNCwyNTA1MDM2LDE2MzgzLDgzNjQwMzEsMTMyNjAsNjcxNzM4OCw5ODgwLDUwMDUyMDgsODA2Myw0MTQ5MTE5LDQ5NDAsMjUwMjQ3NiwyNTUsODM1NTgzOSwyMDQsNjcxMDk4OCwxNTIsNTAwMDM0NCwxMjcsNDE0NTAyMyw3NiwyNTAwMTcyLDQxMjkwMjMsMTA0NTI5OTEsMzM0MjU0MCw4MzQ5Mzg4LDI0OTA1MjAsNjI0NTUyOCwyMDMxNzQzLDUxOTM1OTksMTI0NTI2MCwzMDg5OTk2LDgzMjMzMjcsMTI1NTAxNDMsNjY4NDg3NiwxMDA1MzMyNCw0OTgwODg4LDc0OTA3MTIsNDEyODg5NSw2MjQyMTc1LDI0OTA0NDQsMzc0NTM1NiwxMjUxNzYzMSwxNDY0NzI5NSwxMDAyNzIxMiwxMTY5MTcyNCw3NDcxMjU2LDg3MzU4OTYsNjIyNjA0Nyw3MjkwNzUxLDM3MzU2MjgsNDMzNTE4MCwxNjcxMTkzNSwxNjc0NDQ0NywxMzM2OTU0OCwxMzM5NTY2MCw5OTYxNjI0LDk5ODEwODAsODMyMzE5OSw4MzM5MzI3LDQ5ODA4MTIsNDk5MDU0MCwxNjcxMTg3MSwxNjc0NDQxNSwxMzM2OTQ5NywxMzM5NTYzNCw5OTYxNTg2LDk5ODEwNjEsODMyMzE2Nyw4MzM5MzExLDQ5ODA3OTMsNDk5MDUzMCwxNjcxMTgwNywxNjc0NDM4MywxMzM2OTQ0NiwxMzM5NTYwOSw5OTYxNTQ4LDk5ODEwNDIsODMyMzEzNSw4MzM5Mjk1LDQ5ODA3NzQsNDk5MDUyMSwxNjcxMTc0MywxNjc0NDM1MSwxMzM2OTM5NSwxMzM5NTU4Myw5OTYxNTEwLDk5ODEwMjMsODMyMzEwMyw4MzM5Mjc5LDQ5ODA3NTUsNDk5MDUxMSwzMzU1NDQzLDU5ODcxNjMsODY4NDY3NiwxMTM4MjE4OSwxNDA3OTcwMiwxNjc3NzIxNV07ZnVuY3Rpb24gcyhlKXtjb25zdCBhPXt9O2UucmV3aW5kKCk7bGV0IHQ9ZS5uZXh0KCkscj10LmNvZGU7aWYoYS54PXQudmFsdWUscis9MTAsdD1lLm5leHQoKSx0LmNvZGUhPXIpdGhyb3cgbmV3IEVycm9yKFwiRXhwZWN0ZWQgY29kZSBmb3IgcG9pbnQgdmFsdWUgdG8gYmUgXCIrcitcIiBidXQgZ290IFwiK3QuY29kZStcIi5cIik7cmV0dXJuIGEueT10LnZhbHVlLHIrPTEwLHQ9ZS5uZXh0KCksdC5jb2RlIT1yPyhlLnJld2luZCgpLGEpOihhLno9dC52YWx1ZSxhKX1mdW5jdGlvbiBvKGUsYSx0KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDA6ZS50eXBlPWEudmFsdWU7YnJlYWs7Y2FzZSA1OmUuaGFuZGxlPWEudmFsdWU7YnJlYWs7Y2FzZSA2OmUubGluZVR5cGU9YS52YWx1ZTticmVhaztjYXNlIDg6ZS5sYXllcj1hLnZhbHVlO2JyZWFrO2Nhc2UgNDg6ZS5saW5lVHlwZVNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA2MDplLnZpc2libGU9MD09PWEudmFsdWU7YnJlYWs7Y2FzZSA2MjplLmNvbG9ySW5kZXg9YS52YWx1ZSxlLmNvbG9yPShyPU1hdGguYWJzKGEudmFsdWUpLG5bcl0pO2JyZWFrO2Nhc2UgNjc6ZS5pblBhcGVyU3BhY2U9MCE9PWEudmFsdWU7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7Y2FzZSAxMDE6Zm9yKDswIT1hLmNvZGU7KWE9dC5uZXh0KCk7dC5yZXdpbmQoKTticmVhaztjYXNlIDMzMDplLm93bmVySGFuZGxlPWEudmFsdWU7YnJlYWs7Y2FzZSAzNDc6ZS5tYXRlcmlhbE9iamVjdEhhbmRsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMzcwOmUubGluZXdlaWdodD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDIwOmUuY29sb3I9YS52YWx1ZTticmVhaztjYXNlIDFlMzplLmV4dGVuZGVkRGF0YT1lLmV4dGVuZGVkRGF0YXx8e30sZS5leHRlbmRlZERhdGEuY3VzdG9tU3RyaW5ncz1lLmV4dGVuZGVkRGF0YS5jdXN0b21TdHJpbmdzfHxbXSxlLmV4dGVuZGVkRGF0YS5jdXN0b21TdHJpbmdzLnB1c2goYS52YWx1ZSk7YnJlYWs7Y2FzZSAxMDAxOmUuZXh0ZW5kZWREYXRhPWUuZXh0ZW5kZWREYXRhfHx7fSxlLmV4dGVuZGVkRGF0YS5hcHBsaWNhdGlvbk5hbWU9YS52YWx1ZTticmVhaztkZWZhdWx0OnJldHVybiExfXZhciByO3JldHVybiEwfWNsYXNzIGN7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCIzREZBQ0VcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgNzA6dC5zaGFwZT0xPT0oMSZhLnZhbHVlKSx0Lmhhc0NvbnRpbnVvdXNMaW5ldHlwZVBhdHRlcm49MTI4PT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgMTA6dC52ZXJ0aWNlcz1sKGUsYSksYT1lLmxhc3RSZWFkR3JvdXA7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1mdW5jdGlvbiBsKGUsYSl7dmFyIHQ9W10scj0hMSxuPSExO2ZvcihsZXQgbz0wO288PTQ7bysrKXtmb3IodmFyIHM9e307IWUuaXNFT0YoKSYmMCE9PWEuY29kZSYmIW47KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOmNhc2UgMTE6Y2FzZSAxMjpjYXNlIDEzOmlmKHIpe249ITA7Y29udGludWV9cy54PWEudmFsdWUscj0hMDticmVhaztjYXNlIDIwOmNhc2UgMjE6Y2FzZSAyMjpjYXNlIDIzOnMueT1hLnZhbHVlO2JyZWFrO2Nhc2UgMzA6Y2FzZSAzMTpjYXNlIDMyOmNhc2UgMzM6cy56PWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpyZXR1cm4gdH1hPWUubmV4dCgpfXQucHVzaChzKSxyPSExLG49ITF9cmV0dXJuIGUucmV3aW5kKCksdH1jbGFzcyBpe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiQVJDXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY2VudGVyPXMoZSk7YnJlYWs7Y2FzZSA0MDp0LnJhZGl1cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5zdGFydEFuZ2xlPU1hdGguUEkvMTgwKmEudmFsdWU7YnJlYWs7Y2FzZSA1MTp0LmVuZEFuZ2xlPU1hdGguUEkvMTgwKmEudmFsdWUsdC5hbmdsZUxlbmd0aD10LmVuZEFuZ2xlLXQuc3RhcnRBbmdsZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHV7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJBVFRERUZcIn1wYXJzZUVudGl0eShlLGEpe3ZhciB0PXt0eXBlOmEudmFsdWUsc2NhbGU6MSx0ZXh0U3R5bGU6XCJTVEFOREFSRFwifTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjp0LnRhZz1hLnZhbHVlO2JyZWFrO2Nhc2UgMzp0LnByb21wdD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzp0LnRleHRTdHlsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5zdGFydFBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0LmVuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSAzOTp0LnRoaWNrbmVzcz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDA6dC50ZXh0SGVpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LnNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSA1MTp0Lm9ibGlxdWVBbmdsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNzA6dC5pbnZpc2libGU9ISEoMSZhLnZhbHVlKSx0LmNvbnN0YW50PSEhKDImYS52YWx1ZSksdC52ZXJpZmljYXRpb25SZXF1aXJlZD0hISg0JmEudmFsdWUpLHQucHJlc2V0PSEhKDgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA3MTp0LmJhY2t3YXJkcz0hISgyJmEudmFsdWUpLHQubWlycm9yZWQ9ISEoNCZhLnZhbHVlKTticmVhaztjYXNlIDcyOnQuaG9yaXpvbnRhbEp1c3RpZmljYXRpb249YS52YWx1ZTticmVhaztjYXNlIDczOnQuZmllbGRMZW5ndGg9YS52YWx1ZTticmVhaztjYXNlIDc0OnQudmVydGljYWxKdXN0aWZpY2F0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb25YPWEudmFsdWU7YnJlYWs7Y2FzZSAyMjA6dC5leHRydXNpb25EaXJlY3Rpb25ZPWEudmFsdWU7YnJlYWs7Y2FzZSAyMzA6dC5leHRydXNpb25EaXJlY3Rpb25aPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBke2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiQ0lSQ0xFXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY2VudGVyPXMoZSk7YnJlYWs7Y2FzZSA0MDp0LnJhZGl1cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5zdGFydEFuZ2xlPU1hdGguUEkvMTgwKmEudmFsdWU7YnJlYWs7Y2FzZSA1MTpjb25zdCByPU1hdGguUEkvMTgwKmEudmFsdWU7cjx0LnN0YXJ0QW5nbGU/dC5hbmdsZUxlbmd0aD1yKzIqTWF0aC5QSS10LnN0YXJ0QW5nbGU6dC5hbmdsZUxlbmd0aD1yLXQuc3RhcnRBbmdsZSx0LmVuZEFuZ2xlPXI7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyB2e2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiRElNRU5TSU9OXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDI6dC5ibG9jaz1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5hbmNob3JQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5taWRkbGVPZlRleHQ9cyhlKTticmVhaztjYXNlIDEyOnQuaW5zZXJ0aW9uUG9pbnQ9cyhlKTticmVhaztjYXNlIDEzOnQubGluZWFyT3JBbmd1bGFyUG9pbnQxPXMoZSk7YnJlYWs7Y2FzZSAxNDp0LmxpbmVhck9yQW5ndWxhclBvaW50Mj1zKGUpO2JyZWFrO2Nhc2UgMTU6dC5kaWFtZXRlck9yUmFkaXVzUG9pbnQ9cyhlKTticmVhaztjYXNlIDE2OnQuYXJjUG9pbnQ9cyhlKTticmVhaztjYXNlIDcwOnQuZGltZW5zaW9uVHlwZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNzE6dC5hdHRhY2htZW50UG9pbnQ9YS52YWx1ZTticmVhaztjYXNlIDQyOnQuYWN0dWFsTWVhc3VyZW1lbnQ9YS52YWx1ZTticmVhaztjYXNlIDE6dC50ZXh0PWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LmFuZ2xlPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBie2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiRUxMSVBTRVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LmNlbnRlcj1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5tYWpvckF4aXNFbmRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgNDA6dC5heGlzUmF0aW89YS52YWx1ZTticmVhaztjYXNlIDQxOnQuc3RhcnRBbmdsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDI6dC5lbmRBbmdsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMjp0Lm5hbWU9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHB7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJJTlNFUlRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMjp0Lm5hbWU9YS52YWx1ZTticmVhaztjYXNlIDQxOnQueFNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mjp0LnlTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDM6dC56U2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDEwOnQucG9zaXRpb249cyhlKTticmVhaztjYXNlIDUwOnQucm90YXRpb249YS52YWx1ZTticmVhaztjYXNlIDcwOnQuY29sdW1uQ291bnQ9YS52YWx1ZTticmVhaztjYXNlIDcxOnQucm93Q291bnQ9YS52YWx1ZTticmVhaztjYXNlIDQ0OnQuY29sdW1uU3BhY2luZz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDU6dC5yb3dTcGFjaW5nPWEudmFsdWU7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGZ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWUsdmVydGljZXM6W119O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQudmVydGljZXMudW5zaGlmdChzKGUpKTticmVhaztjYXNlIDExOnQudmVydGljZXMucHVzaChzKGUpKTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTAwOmJyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3Mga3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkxXUE9MWUxJTkVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07bGV0IHI9MDtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAzODp0LmVsZXZhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgMzk6dC5kZXB0aD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzA6dC5zaGFwZT0xPT0oMSZhLnZhbHVlKSx0Lmhhc0NvbnRpbnVvdXNMaW5ldHlwZVBhdHRlcm49MTI4PT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgOTA6cj1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC52ZXJ0aWNlcz14KHIsZSk7YnJlYWs7Y2FzZSA0MzowIT09YS52YWx1ZSYmKHQud2lkdGg9YS52YWx1ZSk7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb25YPWEudmFsdWU7YnJlYWs7Y2FzZSAyMjA6dC5leHRydXNpb25EaXJlY3Rpb25ZPWEudmFsdWU7YnJlYWs7Y2FzZSAyMzA6dC5leHRydXNpb25EaXJlY3Rpb25aPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1mdW5jdGlvbiB4KGUsYSl7aWYoIWV8fGU8PTApdGhyb3cgRXJyb3IoXCJuIG11c3QgYmUgZ3JlYXRlciB0aGFuIDAgdmVydGljaWVzXCIpO2NvbnN0IHQ9W107bGV0IHI9ITEsbj0hMSxzPWEubGFzdFJlYWRHcm91cDtmb3IobGV0IG89MDtvPGU7bysrKXtjb25zdCBlPXt9O2Zvcig7IWEuaXNFT0YoKSYmMCE9PXMuY29kZSYmIW47KXtzd2l0Y2gocy5jb2RlKXtjYXNlIDEwOmlmKHIpe249ITA7Y29udGludWV9ZS54PXMudmFsdWUscj0hMDticmVhaztjYXNlIDIwOmUueT1zLnZhbHVlO2JyZWFrO2Nhc2UgMzA6ZS56PXMudmFsdWU7YnJlYWs7Y2FzZSA0MDplLnN0YXJ0V2lkdGg9cy52YWx1ZTticmVhaztjYXNlIDQxOmUuZW5kV2lkdGg9cy52YWx1ZTticmVhaztjYXNlIDQyOjAhPXMudmFsdWUmJihlLmJ1bGdlPXMudmFsdWUpO2JyZWFrO2RlZmF1bHQ6cmV0dXJuIGEucmV3aW5kKCksciYmdC5wdXNoKGUpLGEucmV3aW5kKCksdH1zPWEubmV4dCgpfXQucHVzaChlKSxyPSExLG49ITF9cmV0dXJuIGEucmV3aW5kKCksdH1jbGFzcyBoe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiTVRFWFRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMzpjYXNlIDE6dC50ZXh0P3QudGV4dCs9YS52YWx1ZTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDEwOnQucG9zaXRpb249cyhlKTticmVhaztjYXNlIDExOnQuZGlyZWN0aW9uVmVjdG9yPXMoZSk7YnJlYWs7Y2FzZSA0MDp0LmhlaWdodD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC53aWR0aD1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzE6dC5hdHRhY2htZW50UG9pbnQ9YS52YWx1ZTticmVhaztjYXNlIDcyOnQuZHJhd2luZ0RpcmVjdGlvbj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgeXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlBPSU5UXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQucG9zaXRpb249cyhlKTticmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztjYXNlIDEwMDpicmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGd7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJWRVJURVhcIn1wYXJzZUVudGl0eShlLGEpe3ZhciB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQueD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjA6dC55PWEudmFsdWU7YnJlYWs7Y2FzZSAzMDp0Lno9YS52YWx1ZTticmVhaztjYXNlIDQwOmNhc2UgNDE6YnJlYWs7Y2FzZSA0MjowIT1hLnZhbHVlJiYodC5idWxnZT1hLnZhbHVlKTticmVhaztjYXNlIDcwOnQuY3VydmVGaXR0aW5nVmVydGV4PTAhPSgxJmEudmFsdWUpLHQuY3VydmVGaXRUYW5nZW50PTAhPSgyJmEudmFsdWUpLHQuc3BsaW5lVmVydGV4PTAhPSg4JmEudmFsdWUpLHQuc3BsaW5lQ29udHJvbFBvaW50PTAhPSgxNiZhLnZhbHVlKSx0LnRocmVlRFBvbHlsaW5lVmVydGV4PTAhPSgzMiZhLnZhbHVlKSx0LnRocmVlRFBvbHlsaW5lTWVzaD0wIT0oNjQmYS52YWx1ZSksdC5wb2x5ZmFjZU1lc2hWZXJ0ZXg9MCE9KDEyOCZhLnZhbHVlKTticmVhaztjYXNlIDUwOmJyZWFrO2Nhc2UgNzE6dC5mYWNlQT1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5mYWNlQj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5mYWNlQz1hLnZhbHVlO2JyZWFrO2Nhc2UgNzQ6dC5mYWNlRD1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgRXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlBPTFlMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXt2YXIgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDpjYXNlIDIwOmNhc2UgMzA6YnJlYWs7Y2FzZSAzOTp0LnRoaWNrbmVzcz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDA6Y2FzZSA0MTpicmVhaztjYXNlIDcwOnQuc2hhcGU9MCE9KDEmYS52YWx1ZSksdC5pbmNsdWRlc0N1cnZlRml0VmVydGljZXM9MCE9KDImYS52YWx1ZSksdC5pbmNsdWRlc1NwbGluZUZpdFZlcnRpY2VzPTAhPSg0JmEudmFsdWUpLHQuaXMzZFBvbHlsaW5lPTAhPSg4JmEudmFsdWUpLHQuaXMzZFBvbHlnb25NZXNoPTAhPSgxNiZhLnZhbHVlKSx0LmlzM2RQb2x5Z29uTWVzaENsb3NlZD0wIT0oMzImYS52YWx1ZSksdC5pc1BvbHlmYWNlTWVzaD0wIT0oNjQmYS52YWx1ZSksdC5oYXNDb250aW51b3VzTGluZXR5cGVQYXR0ZXJuPTAhPSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA3MTpjYXNlIDcyOmNhc2UgNzM6Y2FzZSA3NDpjYXNlIDc1OmJyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0LnZlcnRpY2VzPWZ1bmN0aW9uKGUsYSl7Y29uc3QgdD1uZXcgZyxyPVtdO2Zvcig7IWUuaXNFT0YoKTspaWYoMD09PWEuY29kZSlpZihcIlZFUlRFWFwiPT09YS52YWx1ZSlyLnB1c2godC5wYXJzZUVudGl0eShlLGEpKSxhPWUubGFzdFJlYWRHcm91cDtlbHNlIGlmKFwiU0VRRU5EXCI9PT1hLnZhbHVlKXt3KGUsYSk7YnJlYWt9cmV0dXJuIHJ9KGUsYSksdH19ZnVuY3Rpb24gdyhlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9YS5jb2RlOylvKHQsYSxlKSxhPWUubmV4dCgpO3JldHVybiB0fWNsYXNzIG17Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJTT0xJRFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHBvaW50czpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5wb2ludHNbMF09cyhlKTticmVhaztjYXNlIDExOnQucG9pbnRzWzFdPXMoZSk7YnJlYWs7Y2FzZSAxMjp0LnBvaW50c1syXT1zKGUpO2JyZWFrO2Nhc2UgMTM6dC5wb2ludHNbM109cyhlKTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgRntjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlNQTElORVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LmNvbnRyb2xQb2ludHN8fCh0LmNvbnRyb2xQb2ludHM9W10pLHQuY29udHJvbFBvaW50cy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMTE6dC5maXRQb2ludHN8fCh0LmZpdFBvaW50cz1bXSksdC5maXRQb2ludHMucHVzaChzKGUpKTticmVhaztjYXNlIDEyOnQuc3RhcnRUYW5nZW50PXMoZSk7YnJlYWs7Y2FzZSAxMzp0LmVuZFRhbmdlbnQ9cyhlKTticmVhaztjYXNlIDQwOnQua25vdFZhbHVlc3x8KHQua25vdFZhbHVlcz1bXSksdC5rbm90VmFsdWVzLnB1c2goYS52YWx1ZSk7YnJlYWs7Y2FzZSA3MDowIT0oMSZhLnZhbHVlKSYmKHQuY2xvc2VkPSEwKSwwIT0oMiZhLnZhbHVlKSYmKHQucGVyaW9kaWM9ITApLDAhPSg0JmEudmFsdWUpJiYodC5yYXRpb25hbD0hMCksMCE9KDgmYS52YWx1ZSkmJih0LnBsYW5hcj0hMCksMCE9KDE2JmEudmFsdWUpJiYodC5wbGFuYXI9ITAsdC5saW5lYXI9ITApO2JyZWFrO2Nhc2UgNzE6dC5kZWdyZWVPZlNwbGluZUN1cnZlPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mjp0Lm51bWJlck9mS25vdHM9YS52YWx1ZTticmVhaztjYXNlIDczOnQubnVtYmVyT2ZDb250cm9sUG9pbnRzPWEudmFsdWU7YnJlYWs7Y2FzZSA3NDp0Lm51bWJlck9mRml0UG9pbnRzPWEudmFsdWU7YnJlYWs7Y2FzZSAyMTA6dC5ub3JtYWxWZWN0b3I9cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIFB7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJURVhUXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuc3RhcnRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5lbmRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgNDA6dC50ZXh0SGVpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LnhTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgMTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDcyOnQuaGFsaWduPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mzp0LnZhbGlnbj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19dmFyIE49dCg0MyksTz10Lm4oTik7TygpLnNldExldmVsKFwiZXJyb3JcIik7Y2xhc3MgVHtjb25zdHJ1Y3Rvcigpe3ZhciBlO3RoaXMuX2VudGl0eUhhbmRsZXJzPXt9LChlPXRoaXMpLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihjKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihpKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcih1KSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihkKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcih2KSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihiKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihwKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihmKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihrKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihoKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcih5KSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihFKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihtKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihGKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihQKX1wYXJzZShlKXtyZXR1cm5cInN0cmluZ1wiPT10eXBlb2YgZT90aGlzLl9wYXJzZShlKTooY29uc29sZS5lcnJvcihcIkNhbm5vdCByZWFkIGR4ZiBzb3VyY2Ugb2YgdHlwZSBgXCIrdHlwZW9mIGUpLG51bGwpfXJlZ2lzdGVyRW50aXR5SGFuZGxlcihlKXtjb25zdCBhPW5ldyBlO3RoaXMuX2VudGl0eUhhbmRsZXJzW2EuRm9yRW50aXR5TmFtZV09YX1wYXJzZVN5bmMoZSl7cmV0dXJuIHRoaXMucGFyc2UoZSl9cGFyc2VTdHJlYW0oZSl7bGV0IGE9XCJcIjtjb25zdCB0PXRoaXM7cmV0dXJuIG5ldyBQcm9taXNlKCgocixuKT0+e2Uub24oXCJkYXRhXCIsKGU9PnthKz1lfSkpLGUub24oXCJlbmRcIiwoKCk9Pnt0cnl7cih0Ll9wYXJzZShhKSl9Y2F0Y2goZSl7bihlKX19KSksZS5vbihcImVycm9yXCIsKGU9PntuKGUpfSkpfSkpfV9wYXJzZShhKXtjb25zdCB0PXt9O2xldCByPTA7Y29uc3Qgcz1hLnNwbGl0KC9cXHJcXG58XFxyfFxcbi9nKSxvPW5ldyBlKHMpO2lmKCFvLmhhc05leHQoKSl0aHJvdyBFcnJvcihcIkVtcHR5IGZpbGVcIik7Y29uc3QgYz10aGlzO2xldCBsO2Z1bmN0aW9uIGkoKXtsZXQgZT1udWxsLGE9bnVsbDtjb25zdCB0PXt9O2ZvcihsPW8ubmV4dCgpOzspe2lmKEwobCwwLFwiRU5EU0VDXCIpKXtlJiYodFtlXT1hKTticmVha305PT09bC5jb2RlPyhlJiYodFtlXT1hKSxlPWwudmFsdWUpOjEwPT09bC5jb2RlP2E9e3g6bC52YWx1ZX06MjA9PT1sLmNvZGU/YS55PWwudmFsdWU6MzA9PT1sLmNvZGU/YS56PWwudmFsdWU6YT1sLnZhbHVlLGw9by5uZXh0KCl9cmV0dXJuIGw9by5uZXh0KCksdH1mdW5jdGlvbiB1KCl7Y29uc3QgZT17fTtmb3IobD1vLm5leHQoKTtcIkVPRlwiIT09bC52YWx1ZSYmIUwobCwwLFwiRU5EU0VDXCIpOylpZihMKGwsMCxcIkJMT0NLXCIpKXtPKCkuZGVidWcoXCJibG9jayB7XCIpO2NvbnN0IGE9ZCgpO08oKS5kZWJ1ZyhcIn1cIiksaChhKSxhLm5hbWU/ZVthLm5hbWVdPWE6TygpLmVycm9yKCdibG9jayB3aXRoIGhhbmRsZSBcIicrYS5oYW5kbGUrJ1wiIGlzIG1pc3NpbmcgYSBuYW1lLicpfWVsc2UgUyhsKSxsPW8ubmV4dCgpO3JldHVybiBlfWZ1bmN0aW9uIGQoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlOyl7c3dpdGNoKGwuY29kZSl7Y2FzZSAxOmUueHJlZlBhdGg9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjplLm5hbWU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzplLm5hbWUyPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDU6ZS5oYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgODplLmxheWVyPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDEwOmUucG9zaXRpb249eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNjc6ZS5wYXBlclNwYWNlPSEoIWwudmFsdWV8fDEhPWwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MDowIT1sLnZhbHVlJiYoZS50eXBlPWwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMDA6bD1vLm5leHQoKTticmVhaztjYXNlIDMzMDplLm93bmVySGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDA6aWYoXCJFTkRCTEtcIj09bC52YWx1ZSlicmVhaztlLmVudGl0aWVzPWsoITApO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfWlmKEwobCwwLFwiRU5EQkxLXCIpKXtsPW8ubmV4dCgpO2JyZWFrfX1yZXR1cm4gZX1mdW5jdGlvbiB2KCl7Y29uc3QgZT17fTtmb3IobD1vLm5leHQoKTtcIkVPRlwiIT09bC52YWx1ZSYmIUwobCwwLFwiRU5EU0VDXCIpOylMKGwsMCxcIlRBQkxFXCIpPyhsPW8ubmV4dCgpLGZbbC52YWx1ZV0/KE8oKS5kZWJ1ZyhsLnZhbHVlK1wiIFRhYmxlIHtcIiksZVtmW2wudmFsdWVdLnRhYmxlTmFtZV09cChsKSxPKCkuZGVidWcoXCJ9XCIpKTpPKCkuZGVidWcoXCJVbmhhbmRsZWQgVGFibGUgXCIrbC52YWx1ZSkpOmw9by5uZXh0KCk7cmV0dXJuIGw9by5uZXh0KCksZX1jb25zdCBiPVwiRU5EVEFCXCI7ZnVuY3Rpb24gcChlKXtjb25zdCBhPWZbZS52YWx1ZV0sdD17fTtsZXQgcj0wO2ZvcihsPW8ubmV4dCgpOyFMKGwsMCxiKTspc3dpdGNoKGwuY29kZSl7Y2FzZSA1OnQuaGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDMzMDp0Lm93bmVySGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDEwMDpcIkFjRGJTeW1ib2xUYWJsZVwiPT09bC52YWx1ZXx8UyhsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzA6cj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAwOmwudmFsdWU9PT1hLmR4ZlN5bWJvbE5hbWU/dFthLnRhYmxlUmVjb3Jkc1Byb3BlcnR5XT1hLnBhcnNlVGFibGVSZWNvcmRzKCk6KFMobCksbD1vLm5leHQoKSk7YnJlYWs7ZGVmYXVsdDpTKGwpLGw9by5uZXh0KCl9Y29uc3Qgbj10W2EudGFibGVSZWNvcmRzUHJvcGVydHldO2lmKG4pe2xldCBlPW4uY29uc3RydWN0b3I9PT1BcnJheT9uLmxlbmd0aDpcIm9iamVjdFwiPT10eXBlb2Ygbj9PYmplY3Qua2V5cyhuKS5sZW5ndGg6dm9pZCAwO3IhPT1lJiZPKCkud2FybihcIlBhcnNlZCBcIitlK1wiIFwiK2EuZHhmU3ltYm9sTmFtZStcIidzIGJ1dCBleHBlY3RlZCBcIityKX1yZXR1cm4gbD1vLm5leHQoKSx0fWNvbnN0IGY9e1ZQT1JUOnt0YWJsZVJlY29yZHNQcm9wZXJ0eTpcInZpZXdQb3J0c1wiLHRhYmxlTmFtZTpcInZpZXdQb3J0XCIsZHhmU3ltYm9sTmFtZTpcIlZQT1JUXCIscGFyc2VUYWJsZVJlY29yZHM6ZnVuY3Rpb24oKXtjb25zdCBlPVtdO2xldCBhPXt9O2ZvcihPKCkuZGVidWcoXCJWaWV3UG9ydCB7XCIpLGw9by5uZXh0KCk7IUwobCwwLGIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDI6YS5uYW1lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDEwOmEubG93ZXJMZWZ0Q29ybmVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExOmEudXBwZXJSaWdodENvcm5lcj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMjphLmNlbnRlcj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMzphLnNuYXBCYXNlUG9pbnQ9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTQ6YS5zbmFwU3BhY2luZz14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNTphLmdyaWRTcGFjaW5nPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDE2OmEudmlld0RpcmVjdGlvbkZyb21UYXJnZXQ9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTc6YS52aWV3VGFyZ2V0PXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDQyOmEubGVuc0xlbmd0aD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0MzphLmZyb250Q2xpcHBpbmdQbGFuZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0NDphLmJhY2tDbGlwcGluZ1BsYW5lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ1OmEudmlld0hlaWdodD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA1MDphLnNuYXBSb3RhdGlvbkFuZ2xlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDUxOmEudmlld1R3aXN0QW5nbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzk6YS5vcnRob2dyYXBoaWNUeXBlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDExMDphLnVjc09yaWdpbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTE6YS51Y3NYQXhpcz14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTI6YS51Y3NZQXhpcz14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTA6YS51Y3NPcmlnaW49eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjgxOmEucmVuZGVyTW9kZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyODE6YS5kZWZhdWx0TGlnaHRpbmdUeXBlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDI5MjphLmRlZmF1bHRMaWdodGluZ09uPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDMzMDphLm93bmVySGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDYzOmNhc2UgNDIxOmNhc2UgNDMxOmEuYW1iaWVudENvbG9yPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDA6XCJWUE9SVFwiPT09bC52YWx1ZSYmKE8oKS5kZWJ1ZyhcIn1cIiksZS5wdXNoKGEpLE8oKS5kZWJ1ZyhcIlZpZXdQb3J0IHtcIiksYT17fSxsPW8ubmV4dCgpKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX1yZXR1cm4gTygpLmRlYnVnKFwifVwiKSxlLnB1c2goYSksZX19LExUWVBFOnt0YWJsZVJlY29yZHNQcm9wZXJ0eTpcImxpbmVUeXBlc1wiLHRhYmxlTmFtZTpcImxpbmVUeXBlXCIsZHhmU3ltYm9sTmFtZTpcIkxUWVBFXCIscGFyc2VUYWJsZVJlY29yZHM6ZnVuY3Rpb24oKXtjb25zdCBlPXt9O2xldCBhLHQ9e30scj0wO2ZvcihPKCkuZGVidWcoXCJMVHlwZSB7XCIpLGw9by5uZXh0KCk7IUwobCwwLFwiRU5EVEFCXCIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDI6dC5uYW1lPWwudmFsdWUsYT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAzOnQuZGVzY3JpcHRpb249bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzM6cj1sLnZhbHVlLHI+MCYmKHQucGF0dGVybj1bXSksbD1vLm5leHQoKTticmVhaztjYXNlIDQwOnQucGF0dGVybkxlbmd0aD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0OTp0LnBhdHRlcm4ucHVzaChsLnZhbHVlKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpPKCkuZGVidWcoXCJ9XCIpLHI+MCYmciE9PXQucGF0dGVybi5sZW5ndGgmJk8oKS53YXJuKFwibGVuZ3RocyBkbyBub3QgbWF0Y2ggb24gTFRZUEUgcGF0dGVyblwiKSxlW2FdPXQsdD17fSxPKCkuZGVidWcoXCJMVHlwZSB7XCIpLGw9by5uZXh0KCk7YnJlYWs7ZGVmYXVsdDpsPW8ubmV4dCgpfXJldHVybiBPKCkuZGVidWcoXCJ9XCIpLGVbYV09dCxlfX0sTEFZRVI6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5OlwibGF5ZXJzXCIsdGFibGVOYW1lOlwibGF5ZXJcIixkeGZTeW1ib2xOYW1lOlwiTEFZRVJcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9e307bGV0IGEsdD17fTtmb3IoTygpLmRlYnVnKFwiTGF5ZXIge1wiKSxsPW8ubmV4dCgpOyFMKGwsMCxcIkVORFRBQlwiKTspc3dpdGNoKGwuY29kZSl7Y2FzZSAyOnQubmFtZT1sLnZhbHVlLGE9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNjI6dC52aXNpYmxlPWwudmFsdWU+PTAsdC5jb2xvckluZGV4PU1hdGguYWJzKGwudmFsdWUpLHQuY29sb3I9KHI9dC5jb2xvckluZGV4LG5bcl0pLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MDp0LmZyb3plbj0wIT0oMSZsLnZhbHVlKXx8MCE9KDImbC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDA6XCJMQVlFUlwiPT09bC52YWx1ZSYmKE8oKS5kZWJ1ZyhcIn1cIiksZVthXT10LE8oKS5kZWJ1ZyhcIkxheWVyIHtcIiksdD17fSxhPXZvaWQgMCxsPW8ubmV4dCgpKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX12YXIgcjtyZXR1cm4gTygpLmRlYnVnKFwifVwiKSxlW2FdPXQsZX19fTtmdW5jdGlvbiBrKGUpe2NvbnN0IGE9W10sdD1lP1wiRU5EQkxLXCI6XCJFTkRTRUNcIjtmb3IoZXx8KGw9by5uZXh0KCkpOzspaWYoMD09PWwuY29kZSl7aWYobC52YWx1ZT09PXQpYnJlYWs7Y29uc3QgZT1jLl9lbnRpdHlIYW5kbGVyc1tsLnZhbHVlXTtpZihudWxsPT1lKXtPKCkud2FybihcIlVuaGFuZGxlZCBlbnRpdHkgXCIrbC52YWx1ZSksbD1vLm5leHQoKTtjb250aW51ZX17TygpLmRlYnVnKGwudmFsdWUrXCIge1wiKTtjb25zdCB0PWUucGFyc2VFbnRpdHkobyxsKTtsPW8ubGFzdFJlYWRHcm91cCxPKCkuZGVidWcoXCJ9XCIpLGgodCksYS5wdXNoKHQpfX1lbHNlIGw9by5uZXh0KCk7cmV0dXJuXCJFTkRTRUNcIj09dCYmKGw9by5uZXh0KCkpLGF9ZnVuY3Rpb24geChlKXtjb25zdCBhPXt9O2xldCB0PWUuY29kZTtpZihhLng9ZS52YWx1ZSx0Kz0xMCwoZT1vLm5leHQoKSkuY29kZSE9dCl0aHJvdyBuZXcgRXJyb3IoXCJFeHBlY3RlZCBjb2RlIGZvciBwb2ludCB2YWx1ZSB0byBiZSBcIit0K1wiIGJ1dCBnb3QgXCIrZS5jb2RlK1wiLlwiKTtyZXR1cm4gYS55PWUudmFsdWUsdCs9MTAsKGU9by5uZXh0KCkpLmNvZGUhPXQ/KG8ucmV3aW5kKCksYSk6KGEuej1lLnZhbHVlLGEpfWZ1bmN0aW9uIGgoZSl7aWYoIWUpdGhyb3cgbmV3IFR5cGVFcnJvcihcImVudGl0eSBjYW5ub3QgYmUgdW5kZWZpbmVkIG9yIG51bGxcIik7ZS5oYW5kbGV8fChlLmhhbmRsZT1yKyspfXJldHVybiBmdW5jdGlvbigpe2ZvcihsPW8ubmV4dCgpOyFvLmlzRU9GKCk7KWlmKDA9PT1sLmNvZGUmJlwiU0VDVElPTlwiPT09bC52YWx1ZSl7aWYobD1vLm5leHQoKSwyIT09bC5jb2RlKXtjb25zb2xlLmVycm9yKFwiVW5leHBlY3RlZCBjb2RlICVzIGFmdGVyIDA6U0VDVElPTlwiLEQobCkpLGw9by5uZXh0KCk7Y29udGludWV9XCJIRUFERVJcIj09PWwudmFsdWU/KE8oKS5kZWJ1ZyhcIj4gSEVBREVSXCIpLHQuaGVhZGVyPWkoKSxPKCkuZGVidWcoXCI8XCIpKTpcIkJMT0NLU1wiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBCTE9DS1NcIiksdC5ibG9ja3M9dSgpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiRU5USVRJRVNcIj09PWwudmFsdWU/KE8oKS5kZWJ1ZyhcIj4gRU5USVRJRVNcIiksdC5lbnRpdGllcz1rKCExKSxPKCkuZGVidWcoXCI8XCIpKTpcIlRBQkxFU1wiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBUQUJMRVNcIiksdC50YWJsZXM9digpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiRU9GXCI9PT1sLnZhbHVlP08oKS5kZWJ1ZyhcIkVPRlwiKTpPKCkud2FybihcIlNraXBwaW5nIHNlY3Rpb24gJyVzJ1wiLGwudmFsdWUpfWVsc2UgbD1vLm5leHQoKX0oKSx0fX1mdW5jdGlvbiBMKGUsYSx0KXtyZXR1cm4gZS5jb2RlPT09YSYmZS52YWx1ZT09PXR9ZnVuY3Rpb24gUyhlKXtPKCkuZGVidWcoXCJ1bmhhbmRsZWQgZ3JvdXAgXCIrRChlKSl9ZnVuY3Rpb24gRChlKXtyZXR1cm4gZS5jb2RlK1wiOlwiK2UudmFsdWV9fSkoKSxyLkR4ZlBhcnNlcn0pKCl9KSk7IiwgImltcG9ydCB7IGFwcCwgQnJvd3NlcldpbmRvdywgZGlhbG9nLCBpcGNNYWluIH0gZnJvbSBcImVsZWN0cm9uXCI7XG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCI7XG5pbXBvcnQgZnMgZnJvbSBcIm5vZGU6ZnNcIjtcbmltcG9ydCB7IGFuYWx5emVEcmF3aW5nLCBsaXN0TW9kZWxzIH0gZnJvbSBcIi4vemVuXCI7XG5pbXBvcnQgeyBpbml0VXBkYXRlciB9IGZyb20gXCIuL3VwZGF0ZXJcIjtcbmltcG9ydCB7IGFuYWx5emVEeGYgfSBmcm9tIFwiLi4vc3JjL2NvcmUvZHhmXCI7XG5pbXBvcnQge1xuICBjcmVhdGVTY2hlbWEsXG4gIGdldFNldHRpbmdzLFxuICBzYXZlU2V0dGluZ3MsXG4gIGxpc3RIaXN0b3J5LFxuICBzYXZlQ2FsY3VsYXRpb24sXG4gIHVwZGF0ZUNhbGN1bGF0aW9uLFxuICBkZWxldGVDYWxjdWxhdGlvbixcbiAgdHlwZSBEYixcbn0gZnJvbSBcIi4uL3NyYy9jb3JlL3N0b3JlXCI7XG5cbmNvbnN0IGlzRGV2ID0gISFwcm9jZXNzLmVudi5WSVRFX0RFVjtcblxubGV0IGRiOiBEYiB8IG51bGwgPSBudWxsO1xubGV0IHdpbjogQnJvd3NlcldpbmRvdyB8IG51bGwgPSBudWxsO1xuXG5mdW5jdGlvbiBvcGVuRGIoKTogRGIge1xuICBpZiAoZGIpIHJldHVybiBkYjtcbiAgZGIgPSBwYXRoLmpvaW4oYXBwLmdldFBhdGgoXCJ1c2VyRGF0YVwiKSwgXCJyYXNjaGV0Lmpzb25cIik7XG4gIGNyZWF0ZVNjaGVtYShkYik7XG4gIHJldHVybiBkYjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVySXBjKCk6IHZvaWQge1xuICBpcGNNYWluLmhhbmRsZShcInNldHRpbmdzOmdldFwiLCAoKSA9PiBnZXRTZXR0aW5ncyhvcGVuRGIoKSwgeyBtYXNrS2V5OiB0cnVlIH0pKTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJzZXR0aW5nczpzZXRcIiwgKF9lLCBzKSA9PiB7XG4gICAgc2F2ZVNldHRpbmdzKG9wZW5EYigpLCBzKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiaGlzdG9yeTpsaXN0XCIsICgpID0+IGxpc3RIaXN0b3J5KG9wZW5EYigpKSk7XG4gIGlwY01haW4uaGFuZGxlKFwiaGlzdG9yeTpzYXZlXCIsIChfZSwgYykgPT4ge1xuICAgIHNhdmVDYWxjdWxhdGlvbihvcGVuRGIoKSwgYyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6dXBkYXRlXCIsIChfZSwgYykgPT4ge1xuICAgIHVwZGF0ZUNhbGN1bGF0aW9uKG9wZW5EYigpLCBjKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiaGlzdG9yeTpkZWxldGVcIiwgKF9lLCBpZCkgPT4ge1xuICAgIGRlbGV0ZUNhbGN1bGF0aW9uKG9wZW5EYigpLCBpZCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImFpOm1vZGVsc1wiLCBhc3luYyAoKSA9PiB7XG4gICAgY29uc3Qga2V5ID0gZ2V0U2V0dGluZ3Mob3BlbkRiKCkpLmFwaUtleTtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIHsgbW9kZWxzOiBhd2FpdCBsaXN0TW9kZWxzKGtleSksIGVycm9yOiBudWxsIH07XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICByZXR1cm4geyBtb2RlbHM6IFtdLCBlcnJvcjogKGVyciBhcyBFcnJvcikubWVzc2FnZSB9O1xuICAgIH1cbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiYWk6YW5hbHl6ZVwiLCBhc3luYyAoX2UsIHBheWxvYWQ6IHsgaW1hZ2VzOiBzdHJpbmdbXSB9KSA9PiB7XG4gICAgY29uc3QgcyA9IGdldFNldHRpbmdzKG9wZW5EYigpKTtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGFuYWx5emVEcmF3aW5nKHtcbiAgICAgICAga2V5OiBzLmFwaUtleSxcbiAgICAgICAgbW9kZWw6IHMubW9kZWwsXG4gICAgICAgIGltYWdlczogcGF5bG9hZC5pbWFnZXMsXG4gICAgICB9KTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcigoZXJyIGFzIEVycm9yKS5tZXNzYWdlKTtcbiAgICB9XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImR4ZjptZXRyaWNzXCIsIChfZSwgdGV4dDogc3RyaW5nKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhbmFseXplRHhmKHRleHQpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKChlcnIgYXMgRXJyb3IpLm1lc3NhZ2UpO1xuICAgIH1cbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiZXhwb3J0OnBkZlwiLCBhc3luYyAoX2UsIHBheWxvYWQ6IHsgaHRtbDogc3RyaW5nOyBzdWdnZXN0ZWROYW1lOiBzdHJpbmcgfSkgPT4ge1xuICAgIGlmICghd2luKSB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MUVcdTA0M0FcdTA0M0RcdTA0M0UgXHUwNDNEXHUwNDM1IFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQzRVwiKTtcbiAgICBjb25zdCBzYWZlID0gcGF5bG9hZC5zdWdnZXN0ZWROYW1lLnJlcGxhY2UoL1tcXFxcLzoqP1wiPD58XS9nLCBcIiBcIikudHJpbSgpIHx8IFwiXHUwNDIwXHUwNDMwXHUwNDQxXHUwNDQ3XHUwNDUxXHUwNDQyLnBkZlwiO1xuICAgIGNvbnN0IHsgY2FuY2VsZWQsIGZpbGVQYXRoIH0gPSBhd2FpdCBkaWFsb2cuc2hvd1NhdmVEaWFsb2cod2luLCB7XG4gICAgICBkZWZhdWx0UGF0aDogcGF0aC5qb2luKGFwcC5nZXRQYXRoKFwiZG9jdW1lbnRzXCIpLCBgJHtzYWZlfS5wZGZgKSxcbiAgICAgIGZpbHRlcnM6IFt7IG5hbWU6IFwiUERGXCIsIGV4dGVuc2lvbnM6IFtcInBkZlwiXSB9XSxcbiAgICB9KTtcbiAgICBpZiAoY2FuY2VsZWQgfHwgIWZpbGVQYXRoKSByZXR1cm4geyBwYXRoOiBudWxsIH07XG4gICAgY29uc3QgcGRmV2luID0gbmV3IEJyb3dzZXJXaW5kb3coe1xuICAgICAgc2hvdzogZmFsc2UsXG4gICAgICB3ZWJQcmVmZXJlbmNlczogeyBvZmZzY3JlZW46IHRydWUgfSxcbiAgICB9KTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgcGRmV2luLmxvYWRVUkwoXG4gICAgICAgIGBkYXRhOnRleHQvaHRtbDtjaGFyc2V0PXV0Zi04LCR7ZW5jb2RlVVJJQ29tcG9uZW50KHBheWxvYWQuaHRtbCl9YCxcbiAgICAgICk7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBwZGZXaW4ud2ViQ29udGVudHMucHJpbnRUb1BERih7IHByaW50QmFja2dyb3VuZDogdHJ1ZSwgcGFnZVNpemU6IFwiQTRcIiB9KTtcbiAgICAgIGZzLndyaXRlRmlsZVN5bmMoZmlsZVBhdGgsIEJ1ZmZlci5mcm9tKHJlcykpO1xuICAgICAgcmV0dXJuIHsgcGF0aDogZmlsZVBhdGggfTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgcGRmV2luLmRlc3Ryb3koKTtcbiAgICB9XG4gIH0pO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVXaW5kb3coKSB7XG4gIHdpbiA9IG5ldyBCcm93c2VyV2luZG93KHtcbiAgICB3aWR0aDogMTI4MCxcbiAgICBoZWlnaHQ6IDgwMCxcbiAgICBtaW5XaWR0aDogMTAwMCxcbiAgICBtaW5IZWlnaHQ6IDY0MCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6IFwiIzE3MjMxRVwiLFxuICAgIGF1dG9IaWRlTWVudUJhcjogdHJ1ZSxcbiAgICB3ZWJQcmVmZXJlbmNlczoge1xuICAgICAgcHJlbG9hZDogcGF0aC5qb2luKF9fZGlybmFtZSwgXCJwcmVsb2FkLmNqc1wiKSxcbiAgICAgIGNvbnRleHRJc29sYXRpb246IHRydWUsXG4gICAgICBub2RlSW50ZWdyYXRpb246IGZhbHNlLFxuICAgIH0sXG4gIH0pO1xuXG4gIGlmIChpc0Rldikge1xuICAgIHdpbi5sb2FkVVJMKFwiaHR0cDovL2xvY2FsaG9zdDo1MTczXCIpO1xuICAgIHdpbi53ZWJDb250ZW50cy5vcGVuRGV2VG9vbHMoeyBtb2RlOiBcImRldGFjaFwiIH0pO1xuICB9IGVsc2Uge1xuICAgIHdpbi5sb2FkRmlsZShwYXRoLmpvaW4oX19kaXJuYW1lLCBcIi4uXCIsIFwiZGlzdFwiLCBcImluZGV4Lmh0bWxcIikpO1xuICB9XG59XG5cbmFwcC53aGVuUmVhZHkoKS50aGVuKCgpID0+IHtcbiAgcmVnaXN0ZXJJcGMoKTtcbiAgaW5pdFVwZGF0ZXIoKTtcbiAgY3JlYXRlV2luZG93KCk7XG4gIGFwcC5vbihcImFjdGl2YXRlXCIsICgpID0+IHtcbiAgICBpZiAoQnJvd3NlcldpbmRvdy5nZXRBbGxXaW5kb3dzKCkubGVuZ3RoID09PSAwKSBjcmVhdGVXaW5kb3coKTtcbiAgfSk7XG59KTtcblxuYXBwLm9uKFwid2luZG93LWFsbC1jbG9zZWRcIiwgKCkgPT4ge1xuICBpZiAocHJvY2Vzcy5wbGF0Zm9ybSAhPT0gXCJkYXJ3aW5cIikgYXBwLnF1aXQoKTtcbn0pO1xuIiwgImltcG9ydCB0eXBlIHsgRHJhd2luZ0RhdGEgfSBmcm9tIFwiLi4vc3JjL2NvcmUvdHlwZXNcIjtcblxuY29uc3QgQkFTRV9VUkwgPSBcImh0dHBzOi8vb3BlbmNvZGUuYWkvemVuL2dvL3YxXCI7XG5jb25zdCBTRVNTSU9OX0lEID0gXCJyYXNjaGV0LWFwcFwiO1xuXG5mdW5jdGlvbiBoZWFkZXJzKGtleTogc3RyaW5nKTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiB7XG4gIHJldHVybiB7XG4gICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke2tleX1gLFxuICAgIFwieC1vcGVuY29kZS1zZXNzaW9uXCI6IFNFU1NJT05fSUQsXG4gICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGNhbGw8VD4odXJsOiBzdHJpbmcsIGluaXQ6IFJlcXVlc3RJbml0LCByZXRyaWVzID0gMSk6IFByb21pc2U8VD4ge1xuICBsZXQgcmVzOiBSZXNwb25zZTtcbiAgZm9yIChsZXQgYXR0ZW1wdCA9IDA7IDsgYXR0ZW1wdCsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIHJlcyA9IGF3YWl0IGZldGNoKHVybCwgaW5pdCk7XG4gICAgICBicmVhaztcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnN0IGUgPSBlcnIgYXMgRXJyb3I7XG4gICAgICBpZiAoZS5uYW1lID09PSBcIlRpbWVvdXRFcnJvclwiIHx8IGUubmFtZSA9PT0gXCJBYm9ydEVycm9yXCIpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDFEXHUwNDM1IFx1MDQzNFx1MDQzRVx1MDQzNlx1MDQzNFx1MDQzMFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0QyBcdTA0M0VcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDJcdTA0MzAgXHUwNDE4XHUwNDE4IChcdTA0NDJcdTA0MzBcdTA0MzlcdTA0M0NcdTA0MzBcdTA0NDNcdTA0NDIgMiBcdTA0M0NcdTA0MzhcdTA0M0QpLiBcdTA0MUZcdTA0M0VcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzFcdTA0NDNcdTA0MzlcdTA0NDJcdTA0MzUgXHUwNDM1XHUwNDQ5XHUwNDUxIFx1MDQ0MFx1MDQzMFx1MDQzNy5cIik7XG4gICAgICB9XG4gICAgICBpZiAoYXR0ZW1wdCA8IHJldHJpZXMpIGNvbnRpbnVlOyAvLyBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQzMVx1MDQzRVx1MDQzOSBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDRGXHUwNDM1XHUwNDNDXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MURcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzQSBcdTA0NDFcdTA0MzVcdTA0NDBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDMgXHUwNDE4XHUwNDE4LiBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NENcdTA0NDJcdTA0MzUgXHUwNDM4XHUwNDNEXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDM1XHUwNDQyLlwiKTtcbiAgICB9XG4gIH1cbiAgaWYgKCFyZXMub2spIHtcbiAgICBsZXQgZGV0YWlsID0gXCJcIjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYm9keSA9IGF3YWl0IHJlcy50ZXh0KCk7XG4gICAgICBkZXRhaWwgPSBib2R5LnNsaWNlKDAsIDEyMCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvKiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0M0UgXHUwNDNEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDNEXHUwNDNFICovXG4gICAgfVxuICAgIGNvbnN0IGhpbnQgPVxuICAgICAgcmVzLnN0YXR1cyA9PT0gNDAxIHx8IHJlcy5zdGF0dXMgPT09IDQwM1xuICAgICAgICA/IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRDXHUwNDQyXHUwNDM1LCBcdTA0NDdcdTA0NDJcdTA0M0UgXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3IFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRCBcdTA0NDZcdTA0MzVcdTA0M0JcdTA0MzhcdTA0M0FcdTA0M0VcdTA0M0MgKFx1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzOFx1MDQzRFx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDEgb2Nfc2tfKS5cIlxuICAgICAgICA6IFwiXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzRlx1MDQ0Qlx1MDQ0Mlx1MDQzQVx1MDQ0MyBcdTA0M0ZcdTA0M0VcdTA0MzdcdTA0MzZcdTA0MzUuXCI7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBcdTA0MUVcdTA0NDhcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzAgXHUwNDQxXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDMwIFx1MDQxOFx1MDQxOCAoSFRUUCAke3Jlcy5zdGF0dXN9KS4gJHtoaW50fSAke2RldGFpbH1gLnRyaW0oKSk7XG4gIH1cbiAgcmV0dXJuIChhd2FpdCByZXMuanNvbigpKSBhcyBUO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbGlzdE1vZGVscyhrZXk6IHN0cmluZyk6IFByb21pc2U8eyBpZDogc3RyaW5nOyBuYW1lOiBzdHJpbmcgfVtdPiB7XG4gIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsPHsgZGF0YTogeyBpZDogc3RyaW5nOyBuYW1lPzogc3RyaW5nIH1bXSB9PihgJHtCQVNFX1VSTH0vbW9kZWxzYCwge1xuICAgIGhlYWRlcnM6IGhlYWRlcnMoa2V5KSxcbiAgfSk7XG4gIHJldHVybiAoZGF0YS5kYXRhID8/IFtdKS5tYXAoKG0pID0+ICh7IGlkOiBtLmlkLCBuYW1lOiBtLm5hbWUgPz8gbS5pZCB9KSk7XG59XG5cbi8qKiBcdTA0MjFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzNcdTA0MzBcdTA0NEYgXHUwNDMyXHUwNDMwXHUwNDNCXHUwNDM4XHUwNDM0XHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDRGIFx1MDQzRVx1MDQ0Mlx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQzMCBcdTA0MThcdTA0MTggXHUyMTkyIERyYXdpbmdEYXRhIHwgbnVsbCAqL1xuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlRHJhd2luZ0RhdGEocmF3OiBzdHJpbmcpOiBEcmF3aW5nRGF0YSB8IG51bGwge1xuICBjb25zdCBtYXRjaCA9IHJhdy5tYXRjaCgvXFx7W1xcc1xcU10qXFx9Lyk7XG4gIGlmICghbWF0Y2gpIHJldHVybiBudWxsO1xuICBsZXQgb2JqOiB1bmtub3duO1xuICB0cnkge1xuICAgIG9iaiA9IEpTT04ucGFyc2UobWF0Y2hbMF0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuICBpZiAodHlwZW9mIG9iaiAhPT0gXCJvYmplY3RcIiB8fCBvYmogPT09IG51bGwpIHJldHVybiBudWxsO1xuICBjb25zdCBvID0gb2JqIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuICBjb25zdCBiZW5kcyA9IHR5cGVvZiBvLmJlbmRzID09PSBcIm51bWJlclwiICYmIG8uYmVuZHMgPj0gMCA/IE1hdGgucm91bmQoby5iZW5kcykgOiBudWxsO1xuICBpZiAoYmVuZHMgPT09IG51bGwpIHJldHVybiBudWxsO1xuICBjb25zdCB3ZWxkczogeyBsZW5ndGhNOiBudW1iZXI7IGxlZ01tOiBudW1iZXIgfVtdID0gW107XG4gIGlmIChBcnJheS5pc0FycmF5KG8ud2VsZHMpKSB7XG4gICAgZm9yIChjb25zdCB3IG9mIG8ud2VsZHMgYXMgdW5rbm93bltdKSB7XG4gICAgICBjb25zdCByZWMgPSB3IGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgbnVsbDtcbiAgICAgIGlmIChcbiAgICAgICAgdHlwZW9mIHJlYyA9PT0gXCJvYmplY3RcIiAmJlxuICAgICAgICByZWMgIT09IG51bGwgJiZcbiAgICAgICAgdHlwZW9mIHJlYy5sZW5ndGhNID09PSBcIm51bWJlclwiICYmXG4gICAgICAgIHJlYy5sZW5ndGhNID4gMCAmJlxuICAgICAgICB0eXBlb2YgcmVjLmxlZ01tID09PSBcIm51bWJlclwiICYmXG4gICAgICAgIHJlYy5sZWdNbSA+IDBcbiAgICAgICkge1xuICAgICAgICB3ZWxkcy5wdXNoKHsgbGVuZ3RoTTogcmVjLmxlbmd0aE0gYXMgbnVtYmVyLCBsZWdNbTogcmVjLmxlZ01tIGFzIG51bWJlciB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHsgYmVuZHMsIHdlbGRzIH07XG59XG5cbmNvbnN0IFBST01QVCA9IGBcdTA0MjJcdTA0NEIgXHUyMDE0IFx1MDQzRVx1MDQzRlx1MDQ0Qlx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDJcdTA0MzVcdTA0NDVcdTA0M0RcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzMtXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQ3XHUwNDUxXHUwNDQyXHUwNDQ3XHUwNDM4XHUwNDNBLiBcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzQgXHUwNDQyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM5IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQ1MVx1MDQzNiBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzggXHUwNDM4XHUwNDM3IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzAgKFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzQ1x1MDQzRVx1MDQzNlx1MDQzRFx1MDQzRSwgXHUwNDQxXHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQ1MVx1MDQzNiBcdTA0NDEgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMyXHUwNDUxXHUwNDQwXHUwNDQyXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzOCBcdTA0NDFcdTA0MzVcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzVcdTA0M0MpLiBcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDNEXHUwNDMwIFx1MDQzRFx1MDQ1MVx1MDQzQzpcblxuMS4gXHUwNDFCXHUwNDE4XHUwNDFEXHUwNDE4XHUwNDE4IFx1MDQxM1x1MDQxOFx1MDQxMVx1MDQxMCBcdTIwMTQgXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQ0MFx1MDQzMFx1MDQzNyBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMgXHUwNDQxXHUwNDNFXHUwNDMzXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDMwOlxuICAgXHUyMDIyIFx1MDQxRFx1MDQzMCBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzJcdTA0NTFcdTA0NDBcdTA0NDJcdTA0M0FcdTA0MzUgKFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzdcdTA0MzBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0FcdTA0MzApIFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0MzAgXHUyMDE0IFx1MDQzRlx1MDQ0MFx1MDQ0Rlx1MDQzQ1x1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0MzBcdTA0NDBcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNCXHUwNDM4XHUwNDNEXHUwNDM4XHUwNDM4IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNyBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMsIFx1MDQ0N1x1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzRSBcdTA0NDFcdTA0M0UgXHUwNDQ4XHUwNDQyXHUwNDQwXHUwNDM4XHUwNDQ1XHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQzRVx1MDQ0MVx1MDQzNVx1MDQzMlx1MDQzRVx1MDQzOS5cbiAgIFx1MjAyMiBcdTA0MTIgXHUwNDQxXHUwNDM1XHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM4L1x1MDQ0MFx1MDQzMFx1MDQzN1x1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzNSBcdTA0MzhcdTA0MzdcdTA0M0VcdTA0MzNcdTA0M0RcdTA0NDNcdTA0NDJcdTA0M0VcdTA0MzkgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQ0Qlx1MDQzOSBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDMwIFx1MDQ0MSBcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzhcdTA0NDNcdTA0NDFcdTA0M0VcdTA0M0MgKFI1LDUsIFIyIFx1MDQzOCBcdTA0NDIuXHUwNDNGLikgXHUyMDE0IFx1MDQ0RFx1MDQ0Mlx1MDQzRSBcdTA0MUVcdTA0MTRcdTA0MThcdTA0MUQgXHUwNDMzXHUwNDM4XHUwNDMxLlxuICAgXHUyMDIyIFx1MDQxOFx1MDQzN1x1MDQzRVx1MDQzM1x1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0Qlx1MDQzOSBcdTA0MUYtIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MjgtXHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0NFx1MDQzOFx1MDQzQlx1MDQ0QyA9IDIgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwLiBcdTA0MjNcdTA0MzNcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0EgXHUwNDEzLVx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzRFx1MDQ0Qlx1MDQzOSA9IDEgXHUwNDMzXHUwNDM4XHUwNDMxLlxuICAgXHUwNDIxXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDM5IFx1MDQzMFx1MDQzQVx1MDQzQVx1MDQ0M1x1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQzRFx1MDQzRSBcdTA0M0ZcdTA0M0UgXHUwNDMyXHUwNDQxXHUwNDM1XHUwNDNDIFx1MDQzMlx1MDQzOFx1MDQzNFx1MDQzMFx1MDQzQyBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzAuXG5cbjIuIFx1MDQyMVx1MDQxMlx1MDQxMFx1MDQyMFx1MDQxRFx1MDQyQlx1MDQxNSBcdTA0MjhcdTA0MTJcdTA0MkIgXHUyMDE0IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQ4XHUwNDMyXHUwNDMwIFx1MDQzNFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0MzIgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDQwXHUwNDMwXHUwNDQ1IFx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUwNDMyIFx1MDQzQ1x1MDQzQzpcbiAgIFx1MjAyMiBcdTA0MUVcdTA0MzFcdTA0M0VcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYgXHUwNDNEXHUwNDMwIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQzNVx1MDQzNlx1MDQzNTogXHUwNDIyMS9cdTA0MjIzL1x1MDQyMzQgXHUwNDQxIFx1MDQzMlx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzOSwgXHUwMEFCXHUyMTE2MVx1MDBCQiwgXHUwMEFCXHUwNDIxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQ0OFx1MDQzMlx1MDQ0QiBcdTA0M0ZcdTA0M0UgXHUwNDEzXHUwNDFFXHUwNDIxXHUwNDIyIDE0NzcxLTc2XHUwMEJCLlxuICAgXHUyMDIyIFx1MDQxQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MiBcdTIwMTQgXHUwNDQ2XHUwNDM4XHUwNDQ0XHUwNDQwXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNSBcdTAwQUJcdTA0MUFcdTAwQkIgKFx1MDQxQTMsIFx1MDQxQTQsIFx1MDQxQTUpIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0NDJcdTA0MzVcdTA0M0FcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0MgXHUwMEFCXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIDRcdTAwQkIuIFx1MDQxNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUwNDNEXHUwNDM4XHUwNDMzXHUwNDM0XHUwNDM1IFx1MDQzRFx1MDQzNSBcdTA0NDNcdTA0M0FcdTA0MzBcdTA0MzdcdTA0MzBcdTA0M0QgXHUyMDE0IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzOCA0LlxuICAgXHUyMDIyIFx1MDQxNFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQ0MyBcdTA0NDhcdTA0MzJcdTA0MzAgXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM4IFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0NcdTA0MzVcdTA0NDBcdTA0M0VcdTA0MzIgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRlx1MDQzRSBcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNBXHUwNDQwXHUwNDNFXHUwNDNDXHUwNDNBXHUwNDM4LlxuXG5cdTA0MUVcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDJcdTA0NEMgXHUwNDIxXHUwNDIyXHUwNDIwXHUwNDFFXHUwNDEzXHUwNDFFIFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzOFx1MDQzQyBKU09OLVx1MDQzRVx1MDQzMVx1MDQ0QVx1MDQzNVx1MDQzQVx1MDQ0Mlx1MDQzRVx1MDQzQyBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDNGXHUwNDNFXHUwNDRGXHUwNDQxXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM5Olxue1wiYmVuZHNcIjogPFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQzQlx1MDQzRT4sIFwid2VsZHNcIjogW3tcImxlbmd0aE1cIjogPFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQ0Qj4sIFwibGVnTW1cIjogPFx1MDQzQ1x1MDQzQz59XX1cblx1MDQxNFx1MDQ0MFx1MDQzRVx1MDQzMVx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYgXHUyMDE0IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNyBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0NDMuIFx1MDQxNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0NDhcdTA0MzJcdTA0M0VcdTA0MzIgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MjAxNCBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzkgXHUwNDQxXHUwNDNGXHUwNDM4XHUwNDQxXHUwNDNFXHUwNDNBOyBcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDIFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNFXHUwNDMyIFx1MjAxNCBiZW5kczogMC5gO1xuXG5mdW5jdGlvbiBjaGF0Qm9keShtb2RlbDogc3RyaW5nLCBpbWFnZXM6IHN0cmluZ1tdLCByZXRyeU5vdGU6IHN0cmluZykge1xuICByZXR1cm4ge1xuICAgIG1vZGVsLFxuICAgIHRlbXBlcmF0dXJlOiAwLFxuICAgIG1lc3NhZ2VzOiBbXG4gICAgICB7XG4gICAgICAgIHJvbGU6IFwidXNlclwiLFxuICAgICAgICBjb250ZW50OiBbXG4gICAgICAgICAgeyB0eXBlOiBcInRleHRcIiwgdGV4dDogUFJPTVBUICsgcmV0cnlOb3RlIH0sXG4gICAgICAgICAgLi4uaW1hZ2VzLm1hcCgodXJsKSA9PiAoeyB0eXBlOiBcImltYWdlX3VybFwiLCBpbWFnZV91cmw6IHsgdXJsIH0gfSkpLFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICBdLFxuICB9O1xufVxuXG5pbnRlcmZhY2UgQW5hbHl6ZUFyZ3Mge1xuICBrZXk6IHN0cmluZztcbiAgbW9kZWw6IHN0cmluZztcbiAgLyoqIGRhdGE6VVJMIFx1MDQzOFx1MDQzN1x1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDYgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDM1XHUwNDM2XHUwNDMwIChQTkcvSlBFRyksIFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzNSBcdTA0MzIgXHUwNDQwXHUwNDM1XHUwNDNEXHUwNDM0XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDQwXHUwNDM1IFx1MDQzOFx1MDQzNyBQREYgKi9cbiAgaW1hZ2VzOiBzdHJpbmdbXTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGFuYWx5emVEcmF3aW5nKGFyZ3M6IEFuYWx5emVBcmdzKTogUHJvbWlzZTxEcmF3aW5nRGF0YT4ge1xuICBjb25zdCB7IGtleSwgbW9kZWwsIGltYWdlcyB9ID0gYXJncztcbiAgY29uc3QgYXNrID0gKHJldHJ5Tm90ZSA9IFwiXCIpID0+XG4gICAgY2FsbDx7IGNob2ljZXM6IHsgbWVzc2FnZTogeyBjb250ZW50OiBzdHJpbmcgfSB9W10gfT4oYCR7QkFTRV9VUkx9L2NoYXQvY29tcGxldGlvbnNgLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogaGVhZGVycyhrZXkpLFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoY2hhdEJvZHkobW9kZWwsIGltYWdlcywgcmV0cnlOb3RlKSksXG4gICAgICBzaWduYWw6IEFib3J0U2lnbmFsLnRpbWVvdXQoMTIwXzAwMCksXG4gICAgfSk7XG5cbiAgY29uc3QgcmVhZCA9IChkYXRhOiB7IGNob2ljZXM6IHsgbWVzc2FnZTogeyBjb250ZW50OiBzdHJpbmcgfSB9W10gfSkgPT4ge1xuICAgIGNvbnN0IHJhdyA9IGRhdGEuY2hvaWNlcz8uWzBdPy5tZXNzYWdlPy5jb250ZW50ID8/IFwiXCI7XG4gICAgcmV0dXJuIHBhcnNlRHJhd2luZ0RhdGEocmF3KTtcbiAgfTtcblxuICBsZXQgcGFyc2VkID0gcmVhZChhd2FpdCBhc2soKSk7XG4gIC8vIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0MSBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNDIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQ0M1x1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzNTogXHUwNDNDXHUwNDNFXHUwNDM0XHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQzQlx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDRCL1x1MDQ0OFx1MDQzMlx1MDQ0QlxuICBpZiAocGFyc2VkICYmIHBhcnNlZC5iZW5kcyA9PT0gMCAmJiBwYXJzZWQud2VsZHMubGVuZ3RoID09PSAwKSB7XG4gICAgcGFyc2VkID0gcmVhZChhd2FpdCBhc2soXCJcXG5cXG5cdTA0MTJcdTA0MURcdTA0MThcdTA0MUNcdTA0MTBcdTA0MURcdTA0MThcdTA0MTU6IFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0QyBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYgXHUwNDM1XHUwNDQ5XHUwNDUxIFx1MDQ0MFx1MDQzMFx1MDQzNy4gXHUwNDFGXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMCBcdTA0MzggXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQ0OFx1MDQzMlx1MDQzRVx1MDQzMiBcdTIwMTQgXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNBXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDLiBcdTA0MThcdTA0NDlcdTA0MzggXHUwNDNCXHUwNDM4XHUwNDNEXHUwNDM4XHUwNDM4IFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMCBcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMyXHUwNDUxXHUwNDQwXHUwNDQyXHUwNDNBXHUwNDM1IFx1MDQzOCBcdTA0MzIgXHUwNDQxXHUwNDM1XHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM4LlwiKSk7XG4gIH1cbiAgaWYgKCFwYXJzZWQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MThcdTA0MTggXHUwNDNEXHUwNDM1IFx1MDQ0MVx1MDQzQ1x1MDQzRVx1MDQzMyBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDUxXHUwNDM2LiBcdTA0MTJcdTA0MzJcdTA0MzVcdTA0MzRcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDRCIFx1MDQzOCBcdTA0NDhcdTA0MzJcdTA0NEIgXHUwNDMyXHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDNEXHUwNDQzXHUwNDRFLlwiKTtcbiAgfVxuICByZXR1cm4gcGFyc2VkO1xufVxuIiwgImltcG9ydCB7IGFwcCwgQnJvd3NlcldpbmRvdywgaXBjTWFpbiwgc2hlbGwgfSBmcm9tIFwiZWxlY3Ryb25cIjtcbmltcG9ydCB7IGF1dG9VcGRhdGVyIH0gZnJvbSBcImVsZWN0cm9uLXVwZGF0ZXJcIjtcbmltcG9ydCB7IGlzTmV3ZXJWZXJzaW9uLCB0eXBlIFVwZGF0ZVN0YXRlIH0gZnJvbSBcIi4uL3NyYy9jb3JlL3VwZGF0ZVwiO1xuXG5jb25zdCBSRVBPID0gXCJLaG9kMDEvcmFzY2hldFwiO1xuY29uc3QgQ0hFQ0tfSU5URVJWQUwgPSA0ICogNjAgKiA2MCAqIDEwMDA7IC8vIFx1MDQ0MFx1MDQzMFx1MDQzNyBcdTA0MzIgNCBcdTA0NDdcdTA0MzBcdTA0NDFcdTA0MzBcblxubGV0IHN0YXRlOiBVcGRhdGVTdGF0ZSA9IHsgc3RhdHVzOiBcImlkbGVcIiwgY3VycmVudFZlcnNpb246IFwiMC4wLjBcIiwgbW9kZTogXCJhdXRvXCIgfTtcbmxldCBpbml0aWFsaXplZCA9IGZhbHNlO1xuXG5mdW5jdGlvbiBzZXRTdGF0ZShwYXRjaDogUGFydGlhbDxVcGRhdGVTdGF0ZT4pOiB2b2lkIHtcbiAgc3RhdGUgPSB7IC4uLnN0YXRlLCAuLi5wYXRjaCB9O1xuICBmb3IgKGNvbnN0IHcgb2YgQnJvd3NlcldpbmRvdy5nZXRBbGxXaW5kb3dzKCkpIHtcbiAgICBpZiAoIXcuaXNEZXN0cm95ZWQoKSkgdy53ZWJDb250ZW50cy5zZW5kKFwidXBkYXRlcjpzdGF0ZVwiLCBzdGF0ZSk7XG4gIH1cbn1cblxuLyoqIFx1MDQxRlx1MDQzRVx1MDQ0MFx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzOFx1MDQzMlx1MDQzRFx1MDQzMFx1MDQ0RiBcdTA0NDFcdTA0MzFcdTA0M0VcdTA0NDBcdTA0M0FcdTA0MzA6IGVsZWN0cm9uLXVwZGF0ZXIgXHUwNDM1XHUwNDUxIFx1MDQzRFx1MDQzNSBcdTA0M0VcdTA0MzFcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0JcdTA0NEZcdTA0MzVcdTA0NDIgXHUyMDE0IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0Rlx1MDQzNVx1MDQzQyBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDM3IFx1MDQzRFx1MDQzMCBHaXRIdWIgKi9cbmFzeW5jIGZ1bmN0aW9uIGNoZWNrUG9ydGFibGUoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goYGh0dHBzOi8vYXBpLmdpdGh1Yi5jb20vcmVwb3MvJHtSRVBPfS9yZWxlYXNlcy9sYXRlc3RgLCB7XG4gICAgICBoZWFkZXJzOiB7IEFjY2VwdDogXCJhcHBsaWNhdGlvbi92bmQuZ2l0aHViK2pzb25cIiwgXCJVc2VyLUFnZW50XCI6IFwicmFzY2hldC1hcHBcIiB9LFxuICAgICAgc2lnbmFsOiBBYm9ydFNpZ25hbC50aW1lb3V0KDIwXzAwMCksXG4gICAgfSk7XG4gICAgaWYgKCFyZXMub2spIHJldHVybjtcbiAgICBjb25zdCByZWwgPSAoYXdhaXQgcmVzLmpzb24oKSkgYXMgeyB0YWdfbmFtZT86IHN0cmluZzsgaHRtbF91cmw/OiBzdHJpbmcgfTtcbiAgICBjb25zdCB2ZXIgPSBTdHJpbmcocmVsLnRhZ19uYW1lID8/IFwiXCIpLnJlcGxhY2UoL152L2ksIFwiXCIpO1xuICAgIGlmICh2ZXIgJiYgaXNOZXdlclZlcnNpb24odmVyLCBhcHAuZ2V0VmVyc2lvbigpKSkge1xuICAgICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiYXZhaWxhYmxlXCIsIHZlcnNpb246IHZlciwgbW9kZTogXCJtYW51YWxcIiwgdXJsOiByZWwuaHRtbF91cmwsIGVycm9yOiB1bmRlZmluZWQgfSk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvKiBcdTA0M0RcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDM1XHUwNDQyXHUwNDM4IFx1MjAxNCBcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzAsIFx1MDQzRlx1MDQzRVx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMVx1MDQ0M1x1MDQzNVx1MDQzQyBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDQzXHUwNDRFXHUwNDQ5XHUwNDM1XHUwNDM5IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzQVx1MDQzNSAqL1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpbml0VXBkYXRlcigpOiB2b2lkIHtcbiAgaWYgKGluaXRpYWxpemVkKSByZXR1cm47XG4gIGluaXRpYWxpemVkID0gdHJ1ZTtcbiAgc3RhdGUgPSB7IC4uLnN0YXRlLCBjdXJyZW50VmVyc2lvbjogYXBwLmdldFZlcnNpb24oKSB9O1xuXG4gIGlwY01haW4uaGFuZGxlKFwidXBkYXRlcjpzdGF0ZVwiLCAoKSA9PiBzdGF0ZSk7XG4gIGlwY01haW4uaGFuZGxlKFwidXBkYXRlcjphY3Rpb25cIiwgYXN5bmMgKCkgPT4ge1xuICAgIGlmIChzdGF0ZS5zdGF0dXMgPT09IFwiYXZhaWxhYmxlXCIpIHtcbiAgICAgIGlmIChzdGF0ZS5tb2RlID09PSBcIm1hbnVhbFwiKSB7XG4gICAgICAgIGlmIChzdGF0ZS51cmwpIGF3YWl0IHNoZWxsLm9wZW5FeHRlcm5hbChzdGF0ZS51cmwpO1xuICAgICAgICByZXR1cm4gc3RhdGU7XG4gICAgICB9XG4gICAgICBzZXRTdGF0ZSh7IHN0YXR1czogXCJkb3dubG9hZGluZ1wiLCBwZXJjZW50OiAwLCBlcnJvcjogdW5kZWZpbmVkIH0pO1xuICAgICAgYXV0b1VwZGF0ZXIuZG93bmxvYWRVcGRhdGUoKS5jYXRjaCgoZXJyOiB1bmtub3duKSA9PiB7XG4gICAgICAgIHNldFN0YXRlKHsgc3RhdHVzOiBcImF2YWlsYWJsZVwiLCBlcnJvcjogU3RyaW5nKChlcnIgYXMgRXJyb3IpPy5tZXNzYWdlID8/IGVycikgfSk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybiBzdGF0ZTtcbiAgICB9XG4gICAgaWYgKHN0YXRlLnN0YXR1cyA9PT0gXCJkb3dubG9hZGVkXCIpIHtcbiAgICAgIC8vIFx1MDQ0Mlx1MDQzOFx1MDQ0NVx1MDQzMFx1MDQ0RiBcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0M0FcdTA0MzAgXHUwNDM4IFx1MDQzMFx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQzQ1x1MDQzMFx1MDQ0Mlx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQ0MVx1MDQzQVx1MDQzOFx1MDQzOSBcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0EgXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQzOFxuICAgICAgYXV0b1VwZGF0ZXIucXVpdEFuZEluc3RhbGwodHJ1ZSwgdHJ1ZSk7XG4gICAgfVxuICAgIHJldHVybiBzdGF0ZTtcbiAgfSk7XG5cbiAgLy8gXHUwNDMyIFx1MDQ0MFx1MDQzNVx1MDQzNlx1MDQzOFx1MDQzQ1x1MDQzNSBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0NDBcdTA0MzBcdTA0MzFcdTA0M0VcdTA0NDJcdTA0M0FcdTA0MzggXHUwNDNFXHUwNDMxXHUwNDNEXHUwNDNFXHUwNDMyXHUwNDNCXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzRFx1MDQzNSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NEZcdTA0MzVcdTA0M0NcbiAgaWYgKCFhcHAuaXNQYWNrYWdlZCkgcmV0dXJuO1xuXG4gIGlmIChwcm9jZXNzLmVudi5QT1JUQUJMRV9FWEVDVVRBQkxFX0RJUikge1xuICAgIHNldFN0YXRlKHsgbW9kZTogXCJtYW51YWxcIiB9KTtcbiAgICB2b2lkIGNoZWNrUG9ydGFibGUoKTtcbiAgICBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIGNoZWNrUG9ydGFibGUoKSwgQ0hFQ0tfSU5URVJWQUwpO1xuICAgIHJldHVybjtcbiAgfVxuXG4gIGF1dG9VcGRhdGVyLmF1dG9Eb3dubG9hZCA9IGZhbHNlO1xuICBhdXRvVXBkYXRlci5hdXRvSW5zdGFsbE9uQXBwUXVpdCA9IHRydWU7XG5cbiAgYXV0b1VwZGF0ZXIub24oXCJ1cGRhdGUtYXZhaWxhYmxlXCIsIChpbmZvKSA9PiB7XG4gICAgc2V0U3RhdGUoeyBzdGF0dXM6IFwiYXZhaWxhYmxlXCIsIHZlcnNpb246IGluZm8udmVyc2lvbiwgbW9kZTogXCJhdXRvXCIsIGVycm9yOiB1bmRlZmluZWQgfSk7XG4gIH0pO1xuICBhdXRvVXBkYXRlci5vbihcInVwZGF0ZS1ub3QtYXZhaWxhYmxlXCIsICgpID0+IHtcbiAgICBpZiAoc3RhdGUuc3RhdHVzICE9PSBcImRvd25sb2FkaW5nXCIgJiYgc3RhdGUuc3RhdHVzICE9PSBcImRvd25sb2FkZWRcIikgc2V0U3RhdGUoeyBzdGF0dXM6IFwiaWRsZVwiIH0pO1xuICB9KTtcbiAgYXV0b1VwZGF0ZXIub24oXCJkb3dubG9hZC1wcm9ncmVzc1wiLCAocCkgPT4ge1xuICAgIHNldFN0YXRlKHtcbiAgICAgIHN0YXR1czogXCJkb3dubG9hZGluZ1wiLFxuICAgICAgcGVyY2VudDogTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKHAucGVyY2VudCkpKSxcbiAgICB9KTtcbiAgfSk7XG4gIGF1dG9VcGRhdGVyLm9uKFwidXBkYXRlLWRvd25sb2FkZWRcIiwgKGluZm8pID0+IHtcbiAgICBzZXRTdGF0ZSh7IHN0YXR1czogXCJkb3dubG9hZGVkXCIsIHZlcnNpb246IGluZm8udmVyc2lvbiwgcGVyY2VudDogMTAwIH0pO1xuICB9KTtcbiAgYXV0b1VwZGF0ZXIub24oXCJlcnJvclwiLCAoZXJyKSA9PiB7XG4gICAgLy8gXHUwNDNFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzQVx1MDQzOCAoXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzNVx1MDQ0Mlx1MDQzOCwgXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDM3XHUwNDMwIFx1MDQzNVx1MDQ0OVx1MDQ1MSBcdTA0M0RcdTA0MzVcdTA0NDIpIFx1MjAxNCBcdTA0M0RcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNBXHUwNDMwXHUwNDM3XHUwNDRCXHUwNDMyXHUwNDMwXHUwNDM1XHUwNDNDOyBcdTA0M0VcdTA0NDhcdTA0MzhcdTA0MzFcdTA0M0FcdTA0NDMgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDM4XHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGIFx1MjAxNCBcdTA0MzRcdTA0MzBcdTA0NTFcdTA0M0MgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDQyXHUwNDRDXG4gICAgaWYgKHN0YXRlLnN0YXR1cyA9PT0gXCJkb3dubG9hZGluZ1wiKSB7XG4gICAgICBzZXRTdGF0ZSh7IHN0YXR1czogXCJhdmFpbGFibGVcIiwgZXJyb3I6IFN0cmluZygoZXJyIGFzIEVycm9yKT8ubWVzc2FnZSA/PyBlcnIpIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgY2hlY2sgPSAoKSA9PiB7XG4gICAgYXV0b1VwZGF0ZXIuY2hlY2tGb3JVcGRhdGVzKCkuY2F0Y2goKCkgPT4ge1xuICAgICAgLyogXHUwNDNEXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzNVx1MDQ0Mlx1MDQzOCBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQwXHUwNDM1XHUwNDNCXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDMyIFx1MjAxNCBcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzAgKi9cbiAgICB9KTtcbiAgfTtcbiAgY2hlY2soKTtcbiAgc2V0SW50ZXJ2YWwoY2hlY2ssIENIRUNLX0lOVEVSVkFMKTtcbn1cbiIsICIvKiogXHUwNDIxXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDRGXHUwNDNEXHUwNDM4XHUwNDM1IFx1MDQzMFx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQzRVx1MDQzMVx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiwgXHUwNDNFXHUwNDMxXHUwNDQ5XHUwNDM1XHUwNDM1IFx1MDQzNFx1MDQzQlx1MDQ0RiBtYWluLVx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0Nlx1MDQzNVx1MDQ0MVx1MDQ0MVx1MDQzMCBcdTA0MzggXHUwNDM4XHUwNDNEXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDQ0XHUwNDM1XHUwNDM5XHUwNDQxXHUwNDMwICovXG5leHBvcnQgdHlwZSBVcGRhdGVTdGF0dXMgPSBcImlkbGVcIiB8IFwiYXZhaWxhYmxlXCIgfCBcImRvd25sb2FkaW5nXCIgfCBcImRvd25sb2FkZWRcIjtcblxuZXhwb3J0IGludGVyZmFjZSBVcGRhdGVTdGF0ZSB7XG4gIHN0YXR1czogVXBkYXRlU3RhdHVzO1xuICAvKiogXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDQzXHUwNDQ5XHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQ0RiBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0JcdTA0M0VcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYgKi9cbiAgY3VycmVudFZlcnNpb246IHN0cmluZztcbiAgLyoqIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQ0RiwgXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzMiBcdTA0NDBcdTA0MzVcdTA0M0JcdTA0MzhcdTA0MzdcdTA0MzUgR2l0SHViICovXG4gIHZlcnNpb24/OiBzdHJpbmc7XG4gIC8qKiBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzNcdTA0NDBcdTA0MzVcdTA0NDFcdTA0NDEgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDQwXHUwNDQzXHUwNDM3XHUwNDNBXHUwNDM4IDBcdTIwMTMxMDAgKi9cbiAgcGVyY2VudD86IG51bWJlcjtcbiAgLyoqIGF1dG8gXHUyMDE0IFx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQ0OVx1MDQzOFx1MDQzQSBcdTA0NDFcdTA0MzBcdTA0M0MgXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDQ3XHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzOCBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzdcdTA0MzBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDI7IG1hbnVhbCBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDQyXHUwNDMwXHUwNDQyXHUwNDM4XHUwNDMyXHUwNDNEXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQ0RiwgXHUwNDNFXHUwNDQyXHUwNDNBXHUwNDQwXHUwNDRCXHUwNDMyXHUwNDMwXHUwNDM1XHUwNDNDIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0Nlx1MDQ0MyBcdTA0NDBcdTA0MzVcdTA0M0JcdTA0MzhcdTA0MzdcdTA0MzAgKi9cbiAgbW9kZTogXCJhdXRvXCIgfCBcIm1hbnVhbFwiO1xuICB1cmw/OiBzdHJpbmc7XG4gIGVycm9yPzogc3RyaW5nO1xufVxuXG4vKiogXHUwNDIxXHUwNDQwXHUwNDMwXHUwNDMyXHUwNDNEXHUwNDM4XHUwNDMyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQzOFx1MDQzOCBcdTAwQUIxLjIuM1x1MDBCQiAvIFx1MDBBQnYxLjIuM1x1MDBCQjogdHJ1ZSwgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IGNhbmRpZGF0ZSBcdTA0M0RcdTA0M0VcdTA0MzJcdTA0MzVcdTA0MzUgY3VycmVudCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGlzTmV3ZXJWZXJzaW9uKGNhbmRpZGF0ZTogc3RyaW5nLCBjdXJyZW50OiBzdHJpbmcpOiBib29sZWFuIHtcbiAgY29uc3QgcGFyc2UgPSAodjogc3RyaW5nKTogbnVtYmVyW10gPT5cbiAgICB2XG4gICAgICAudHJpbSgpXG4gICAgICAucmVwbGFjZSgvXnYvaSwgXCJcIilcbiAgICAgIC5zcGxpdChcIi1cIilbMF1cbiAgICAgIC5zcGxpdChcIi5cIilcbiAgICAgIC5tYXAoKHgpID0+IHBhcnNlSW50KHgsIDEwKSB8fCAwKTtcbiAgY29uc3QgYSA9IHBhcnNlKGNhbmRpZGF0ZSk7XG4gIGNvbnN0IGIgPSBwYXJzZShjdXJyZW50KTtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBNYXRoLm1heChhLmxlbmd0aCwgYi5sZW5ndGgpOyBpKyspIHtcbiAgICBjb25zdCB4ID0gYVtpXSA/PyAwO1xuICAgIGNvbnN0IHkgPSBiW2ldID8/IDA7XG4gICAgaWYgKHggIT09IHkpIHJldHVybiB4ID4geTtcbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG4iLCAiaW1wb3J0IER4ZlBhcnNlciBmcm9tIFwiZHhmLXBhcnNlclwiO1xuaW1wb3J0IHR5cGUgeyBEeGZHZW9tZXRyeSB9IGZyb20gXCIuL3R5cGVzXCI7XG5cbmludGVyZmFjZSBTZWcge1xuICB4MTogbnVtYmVyO1xuICB5MTogbnVtYmVyO1xuICB4MjogbnVtYmVyO1xuICB5MjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQ2lyY2xlIHtcbiAgY3g6IG51bWJlcjtcbiAgY3k6IG51bWJlcjtcbiAgcjogbnVtYmVyO1xufVxuXG5jb25zdCBFUFMgPSAxZS02O1xuXG5mdW5jdGlvbiB1bml0c1NjYWxlKGhlYWRlcjogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmRlZmluZWQpOiBudW1iZXIge1xuICBjb25zdCB2ID0gaGVhZGVyPy5bXCIkSU5TVU5JVFNcIl0gYXMgbnVtYmVyIHwgdW5kZWZpbmVkO1xuICAvLyAwLzQvXHUwNDNGXHUwNDNFIFx1MDQ0M1x1MDQzQ1x1MDQzRVx1MDQzQlx1MDQ0N1x1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RSBcdTIwMTQgXHUwNDNDXHUwNDNDOyAxIFx1MjAxNCBcdTA0MzRcdTA0NEVcdTA0MzlcdTA0M0MsIDIgXHUyMDE0IFx1MDQ0NFx1MDQ0M1x1MDQ0MiwgNSBcdTIwMTQgXHUwNDQxXHUwNDNDLCA2IFx1MjAxNCBcdTA0M0NcbiAgc3dpdGNoICh2KSB7XG4gICAgY2FzZSAxOlxuICAgICAgcmV0dXJuIDI1LjQ7XG4gICAgY2FzZSAyOlxuICAgICAgcmV0dXJuIDMwNC44O1xuICAgIGNhc2UgNTpcbiAgICAgIHJldHVybiAxMDtcbiAgICBjYXNlIDY6XG4gICAgICByZXR1cm4gMTAwMDtcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIDE7XG4gIH1cbn1cblxuLyoqIFx1MDQxN1x1MDQzMFx1MDQzQ1x1MDQ0Qlx1MDQzQVx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzggXHUwNDMyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQ0QiBcdTA0MzggXHUwNDQxXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0OVx1MDQzMFx1MDQzNFx1MDQ0QyBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0MzNcdTA0M0UgKFx1MDQ0NFx1MDQzRVx1MDQ0MFx1MDQzQ1x1MDQ0M1x1MDQzQlx1MDQzMCBcdTA0NDhcdTA0M0RcdTA0NDNcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEYpLiAqL1xuZnVuY3Rpb24gY2hhaW5Mb29wcyhzZWdzOiBTZWdbXSk6IHsgYXJlYTogbnVtYmVyOyBwZXJpbWV0ZXI6IG51bWJlcjsgdzogbnVtYmVyOyBoOiBudW1iZXIgfVtdIHtcbiAgY29uc3QgcmVtYWluaW5nID0gWy4uLnNlZ3NdO1xuICBjb25zdCBsb29wczogeyBhcmVhOiBudW1iZXI7IHBlcmltZXRlcjogbnVtYmVyOyB3OiBudW1iZXI7IGg6IG51bWJlciB9W10gPSBbXTtcblxuICB3aGlsZSAocmVtYWluaW5nLmxlbmd0aCA+IDApIHtcbiAgICBjb25zdCBsb29wOiBTZWdbXSA9IFtyZW1haW5pbmcucG9wKCkhXTtcbiAgICBsZXQgY2xvc2VkID0gZmFsc2U7XG4gICAgd2hpbGUgKCFjbG9zZWQgJiYgcmVtYWluaW5nLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IHRhaWwgPSBsb29wW2xvb3AubGVuZ3RoIC0gMV0ueDI7XG4gICAgICBjb25zdCB0YWlsWSA9IGxvb3BbbG9vcC5sZW5ndGggLSAxXS55MjtcbiAgICAgIGxldCBpZHggPSByZW1haW5pbmcuZmluZEluZGV4KFxuICAgICAgICAocykgPT5cbiAgICAgICAgICAoTWF0aC5hYnMocy54MSAtIHRhaWwpIDwgRVBTICYmIE1hdGguYWJzKHMueTEgLSB0YWlsWSkgPCBFUFMpIHx8XG4gICAgICAgICAgKE1hdGguYWJzKHMueDIgLSB0YWlsKSA8IEVQUyAmJiBNYXRoLmFicyhzLnkyIC0gdGFpbFkpIDwgRVBTKSxcbiAgICAgICk7XG4gICAgICBpZiAoaWR4ID09PSAtMSkgYnJlYWs7XG4gICAgICBjb25zdCBzZWcgPSByZW1haW5pbmcuc3BsaWNlKGlkeCwgMSlbMF07XG4gICAgICBpZiAoTWF0aC5hYnMoc2VnLngyIC0gdGFpbCkgPCBFUFMgJiYgTWF0aC5hYnMoc2VnLnkyIC0gdGFpbFkpIDwgRVBTKSB7XG4gICAgICAgIGxvb3AucHVzaCh7IHgxOiBzZWcueDIsIHkxOiBzZWcueTIsIHgyOiBzZWcueDEsIHkyOiBzZWcueTEgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBsb29wLnB1c2goc2VnKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGhlYWQgPSBsb29wWzBdLngxO1xuICAgICAgY29uc3QgaGVhZFkgPSBsb29wWzBdLnkxO1xuICAgICAgY29uc3QgbGFzdCA9IGxvb3BbbG9vcC5sZW5ndGggLSAxXTtcbiAgICAgIGlmIChNYXRoLmFicyhsYXN0LngyIC0gaGVhZCkgPCBFUFMgJiYgTWF0aC5hYnMobGFzdC55MiAtIGhlYWRZKSA8IEVQUykgY2xvc2VkID0gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKCFjbG9zZWQpIGNvbnRpbnVlOyAvLyBcdTA0M0RcdTA0MzVcdTA0MzdcdTA0MzBcdTA0M0NcdTA0M0FcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDQzXHUwNDQyXHUwNDM4IFx1MDQzRFx1MDQzNSBcdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0MzdcdTA0NDNcdTA0NEVcdTA0NDIgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDXG5cbiAgICBsZXQgYXJlYSA9IDA7XG4gICAgbGV0IHBlcmltZXRlciA9IDA7XG4gICAgbGV0IG1pblggPSBJbmZpbml0eTtcbiAgICBsZXQgbWluWSA9IEluZmluaXR5O1xuICAgIGxldCBtYXhYID0gLUluZmluaXR5O1xuICAgIGxldCBtYXhZID0gLUluZmluaXR5O1xuICAgIGZvciAoY29uc3QgcyBvZiBsb29wKSB7XG4gICAgICBhcmVhICs9IHMueDEgKiBzLnkyIC0gcy54MiAqIHMueTE7XG4gICAgICBwZXJpbWV0ZXIgKz0gTWF0aC5oeXBvdChzLngyIC0gcy54MSwgcy55MiAtIHMueTEpO1xuICAgICAgbWluWCA9IE1hdGgubWluKG1pblgsIHMueDEsIHMueDIpO1xuICAgICAgbWluWSA9IE1hdGgubWluKG1pblksIHMueTEsIHMueTIpO1xuICAgICAgbWF4WCA9IE1hdGgubWF4KG1heFgsIHMueDEsIHMueDIpO1xuICAgICAgbWF4WSA9IE1hdGgubWF4KG1heFksIHMueTEsIHMueTIpO1xuICAgIH1cbiAgICBsb29wcy5wdXNoKHsgYXJlYTogTWF0aC5hYnMoYXJlYSkgLyAyLCBwZXJpbWV0ZXIsIHc6IG1heFggLSBtaW5YLCBoOiBtYXhZIC0gbWluWSB9KTtcbiAgfVxuICByZXR1cm4gbG9vcHM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhbmFseXplRHhmKHRleHQ6IHN0cmluZyk6IER4Zkdlb21ldHJ5IHtcbiAgY29uc3QgcGFyc2VyID0gbmV3IER4ZlBhcnNlcigpO1xuICBsZXQgcGFyc2VkOiB7IGVudGl0aWVzPzogdW5rbm93bltdOyBoZWFkZXI/OiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB9O1xuICB0cnkge1xuICAgIHBhcnNlZCA9IHBhcnNlci5wYXJzZVN5bmModGV4dCkgYXMgdHlwZW9mIHBhcnNlZDtcbiAgfSBjYXRjaCB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDFEXHUwNDM1IFx1MDQ0M1x1MDQzNFx1MDQzMFx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQ0QyBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0NDJcdTA0NEMgRFhGLVx1MDQ0NFx1MDQzMFx1MDQzOVx1MDQzQlwiKTtcbiAgfVxuICBjb25zdCBzY2FsZSA9IHVuaXRzU2NhbGUocGFyc2VkPy5oZWFkZXIpO1xuXG4gIGNvbnN0IHNlZ3M6IFNlZ1tdID0gW107XG4gIGNvbnN0IGNpcmNsZXM6IENpcmNsZVtdID0gW107XG4gIGNvbnN0IHByZXZpZXdTZWdzOiBudW1iZXJbXVtdID0gW107XG4gIGNvbnN0IGFyY1BpZWNlczogeyBjeDogbnVtYmVyOyBjeTogbnVtYmVyOyByOiBudW1iZXI7IHN3ZWVwOiBudW1iZXI7IGNob3JkU3RhcnQ6IG51bWJlcjsgY2hvcmRFbmQ6IG51bWJlciB9W10gPSBbXTtcbiAgbGV0IG1pblggPSBJbmZpbml0eTtcbiAgbGV0IG1pblkgPSBJbmZpbml0eTtcbiAgbGV0IG1heFggPSAtSW5maW5pdHk7XG4gIGxldCBtYXhZID0gLUluZmluaXR5O1xuICBsZXQgY3V0TSA9IDA7XG5cbiAgY29uc3QgdHJhY2sgPSAoeDogbnVtYmVyLCB5OiBudW1iZXIpID0+IHtcbiAgICBpZiAoeCA8IG1pblgpIG1pblggPSB4O1xuICAgIGlmICh5IDwgbWluWSkgbWluWSA9IHk7XG4gICAgaWYgKHggPiBtYXhYKSBtYXhYID0geDtcbiAgICBpZiAoeSA+IG1heFkpIG1heFkgPSB5O1xuICB9O1xuXG4gIGZvciAoY29uc3QgZSBvZiAocGFyc2VkPy5lbnRpdGllcyA/PyBbXSkgYXMgUmVjb3JkPHN0cmluZywgbmV2ZXI+W10pIHtcbiAgICBjb25zdCB0eXBlID0gZS50eXBlIGFzIHN0cmluZztcbiAgICBpZiAodHlwZSA9PT0gXCJMSU5FXCIpIHtcbiAgICAgIGNvbnN0IHYgPSBlIGFzIHVua25vd24gYXMgeyB2ZXJ0aWNlczogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W10gfTtcbiAgICAgIGNvbnN0IFthLCBiXSA9IHYudmVydGljZXMgPz8gW107XG4gICAgICBpZiAoIWEgfHwgIWIpIGNvbnRpbnVlO1xuICAgICAgc2Vncy5wdXNoKHsgeDE6IGEueCAqIHNjYWxlLCB5MTogYS55ICogc2NhbGUsIHgyOiBiLnggKiBzY2FsZSwgeTI6IGIueSAqIHNjYWxlIH0pO1xuICAgICAgdHJhY2soYS54ICogc2NhbGUsIGEueSAqIHNjYWxlKTtcbiAgICAgIHRyYWNrKGIueCAqIHNjYWxlLCBiLnkgKiBzY2FsZSk7XG4gICAgICBwcmV2aWV3U2Vncy5wdXNoKFthLnggKiBzY2FsZSwgYS55ICogc2NhbGUsIGIueCAqIHNjYWxlLCBiLnkgKiBzY2FsZV0pO1xuICAgICAgY3V0TSArPSBNYXRoLmh5cG90KChiLnggLSBhLngpICogc2NhbGUsIChiLnkgLSBhLnkpICogc2NhbGUpIC8gMTAwMDtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiQ0lSQ0xFXCIpIHtcbiAgICAgIGNvbnN0IGMgPSBlIGFzIHVua25vd24gYXMgeyBjZW50ZXI6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfTsgcmFkaXVzOiBudW1iZXIgfTtcbiAgICAgIGlmICghYz8uY2VudGVyIHx8IGMucmFkaXVzID09IG51bGwpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgciA9IGMucmFkaXVzICogc2NhbGU7XG4gICAgICBjaXJjbGVzLnB1c2goeyBjeDogYy5jZW50ZXIueCAqIHNjYWxlLCBjeTogYy5jZW50ZXIueSAqIHNjYWxlLCByIH0pO1xuICAgICAgdHJhY2soYy5jZW50ZXIueCAqIHNjYWxlIC0gciwgYy5jZW50ZXIueSAqIHNjYWxlIC0gcik7XG4gICAgICB0cmFjayhjLmNlbnRlci54ICogc2NhbGUgKyByLCBjLmNlbnRlci55ICogc2NhbGUgKyByKTtcbiAgICAgIGN1dE0gKz0gKDIgKiBNYXRoLlBJICogcikgLyAxMDAwO1xuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gXCJMV1BPTFlMSU5FXCIgfHwgdHlwZSA9PT0gXCJQT0xZTElORVwiKSB7XG4gICAgICBjb25zdCB2ID0gZSBhcyB1bmtub3duIGFzIHsgdmVydGljZXM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfVtdOyBzaGFwZT86IGJvb2xlYW47IGNsb3NlZD86IGJvb2xlYW4gfTtcbiAgICAgIGNvbnN0IHB0cyA9ICh2LnZlcnRpY2VzID8/IFtdKS5tYXAoKHApID0+ICh7IHg6IHAueCAqIHNjYWxlLCB5OiBwLnkgKiBzY2FsZSB9KSk7XG4gICAgICBpZiAocHRzLmxlbmd0aCA8IDIpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgY2xvc2VkRmxhZyA9IHR5cGUgPT09IFwiTFdQT0xZTElORVwiID8gQm9vbGVhbih2LnNoYXBlKSA6IEJvb2xlYW4odi5jbG9zZWQpO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwdHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29uc3QgYSA9IHB0c1tpXTtcbiAgICAgICAgY29uc3QgaXNDbG9zaW5nID0gaSA9PT0gcHRzLmxlbmd0aCAtIDE7XG4gICAgICAgIGlmIChpc0Nsb3NpbmcgJiYgIWNsb3NlZEZsYWcpIGJyZWFrO1xuICAgICAgICBjb25zdCBiID0gcHRzWyhpICsgMSkgJSBwdHMubGVuZ3RoXTtcbiAgICAgICAgc2Vncy5wdXNoKHsgeDE6IGEueCwgeTE6IGEueSwgeDI6IGIueCwgeTI6IGIueSB9KTtcbiAgICAgICAgcHJldmlld1NlZ3MucHVzaChbYS54LCBhLnksIGIueCwgYi55XSk7XG4gICAgICAgIHRyYWNrKGEueCwgYS55KTtcbiAgICAgICAgdHJhY2soYi54LCBiLnkpO1xuICAgICAgICBjdXRNICs9IE1hdGguaHlwb3QoYi54IC0gYS54LCBiLnkgLSBhLnkpIC8gMTAwMDtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiQVJDXCIpIHtcbiAgICAgIGNvbnN0IGMgPSBlIGFzIHVua25vd24gYXMge1xuICAgICAgICBjZW50ZXI6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfTtcbiAgICAgICAgcmFkaXVzOiBudW1iZXI7XG4gICAgICAgIHN0YXJ0QW5nbGU/OiBudW1iZXI7XG4gICAgICAgIGVuZEFuZ2xlPzogbnVtYmVyO1xuICAgICAgICBhbmdsZUxlbmd0aD86IG51bWJlcjtcbiAgICAgIH07XG4gICAgICBpZiAoIWM/LmNlbnRlciB8fCBjLnJhZGl1cyA9PSBudWxsKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHIgPSBjLnJhZGl1cyAqIHNjYWxlO1xuICAgICAgY29uc3QgY3ggPSBjLmNlbnRlci54ICogc2NhbGU7XG4gICAgICBjb25zdCBjeSA9IGMuY2VudGVyLnkgKiBzY2FsZTtcbiAgICAgIGNvbnN0IGEwID0gYy5zdGFydEFuZ2xlID8/IDA7XG4gICAgICBjb25zdCBzd2VlcCA9XG4gICAgICAgIGMuYW5nbGVMZW5ndGggIT0gbnVsbCAmJiBjLmFuZ2xlTGVuZ3RoID4gMFxuICAgICAgICAgID8gYy5hbmdsZUxlbmd0aFxuICAgICAgICAgIDogKGMuZW5kQW5nbGUgPz8gMCkgLSBhMCArICgoYy5lbmRBbmdsZSA/PyAwKSA8PSBhMCA/IDIgKiBNYXRoLlBJIDogMCk7XG4gICAgICBjdXRNICs9IChyICogc3dlZXApIC8gMTAwMDtcbiAgICAgIC8vIFx1MDQzNFx1MDQ0M1x1MDQzM1x1MDQzMCBcdTA0MzBcdTA0M0ZcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0NDFcdTA0MzhcdTA0M0NcdTA0MzhcdTA0NDBcdTA0NDNcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQ1XHUwNDNFXHUwNDQwXHUwNDM0XHUwNDMwXHUwNDNDXHUwNDM4IFx1MjAxNCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQ5XHUwNDMwXHUwNDM0XHUwNDM4LCBcdTA0MzdcdTA0MzBcdTA0M0NcdTA0NEJcdTA0M0FcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEYgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDMwIFx1MDQzOCBcdTA0M0ZcdTA0NDBcdTA0MzVcdTA0MzRcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDFcdTA0M0NcdTA0M0VcdTA0NDJcdTA0NDBcdTA0MzBcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoNiwgTWF0aC5jZWlsKChzd2VlcCAvICgyICogTWF0aC5QSSkpICogMzIpKTtcbiAgICAgIGNvbnN0IGNob3JkU3RhcnQgPSBzZWdzLmxlbmd0aDtcbiAgICAgIGxldCBwcmV2ID0geyB4OiBjeCArIHIgKiBNYXRoLmNvcyhhMCksIHk6IGN5ICsgciAqIE1hdGguc2luKGEwKSB9O1xuICAgICAgdHJhY2socHJldi54LCBwcmV2LnkpO1xuICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPD0gc3RlcHM7IGkrKykge1xuICAgICAgICBjb25zdCBhbmcgPSBhMCArIChzd2VlcCAqIGkpIC8gc3RlcHM7XG4gICAgICAgIGNvbnN0IHB0ID0geyB4OiBjeCArIHIgKiBNYXRoLmNvcyhhbmcpLCB5OiBjeSArIHIgKiBNYXRoLnNpbihhbmcpIH07XG4gICAgICAgIHNlZ3MucHVzaCh7IHgxOiBwcmV2LngsIHkxOiBwcmV2LnksIHgyOiBwdC54LCB5MjogcHQueSB9KTtcbiAgICAgICAgcHJldmlld1NlZ3MucHVzaChbcHJldi54LCBwcmV2LnksIHB0LngsIHB0LnldKTtcbiAgICAgICAgdHJhY2socHQueCwgcHQueSk7XG4gICAgICAgIHByZXYgPSBwdDtcbiAgICAgIH1cbiAgICAgIGFyY1BpZWNlcy5wdXNoKHsgY3gsIGN5LCByLCBzd2VlcCwgY2hvcmRTdGFydCwgY2hvcmRFbmQ6IHNlZ3MubGVuZ3RoIH0pO1xuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gXCJFTExJUFNFXCIpIHtcbiAgICAgIGNvbnN0IGMgPSBlIGFzIHVua25vd24gYXMge1xuICAgICAgICBjZW50ZXI6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfTtcbiAgICAgICAgbWFqb3JBeGlzRW5kUG9pbnQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfTtcbiAgICAgICAgYXhpc1JhdGlvPzogbnVtYmVyO1xuICAgICAgICBzdGFydEFuZ2xlRGVncmVlcz86IG51bWJlcjtcbiAgICAgICAgZW5kQW5nbGVEZWdyZWVzPzogbnVtYmVyO1xuICAgICAgfTtcbiAgICAgIGlmICghYz8uY2VudGVyIHx8ICFjLm1ham9yQXhpc0VuZFBvaW50KSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHJ4ID0gTWF0aC5oeXBvdChjLm1ham9yQXhpc0VuZFBvaW50LngsIGMubWFqb3JBeGlzRW5kUG9pbnQueSkgKiBzY2FsZTtcbiAgICAgIGNvbnN0IHJ5ID0gcnggKiAoYy5heGlzUmF0aW8gPz8gMSk7XG4gICAgICBjb25zdCByb3QgPSBNYXRoLmF0YW4yKGMubWFqb3JBeGlzRW5kUG9pbnQueSwgYy5tYWpvckF4aXNFbmRQb2ludC54KTtcbiAgICAgIGNvbnN0IGEwID0gYy5zdGFydEFuZ2xlRGVncmVlcyA/PyAwO1xuICAgICAgY29uc3QgYTEgPSBjLmVuZEFuZ2xlRGVncmVlcyA/PyAyICogTWF0aC5QSTtcbiAgICAgIGxldCBwcmV2OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IDQ4OyBpKyspIHtcbiAgICAgICAgY29uc3QgdCA9IGEwICsgKChhMSAtIGEwKSAqIGkpIC8gNDg7XG4gICAgICAgIGNvbnN0IGV4ID0gcnggKiBNYXRoLmNvcyh0KTtcbiAgICAgICAgY29uc3QgZXkgPSByeSAqIE1hdGguc2luKHQpO1xuICAgICAgICBjb25zdCBwdCA9IHtcbiAgICAgICAgICB4OiBjLmNlbnRlci54ICogc2NhbGUgKyBleCAqIE1hdGguY29zKHJvdCkgLSBleSAqIE1hdGguc2luKHJvdCksXG4gICAgICAgICAgeTogYy5jZW50ZXIueSAqIHNjYWxlICsgZXggKiBNYXRoLnNpbihyb3QpICsgZXkgKiBNYXRoLmNvcyhyb3QpLFxuICAgICAgICB9O1xuICAgICAgICB0cmFjayhwdC54LCBwdC55KTtcbiAgICAgICAgaWYgKHByZXYpIHtcbiAgICAgICAgICBzZWdzLnB1c2goeyB4MTogcHJldi54LCB5MTogcHJldi55LCB4MjogcHQueCwgeTI6IHB0LnkgfSk7XG4gICAgICAgICAgcHJldmlld1NlZ3MucHVzaChbcHJldi54LCBwcmV2LnksIHB0LngsIHB0LnldKTtcbiAgICAgICAgICBjdXRNICs9IE1hdGguaHlwb3QocHQueCAtIHByZXYueCwgcHQueSAtIHByZXYueSkgLyAxMDAwO1xuICAgICAgICB9XG4gICAgICAgIHByZXYgPSBwdDtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiU1BMSU5FXCIpIHtcbiAgICAgIC8vIFx1MDQzMFx1MDQzRlx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQ0MVx1MDQzOFx1MDQzQ1x1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQ0RiBcdTA0M0ZcdTA0M0UgXHUwNDNFXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDNDIFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzQVx1MDQzMFx1MDQzQyBcdTIwMTQgXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDM3XHUwNDNBXHUwNDNFIFx1MDQzQSBcdTA0NDBcdTA0MzVcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0M0NcdTA0NDMgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDQzIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzMFxuICAgICAgY29uc3QgdiA9IGUgYXMgdW5rbm93biBhcyB7IGNvbnRyb2xQb2ludHM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfVtdOyBjbG9zZWQ/OiBib29sZWFuIH07XG4gICAgICBjb25zdCBwdHMgPSAodi5jb250cm9sUG9pbnRzID8/IFtdKS5tYXAoKHApID0+ICh7IHg6IHAueCAqIHNjYWxlLCB5OiBwLnkgKiBzY2FsZSB9KSk7XG4gICAgICBpZiAocHRzLmxlbmd0aCA8IDIpIGNvbnRpbnVlO1xuICAgICAgaWYgKHYuY2xvc2VkICYmIHB0cy5sZW5ndGggPiAyKSBwdHMucHVzaChwdHNbMF0pO1xuICAgICAgbGV0IHByZXY6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICAgICAgZm9yIChjb25zdCBwdCBvZiBwdHMpIHtcbiAgICAgICAgdHJhY2socHQueCwgcHQueSk7XG4gICAgICAgIGlmIChwcmV2KSB7XG4gICAgICAgICAgc2Vncy5wdXNoKHsgeDE6IHByZXYueCwgeTE6IHByZXYueSwgeDI6IHB0LngsIHkyOiBwdC55IH0pO1xuICAgICAgICAgIHByZXZpZXdTZWdzLnB1c2goW3ByZXYueCwgcHJldi55LCBwdC54LCBwdC55XSk7XG4gICAgICAgICAgY3V0TSArPSBNYXRoLmh5cG90KHB0LnggLSBwcmV2LngsIHB0LnkgLSBwcmV2LnkpIC8gMTAwMDtcbiAgICAgICAgfVxuICAgICAgICBwcmV2ID0gcHQ7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gXHUwNDE0XHUwNDQzXHUwNDMzXHUwNDM4LCBcdTA0MzIgXHUwNDQxXHUwNDQzXHUwNDNDXHUwNDNDXHUwNDM1IFx1MDQ0MVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzQlx1MDQ0Rlx1MDQ0RVx1MDQ0OVx1MDQzOFx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0M0RcdTA0NDNcdTA0NEUgXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDIChcdTA0M0VcdTA0MzRcdTA0M0RcdTA0M0UgXHUwNDM4IFx1MDQ0Mlx1MDQzRSBcdTA0MzZcdTA0MzUgXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDNFKSBcdTIwMTQgXHUwNDREXHUwNDQyXHUwNDNFIFx1MDQzRVx1MDQ0Mlx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzNSxcbiAgLy8gXHUwNDNEXHUwNDMwXHUwNDQwXHUwNDM4XHUwNDQxXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDNFXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0M1x1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Rlx1MDQzQ1x1MDQzODogXHUwNDQzXHUwNDMxXHUwNDM4XHUwNDQwXHUwNDMwXHUwNDM1XHUwNDNDIFx1MDQzOFx1MDQ0NSBcdTA0NDVcdTA0M0VcdTA0NDBcdTA0MzRcdTA0NEIgXHUwNDM4IFx1MDQ0MFx1MDQzNVx1MDQzM1x1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQzNVx1MDQzQyBcdTA0M0FcdTA0MzBcdTA0M0EgQ0lSQ0xFXG4gIGNvbnN0IGdyb3VwcyA9IG5ldyBNYXA8c3RyaW5nLCB0eXBlb2YgYXJjUGllY2VzPigpO1xuICBmb3IgKGNvbnN0IGEgb2YgYXJjUGllY2VzKSB7XG4gICAgY29uc3Qga2V5ID0gYCR7YS5jeC50b0ZpeGVkKDEpfXwke2EuY3kudG9GaXhlZCgxKX18JHthLnIudG9GaXhlZCgxKX1gO1xuICAgIGNvbnN0IGFyciA9IGdyb3Vwcy5nZXQoa2V5KSA/PyBbXTtcbiAgICBhcnIucHVzaChhKTtcbiAgICBncm91cHMuc2V0KGtleSwgYXJyKTtcbiAgfVxuICBjb25zdCByZW1vdmVJZHggPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgY29uc3QgZHJvcFByZXZpZXcgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgZm9yIChjb25zdCBbLCBhcnJdIG9mIGdyb3Vwcykge1xuICAgIGNvbnN0IHN3ZWVwID0gYXJyLnJlZHVjZSgocywgYSkgPT4gcyArIE1hdGguYWJzKGEuc3dlZXApLCAwKTtcbiAgICBpZiAoc3dlZXAgPj0gMiAqIE1hdGguUEkgLSAwLjA1KSB7XG4gICAgICBjb25zdCB7IGN4LCBjeSwgciB9ID0gYXJyWzBdO1xuICAgICAgY2lyY2xlcy5wdXNoKHsgY3gsIGN5LCByIH0pO1xuICAgICAgZm9yIChjb25zdCBhIG9mIGFycikge1xuICAgICAgICBmb3IgKGxldCBpID0gYS5jaG9yZFN0YXJ0OyBpIDwgYS5jaG9yZEVuZDsgaSsrKSB7XG4gICAgICAgICAgcmVtb3ZlSWR4LmFkZChpKTtcbiAgICAgICAgICBkcm9wUHJldmlldy5hZGQoaSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgaWYgKHJlbW92ZUlkeC5zaXplKSB7XG4gICAgZm9yIChsZXQgaSA9IHNlZ3MubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGlmIChyZW1vdmVJZHguaGFzKGkpKSB7XG4gICAgICAgIHNlZ3Muc3BsaWNlKGksIDEpO1xuICAgICAgICBwcmV2aWV3U2Vncy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgbG9vcHMgPSBjaGFpbkxvb3BzKHNlZ3MpO1xuICBjb25zdCB3ID0gbWF4WCA+IG1pblggPyBtYXhYIC0gbWluWCA6IDA7XG4gIGNvbnN0IGggPSBtYXhZID4gbWluWSA/IG1heFkgLSBtaW5ZIDogMDtcblxuICAvLyBcdTA0MTJcdTA0M0RcdTA0MzVcdTA0NDhcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwIFx1MjAxNCBcdTA0M0ZcdTA0MzVcdTA0NDJcdTA0M0JcdTA0NEYgXHUwNDQxIFx1MDQzRFx1MDQzMFx1MDQzOFx1MDQzMVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQ0OFx1MDQzNVx1MDQzOSBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDlcdTA0MzBcdTA0MzRcdTA0NENcdTA0NEU7IFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0MzVcdTA0NDJcdTA0M0JcdTA0MzggXHUyMDE0IFx1MDQzMlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOC9cdTA0M0ZcdTA0MzBcdTA0MzdcdTA0NEJcbiAgbGV0IG91dGVyQXJlYSA9IDA7XG4gIGxldCBob2xlc0FyZWEgPSAwO1xuICBjb25zdCBjdXRvdXRzOiB7IGFyZWFNMjogbnVtYmVyOyB3TW06IG51bWJlcjsgaE1tOiBudW1iZXIgfVtdID0gW107XG4gIGNvbnN0IG91dGVySWR4ID0gbG9vcHMucmVkdWNlKChtaSwgbCwgaSkgPT4gKGwuYXJlYSA+IGxvb3BzW21pXS5hcmVhID8gaSA6IG1pKSwgMCk7XG4gIGxvb3BzLmZvckVhY2goKGwsIGkpID0+IHtcbiAgICBpZiAoaSA9PT0gb3V0ZXJJZHgpIHtcbiAgICAgIG91dGVyQXJlYSA9IGwuYXJlYTtcbiAgICB9IGVsc2Uge1xuICAgICAgaG9sZXNBcmVhICs9IGwuYXJlYTtcbiAgICAgIGN1dG91dHMucHVzaCh7IGFyZWFNMjogcm91bmQ5KGwuYXJlYSAvIDFlNiksIHdNbTogcm91bmQxKGwudyksIGhNbTogcm91bmQxKGwuaCkgfSk7XG4gICAgfVxuICB9KTtcbiAgY29uc3QgaG9sZUxpbWl0ID0gTWF0aC5taW4odywgaCkgLyAyIHx8IEluZmluaXR5O1xuICBjb25zdCBob2xlc0J5RCA9IG5ldyBNYXA8bnVtYmVyLCBudW1iZXI+KCk7XG4gIGZvciAoY29uc3QgYyBvZiBjaXJjbGVzKSB7XG4gICAgY3V0TSArPSAwOyAvLyBcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzAgXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM4IFx1MDQ0M1x1MDQzNlx1MDQzNSBcdTA0NDNcdTA0NDdcdTA0NDJcdTA0MzVcdTA0M0RcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzNSBcdTA0NDFcdTA0NDNcdTA0NDlcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzVcdTA0MzlcbiAgICBpZiAoYy5yICogMiA8IGhvbGVMaW1pdCkge1xuICAgICAgaG9sZXNBcmVhICs9IE1hdGguUEkgKiBjLnIgKiogMjtcbiAgICAgIGNvbnN0IGQgPSByb3VuZDEoYy5yICogMik7XG4gICAgICBob2xlc0J5RC5zZXQoZCwgKGhvbGVzQnlELmdldChkKSA/PyAwKSArIDEpO1xuICAgIH1cbiAgfVxuICBjb25zdCBob2xlcyA9IFsuLi5ob2xlc0J5RC5lbnRyaWVzKCldLm1hcCgoW2QsIG5dKSA9PiAoeyBkLCBuIH0pKTtcblxuICByZXR1cm4ge1xuICAgIGN1dExlbmd0aE06IHJvdW5kNChjdXRNKSxcbiAgICBob2xlcyxcbiAgICBhcmVhTTI6IHJvdW5kOShvdXRlckFyZWEgLyAxZTYpLFxuICAgIGhvbGVzQXJlYU0yOiByb3VuZDkoaG9sZXNBcmVhIC8gMWU2KSxcbiAgICBib3VuZHNNbTogeyB3OiByb3VuZDEodyksIGg6IHJvdW5kMShoKSB9LFxuICAgIGNvbnRvdXJzOiBsb29wcy5sZW5ndGggKyBjaXJjbGVzLmxlbmd0aCxcbiAgICBwcmV2aWV3OiB7XG4gICAgICBzZWdzOiBwcmV2aWV3U2VncyxcbiAgICAgIGNpcmNsZXM6IGNpcmNsZXMubWFwKChjKSA9PiBbYy5jeCwgYy5jeSwgYy5yXSksXG4gICAgfSxcbiAgICBjdXRvdXRzLFxuICB9O1xufVxuXG5jb25zdCByb3VuZDQgPSAoeDogbnVtYmVyKSA9PiBNYXRoLnJvdW5kKHggKiAxMDAwMCkgLyAxMDAwMDtcbmNvbnN0IHJvdW5kOSA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoeCAqIDFlOSkgLyAxZTk7XG5jb25zdCByb3VuZDEgPSAoeDogbnVtYmVyKSA9PiBNYXRoLnJvdW5kKHggKiAxMCkgLyAxMDtcbiIsICJpbXBvcnQgZnMgZnJvbSBcIm5vZGU6ZnNcIjtcclxuaW1wb3J0IHBhdGggZnJvbSBcIm5vZGU6cGF0aFwiO1xyXG5pbXBvcnQgdHlwZSB7IE1hdGVyaWFsLCBUYXJpZmZzIH0gZnJvbSBcIi4vdHlwZXNcIjtcclxuaW1wb3J0IHsgZGVmYXVsdFRhcmlmZnMsIGRlZmF1bHRNYXRlcmlhbHMsIGRlZmF1bHRTaGVldCwgREVGQVVMVF9NT0RFTCB9IGZyb20gXCIuL2RlZmF1bHRzXCI7XHJcbmltcG9ydCB7IGVuY3J5cHRTZWNyZXQsIGRlY3J5cHRTZWNyZXQgfSBmcm9tIFwiLi9jcnlwdG9cIjtcclxuXHJcbi8vIFx1MDQ0MFx1MDQzNVx1MDQ0RFx1MDQzQVx1MDQ0MVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQ0MiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDNEXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQzRVx1MDQzMlx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzOFx1MDQzQ1x1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCAoXHUwNDQyXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRCKVxyXG5leHBvcnQgeyBERUZBVUxUX01PREVMIH07XHJcblxyXG4vKiogXHUwNDFDXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDMwIFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0N1x1MDQzMCwgXHUwNDNBXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDQzXHUwNDRFIFx1MDQzMlx1MDQzOFx1MDQzNFx1MDQzOFx1MDQ0MiBcdTA0MzhcdTA0M0RcdTA0NDJcdTA0MzVcdTA0NDBcdTA0NDRcdTA0MzVcdTA0MzlcdTA0NDEgXHUwNDMyXHUwNDNDXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDNFIFx1MDQ0MFx1MDQzNVx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0MzAgKi9cclxuZXhwb3J0IGNvbnN0IEtFWV9NQVNLID0gXCJcdTIwMjJcdTIwMjJcdTIwMjJcdTIwMjJcdTIwMjJcdTIwMjJcdTIwMjJcdTIwMjJcIjtcclxuXHJcbi8qKiBcdTA0MjdcdTA0MzhcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDIgXHUwNDQyXHUwNDMwXHUwNDMxXHUwNDNCXHUwNDM4XHUwNDQ2XHUwNDQzIFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzRVx1MDQzMjogXHUwNDNEXHUwNDM1XHUwNDQ3XHUwNDM4XHUwNDQxXHUwNDNCXHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzOCBcdTA0MzIgXHUwNDQxXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzMlx1MDQ0Qlx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0Qlx1MDQzMlx1MDQzMFx1MDQ0RVx1MDQ0Mlx1MDQ0MVx1MDQ0RiwgXHUwNDNGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDM4XHUwNDM5IFx1MjAxNCBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0MzRcdTA0MzAgXHUwMEFCXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwMEJCICovXHJcbmZ1bmN0aW9uIG5vcm1hbGl6ZVRpZXJzPFQ+KGFycjogVFtdLCBrZXk6IGtleW9mIFQpOiBUW10ge1xyXG4gIGNvbnN0IGNsZWFuID0gYXJyLmZpbHRlcigociwgaSkgPT4ge1xyXG4gICAgaWYgKGkgPT09IGFyci5sZW5ndGggLSAxKSByZXR1cm4gdHJ1ZTtcclxuICAgIGNvbnN0IHYgPSByW2tleV0gYXMgdW5rbm93biBhcyBudW1iZXIgfCBudWxsIHwgdW5kZWZpbmVkO1xyXG4gICAgcmV0dXJuIHYgIT0gbnVsbCAmJiBOdW1iZXIuaXNGaW5pdGUodik7XHJcbiAgfSk7XHJcbiAgaWYgKCFjbGVhbi5sZW5ndGgpIHJldHVybiBjbGVhbjtcclxuICBjb25zdCBsYXN0ID0gY2xlYW5bY2xlYW4ubGVuZ3RoIC0gMV07XHJcbiAgY29uc3QgdiA9IGxhc3Rba2V5XSBhcyB1bmtub3duIGFzIG51bWJlciB8IG51bGwgfCB1bmRlZmluZWQ7XHJcbiAgaWYgKHYgIT09IEluZmluaXR5KSB7XHJcbiAgICAvLyBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcdTA0MzRcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMzIFx1MjAxNCBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0MzRcdTA0MzAgXHUwMEFCXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwMEJCXHJcbiAgICBjbGVhbltjbGVhbi5sZW5ndGggLSAxXSA9IHsgLi4ubGFzdCwgW2tleV06IEluZmluaXR5IH07XHJcbiAgfVxyXG4gIHJldHVybiBjbGVhbjtcclxufVxyXG5cclxuLyoqIFx1MDQyNVx1MDQ0MFx1MDQzMFx1MDQzRFx1MDQzOFx1MDQzQlx1MDQzOFx1MDQ0OVx1MDQzNSBcdTIwMTQgSlNPTi1cdTA0NDRcdTA0MzBcdTA0MzlcdTA0M0IgXHUwNDMyIHVzZXJEYXRhIChcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDNEXHUwNDMwXHUwNDQyXHUwNDM4XHUwNDMyXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzQ1x1MDQzRVx1MDQzNFx1MDQ0M1x1MDQzQlx1MDQzNVx1MDQzOSwgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQ5XHUwNDM1IFx1MDQ0MVx1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzQVx1MDQzMCAuZXhlKSAqL1xyXG5leHBvcnQgdHlwZSBEYiA9IHN0cmluZztcclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgU2V0dGluZ3Mge1xyXG4gIGFwaUtleTogc3RyaW5nO1xyXG4gIG1vZGVsOiBzdHJpbmc7XHJcbiAgdGFyaWZmczogVGFyaWZmcztcclxuICBtYXRlcmlhbHM6IE1hdGVyaWFsW107XHJcbiAgLyoqIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzNFx1MDQzMFx1MDQ0MFx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDIgXHUwNDNGXHUwNDNFIFx1MDQ0M1x1MDQzQ1x1MDQzRVx1MDQzQlx1MDQ0N1x1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RSAqL1xyXG4gIHNoZWV0OiB7IHc6IG51bWJlcjsgaDogbnVtYmVyOyBrZXJmOiBudW1iZXIgfTtcclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBDYWxjdWxhdGlvbiB7XHJcbiAgaWQ6IHN0cmluZztcclxuICB0aXRsZTogc3RyaW5nO1xyXG4gIHN0YXR1czogXCJkcmFmdFwiIHwgXCJyZWFkeVwiO1xyXG4gIGNyZWF0ZWRBdDogc3RyaW5nO1xyXG4gIHRvdGFsOiBudW1iZXI7XHJcbiAgcXR5OiBudW1iZXI7XHJcbiAgcGF5bG9hZDogc3RyaW5nO1xyXG59XHJcblxyXG5pbnRlcmZhY2UgU3RvcmUge1xyXG4gIHNldHRpbmdzPzogU2V0dGluZ3M7XHJcbiAgaGlzdG9yeTogQ2FsY3VsYXRpb25bXTtcclxufVxyXG5cclxuZnVuY3Rpb24gbG9hZChmaWxlOiBEYik6IFN0b3JlIHtcclxuICB0cnkge1xyXG4gICAgcmV0dXJuIHsgaGlzdG9yeTogW10sIC4uLihKU09OLnBhcnNlKGZzLnJlYWRGaWxlU3luYyhmaWxlLCBcInV0ZjhcIikpIGFzIE9taXQ8U3RvcmUsIFwiaGlzdG9yeVwiPiAmIFBhcnRpYWw8U3RvcmU+KSB9O1xyXG4gIH0gY2F0Y2gge1xyXG4gICAgcmV0dXJuIHsgaGlzdG9yeTogW10gfTtcclxuICB9XHJcbn1cclxuXHJcbmZ1bmN0aW9uIHBlcnNpc3QoZmlsZTogRGIsIHN0b3JlOiBTdG9yZSk6IHZvaWQge1xyXG4gIGZzLm1rZGlyU3luYyhwYXRoLmRpcm5hbWUoZmlsZSksIHsgcmVjdXJzaXZlOiB0cnVlIH0pO1xyXG4gIGZzLndyaXRlRmlsZVN5bmMoZmlsZSwgSlNPTi5zdHJpbmdpZnkoc3RvcmUsIG51bGwsIDEpLCBcInV0ZjhcIik7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVTY2hlbWEoZGI6IERiKTogdm9pZCB7XHJcbiAgcGVyc2lzdChkYiwgbG9hZChkYikpO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gZ2V0U2V0dGluZ3MoZGI6IERiLCBvcHRzPzogeyBtYXNrS2V5PzogYm9vbGVhbiB9KTogU2V0dGluZ3Mge1xyXG4gIGNvbnN0IGQgPSBkZWZhdWx0VGFyaWZmcygpO1xyXG4gIGNvbnN0IHMgPVxyXG4gICAgbG9hZChkYikuc2V0dGluZ3MgPz8ge1xyXG4gICAgICBhcGlLZXk6IFwiXCIsXHJcbiAgICAgIG1vZGVsOiBERUZBVUxUX01PREVMLFxyXG4gICAgICB0YXJpZmZzOiBkLFxyXG4gICAgICBtYXRlcmlhbHM6IGRlZmF1bHRNYXRlcmlhbHMoKSxcclxuICAgICAgc2hlZXQ6IGRlZmF1bHRTaGVldCgpLFxyXG4gICAgfTtcclxuICBjb25zdCBmdWxsOiBTZXR0aW5ncyA9IHtcclxuICAgIC4uLnMsXHJcbiAgICAvLyBcdTA0M0NcdTA0M0VcdTA0MzRcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDM3XHUwNDMwXHUwNDQ0XHUwNDM4XHUwNDNBXHUwNDQxXHUwNDM4XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDMwOiBcdTA0MzJcdTA0NEJcdTA0MzFcdTA0M0VcdTA0NDAgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDRFIFx1MDQzRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzRlx1MDQzNVx1MDQzRFxyXG4gICAgbW9kZWw6IERFRkFVTFRfTU9ERUwsXHJcbiAgICBzaGVldDogcy5zaGVldCA/PyBkZWZhdWx0U2hlZXQoKSxcclxuICAgIHRhcmlmZnM6IG1pZ3JhdGVUYXJpZmZzKHMudGFyaWZmcywgZCksXHJcbiAgfTtcclxuICAvLyBJbmZpbml0eSBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDM4XHUwNDQxXHUwNDM4IFx1MDQzMiBKU09OIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQ0MVx1MDQ0RiBudWxsIFx1MjAxNCBcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzhcdTA0MzJcdTA0MzBcdTA0MzVcdTA0M0MgXHUwMEFCXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwMEJCIFx1MDQ0MyBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0M0VcdTA0MzJcclxuICBmdWxsLm1hdGVyaWFscyA9IGZ1bGwubWF0ZXJpYWxzLm1hcCgobSkgPT5cclxuICAgIG0ucHJpY2VUaWVycz8ubGVuZ3RoXHJcbiAgICAgID8geyAuLi5tLCBwcmljZVRpZXJzOiBub3JtYWxpemVUaWVycyhtLnByaWNlVGllcnMsIFwibWF4TW1cIikgfVxyXG4gICAgICA6IG0sXHJcbiAgKTtcclxuICBmdWxsLmFwaUtleSA9IGRlY3J5cHRTZWNyZXQoZnVsbC5hcGlLZXkpO1xyXG4gIGlmIChvcHRzPy5tYXNrS2V5ICYmIGZ1bGwuYXBpS2V5KSBmdWxsLmFwaUtleSA9IEtFWV9NQVNLO1xyXG4gIHJldHVybiBmdWxsO1xyXG59XHJcblxyXG4vKiogXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDRCXHUwNDM1IFx1MDQzQVx1MDQzRVx1MDQ0RFx1MDQ0NFx1MDQ0NFx1MDQzOFx1MDQ0Nlx1MDQzOFx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQ0QiAoXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDMwIFx1MDBEN2ssIFx1MDQ0MVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzQVx1MDQzMCBcdTAwRDdrKSBcdTIxOTIgXHUwNDNGXHUwNDQwXHUwNDRGXHUwNDNDXHUwNDRCXHUwNDM1IFx1MDQ0Nlx1MDQzNVx1MDQzRFx1MDQ0QiBcdTIwQkQvXHUwNDNDOyBJbmZpbml0eSBcdTA0MzIgSlNPTiBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0IgbnVsbCBcdTIxOTIgXHUwNDMyXHUwNDNFXHUwNDM3XHUwNDMyXHUwNDQwXHUwNDMwXHUwNDQ5XHUwNDMwXHUwNDM1XHUwNDNDICovXHJcbmZ1bmN0aW9uIG1pZ3JhdGVUYXJpZmZzKHN0b3JlZDogUGFydGlhbDxUYXJpZmZzPiB8IHVuZGVmaW5lZCwgZDogVGFyaWZmcyk6IFRhcmlmZnMge1xyXG4gIGNvbnN0IG9sZCA9IChzdG9yZWQgPz8ge30pIGFzIFBhcnRpYWw8VGFyaWZmcz4gJiB7XHJcbiAgICBjdXRUaGlja25lc3NLPzogeyBtYXhNbTogbnVtYmVyOyBrOiBudW1iZXIgfVtdO1xyXG4gICAgd2VsZExlZ0s/OiB7IGxlZ01tOiBudW1iZXI7IGs6IG51bWJlciB9W107XHJcbiAgfTtcclxuICBsZXQgY3V0VGllcnMgPSBzdG9yZWQ/LmN1dFByaWNlVGllcnM/Lmxlbmd0aCA/IHN0b3JlZC5jdXRQcmljZVRpZXJzIDogW107XHJcbiAgbGV0IHdlbGRUaWVycyA9IHN0b3JlZD8ud2VsZFByaWNlVGllcnM/Lmxlbmd0aCA/IHN0b3JlZC53ZWxkUHJpY2VUaWVycyA6IFtdO1xyXG4gIGlmICghY3V0VGllcnMubGVuZ3RoICYmIG9sZC5jdXRUaGlja25lc3NLPy5sZW5ndGgpIHtcclxuICAgIGN1dFRpZXJzID0gb2xkLmN1dFRoaWNrbmVzc0subWFwKChyKSA9PiAoe1xyXG4gICAgICBtYXhNbTogci5tYXhNbSxcclxuICAgICAgcHJpY2VQZXJNZXRlcjogcm91bmRNKHIuayAqIChzdG9yZWQ/LmN1dFBlck1ldGVyID8/IGQuY3V0UGVyTWV0ZXIpKSxcclxuICAgIH0pKTtcclxuICB9XHJcbiAgaWYgKCF3ZWxkVGllcnMubGVuZ3RoICYmIG9sZC53ZWxkTGVnSz8ubGVuZ3RoKSB7XHJcbiAgICB3ZWxkVGllcnMgPSBvbGQud2VsZExlZ0subWFwKChyKSA9PiAoe1xyXG4gICAgICBsZWdNbTogci5sZWdNbSxcclxuICAgICAgcHJpY2VQZXJNZXRlcjogcm91bmRNKHIuayAqIChzdG9yZWQ/LndlbGRQZXJNZXRlciA/PyBkLndlbGRQZXJNZXRlcikpLFxyXG4gICAgfSkpO1xyXG4gIH1cclxuICByZXR1cm4ge1xyXG4gICAgLi4uZCxcclxuICAgIC4uLnN0b3JlZCxcclxuICAgIHBpZXJjZUVhY2g6IHN0b3JlZD8ucGllcmNlRWFjaCA/PyBkLnBpZXJjZUVhY2gsXHJcbiAgICBnYXBCeVRoaWNrbmVzczogbm9ybWFsaXplVGllcnMoXHJcbiAgICAgIHN0b3JlZD8uZ2FwQnlUaGlja25lc3M/Lmxlbmd0aCA/IHN0b3JlZC5nYXBCeVRoaWNrbmVzcyA6IGQuZ2FwQnlUaGlja25lc3MsXHJcbiAgICAgIFwibWF4TW1cIixcclxuICAgICksXHJcbiAgICBjdXRQcmljZVRpZXJzOiBub3JtYWxpemVUaWVycyhjdXRUaWVycywgXCJtYXhNbVwiKSxcclxuICAgIHdlbGRQcmljZVRpZXJzOiBub3JtYWxpemVUaWVycyh3ZWxkVGllcnMsIFwibGVnTW1cIiksXHJcbiAgICBjdXRUaGlja25lc3NLOiB1bmRlZmluZWQsXHJcbiAgICB3ZWxkTGVnSzogdW5kZWZpbmVkLFxyXG4gIH0gYXMgdW5rbm93biBhcyBUYXJpZmZzO1xyXG59XHJcblxyXG5jb25zdCByb3VuZE0gPSAoeDogbnVtYmVyKSA9PiBNYXRoLnJvdW5kKHggKiAxMDApIC8gMTAwO1xyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVTZXR0aW5ncyhkYjogRGIsIHM6IFNldHRpbmdzKTogdm9pZCB7XHJcbiAgY29uc3Qgc3RvcmVkOiBTZXR0aW5ncyA9XHJcbiAgICBzLmFwaUtleSA9PT0gS0VZX01BU0tcclxuICAgICAgPyB7IC4uLnMsIGFwaUtleTogZ2V0U2V0dGluZ3MoZGIpLmFwaUtleSB9IC8vIFx1MDQzQ1x1MDQzMFx1MDQ0MVx1MDQzQVx1MDQzMCBcdTIwMTQgXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3IFx1MDQzRFx1MDQzNSBcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzNcdTA0MzBcdTA0MzVcdTA0M0NcclxuICAgICAgOiBzO1xyXG4gIGNvbnN0IG91dDogU2V0dGluZ3MgPSB7XHJcbiAgICAuLi5zdG9yZWQsXHJcbiAgICBtb2RlbDogREVGQVVMVF9NT0RFTCxcclxuICAgIGFwaUtleTogc3RvcmVkLmFwaUtleSA/IGVuY3J5cHRTZWNyZXQoc3RvcmVkLmFwaUtleSkgOiBcIlwiLFxyXG4gIH07XHJcbiAgY29uc3Qgc3RvcmUgPSBsb2FkKGRiKTtcclxuICBzdG9yZS5zZXR0aW5ncyA9IG91dDtcclxuICBwZXJzaXN0KGRiLCBzdG9yZSk7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBsaXN0SGlzdG9yeShkYjogRGIpOiBDYWxjdWxhdGlvbltdIHtcclxuICByZXR1cm4gbG9hZChkYikuaGlzdG9yeTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVDYWxjdWxhdGlvbihkYjogRGIsIGM6IENhbGN1bGF0aW9uKTogdm9pZCB7XHJcbiAgY29uc3Qgc3RvcmUgPSBsb2FkKGRiKTtcclxuICBzdG9yZS5oaXN0b3J5LnB1c2goYyk7XHJcbiAgcGVyc2lzdChkYiwgc3RvcmUpO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gdXBkYXRlQ2FsY3VsYXRpb24oZGI6IERiLCBjOiBDYWxjdWxhdGlvbik6IHZvaWQge1xyXG4gIGNvbnN0IHN0b3JlID0gbG9hZChkYik7XHJcbiAgc3RvcmUuaGlzdG9yeSA9IHN0b3JlLmhpc3RvcnkubWFwKCh4KSA9PiAoeC5pZCA9PT0gYy5pZCA/IGMgOiB4KSk7XHJcbiAgcGVyc2lzdChkYiwgc3RvcmUpO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gZGVsZXRlQ2FsY3VsYXRpb24oZGI6IERiLCBpZDogc3RyaW5nKTogdm9pZCB7XHJcbiAgY29uc3Qgc3RvcmUgPSBsb2FkKGRiKTtcclxuICBzdG9yZS5oaXN0b3J5ID0gc3RvcmUuaGlzdG9yeS5maWx0ZXIoKHgpID0+IHguaWQgIT09IGlkKTtcclxuICBwZXJzaXN0KGRiLCBzdG9yZSk7XHJcbn1cclxuIiwgImltcG9ydCB0eXBlIHsgTWF0ZXJpYWwsIFRhcmlmZnMgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG4vKiogXHUwNDFDXHUwNDNFXHUwNDM0XHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQxOFx1MDQxOCBcdTA0M0ZcdTA0M0UgXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFIChcdTA0MzFcdTA0NEJcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzBcdTA0NEYsIFx1MDQ0Mlx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQzRSBcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDM1XHUwNDM2XHUwNDM4KSAqL1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfTU9ERUwgPSBcImdwdC02LWx1bmFcIjtcblxuLyoqIFx1MDQxNFx1MDQzNVx1MDQ0NFx1MDQzRVx1MDQzQlx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDJcdTA0MzBcdTA0NDBcdTA0MzhcdTA0NDRcdTA0NEIgXHUyMDE0IFx1MDQ0MFx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0M0VcdTA0NDBcdTA0MzhcdTA0MzVcdTA0M0RcdTA0NDJcdTA0MzhcdTA0NDBcdTA0NEIgKFx1MDQzNFx1MDQzNVx1MDQzQVx1MDQzMFx1MDQzMVx1MDQ0MFx1MDQ0QyAyMDI2KSwgXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDMwXHUwNDNBXHUwNDQyXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDRFXHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQzMiBcdTA0M0RcdTA0MzBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzlcdTA0M0FcdTA0MzBcdTA0NDUgKi9cbmV4cG9ydCBmdW5jdGlvbiBkZWZhdWx0VGFyaWZmcygpOiBUYXJpZmZzIHtcbiAgcmV0dXJuIHtcbiAgICB3YXN0ZVJhdGU6IDAuMTUsXG4gICAgYmVuZEVhY2g6IDQwLFxuICAgIHppbmNQZXJUb246IDM2MDAwLFxuICAgIG1hcmt1cFBjdDogMCxcbiAgICBwaWVyY2VFYWNoOiAxMCxcbiAgICBnYXBCeVRoaWNrbmVzczogW1xuICAgICAgeyBtYXhNbTogMiwgZ2FwTW06IDMgfSxcbiAgICAgIHsgbWF4TW06IDYsIGdhcE1tOiA1IH0sXG4gICAgICB7IG1heE1tOiAxMiwgZ2FwTW06IDYgfSxcbiAgICAgIHsgbWF4TW06IEluZmluaXR5LCBnYXBNbTogOCB9LFxuICAgIF0sXG4gICAgY3V0UGVyTWV0ZXI6IDM1LFxuICAgIGN1dFByaWNlVGllcnM6IFtcbiAgICAgIHsgbWF4TW06IDIsIHByaWNlUGVyTWV0ZXI6IDI4IH0sXG4gICAgICB7IG1heE1tOiA2LCBwcmljZVBlck1ldGVyOiAzNSB9LFxuICAgICAgeyBtYXhNbTogMTIsIHByaWNlUGVyTWV0ZXI6IDQ5IH0sXG4gICAgICB7IG1heE1tOiBJbmZpbml0eSwgcHJpY2VQZXJNZXRlcjogNzAgfSxcbiAgICBdLFxuICAgIHdlbGRQZXJNZXRlcjogODAwLFxuICAgIHdlbGRQcmljZVRpZXJzOiBbXG4gICAgICB7IGxlZ01tOiAzLCBwcmljZVBlck1ldGVyOiA2NDAgfSxcbiAgICAgIHsgbGVnTW06IDQsIHByaWNlUGVyTWV0ZXI6IDgwMCB9LFxuICAgICAgeyBsZWdNbTogNSwgcHJpY2VQZXJNZXRlcjogMTA0MCB9LFxuICAgICAgeyBsZWdNbTogSW5maW5pdHksIHByaWNlUGVyTWV0ZXI6IDEzNjAgfSxcbiAgICBdLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGVmYXVsdE1hdGVyaWFscygpOiBNYXRlcmlhbFtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogXCJzdDNcIixcbiAgICAgIG5hbWU6IFwiXHUwNDIxXHUwNDQyMyAoXHUwNDQ3XHUwNDUxXHUwNDQwXHUwNDNEXHUwNDMwXHUwNDRGKVwiLFxuICAgICAgZGVuc2l0eTogNzg1MCxcbiAgICAgIHByaWNlUGVyVG9uOiA3NTAwMCxcbiAgICAgIHByaWNlVGllcnM6IFtcbiAgICAgICAgeyBtYXhNbTogMiwgcHJpY2VQZXJUb246IDgwMDAwIH0sXG4gICAgICAgIHsgbWF4TW06IDQsIHByaWNlUGVyVG9uOiA3NTAwMCB9LFxuICAgICAgICB7IG1heE1tOiA4LCBwcmljZVBlclRvbjogNzIwMDAgfSxcbiAgICAgICAgeyBtYXhNbTogSW5maW5pdHksIHByaWNlUGVyVG9uOiA3MDAwMCB9LFxuICAgICAgXSxcbiAgICAgIG5vWmluYzogZmFsc2UsXG4gICAgfSxcbiAgICB7IGlkOiBcIjA5ZzJzXCIsIG5hbWU6IFwiMDlcdTA0MTMyXHUwNDIxIChcdTA0M0RcdTA0MzhcdTA0MzdcdTA0M0FcdTA0M0VcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzhcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0M0RcdTA0MzBcdTA0NEYpXCIsIGRlbnNpdHk6IDc4NTAsIHByaWNlUGVyVG9uOiA4MjAwMCwgbm9aaW5jOiBmYWxzZSB9LFxuICAgIHsgaWQ6IFwiaW5veFwiLCBuYW1lOiBcIlx1MDQxRFx1MDQzNVx1MDQ0MFx1MDQzNlx1MDQzMFx1MDQzMlx1MDQzNVx1MDQzOVx1MDQzQVx1MDQzMCBBSVNJIDMwNFwiLCBkZW5zaXR5OiA3OTAwLCBwcmljZVBlclRvbjogMjYwMDAwLCBub1ppbmM6IHRydWUgfSxcbiAgICB7IGlkOiBcImFsdVwiLCBuYW1lOiBcIlx1MDQxMFx1MDQzQlx1MDQ0RVx1MDQzQ1x1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0MTBcdTA0MUNcdTA0MzNcIiwgZGVuc2l0eTogMjcwMCwgcHJpY2VQZXJUb246IDMyMDAwMCwgbm9aaW5jOiB0cnVlIH0sXG4gIF07XG59XG5cbi8qKiBcdTA0MjFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyIFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUsIFx1MDQzQ1x1MDQzQyAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlZmF1bHRTaGVldCgpIHtcbiAgcmV0dXJuIHsgdzogMTI1MCwgaDogMjUwMCwga2VyZjogMyB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUNpcGhlcml2LCBjcmVhdGVEZWNpcGhlcml2LCByYW5kb21CeXRlcywgY3JlYXRlSGFzaCB9IGZyb20gXCJub2RlOmNyeXB0b1wiO1xuXG5jb25zdCBTRUNSRVQgPSBcInJhc2NoZXQtYXBwOjpvYy1zazo6djFcIjtcblxuZnVuY3Rpb24ga2V5Qnl0ZXMoKTogQnVmZmVyIHtcbiAgcmV0dXJuIGNyZWF0ZUhhc2goXCJzaGEyNTZcIikudXBkYXRlKFNFQ1JFVCkuZGlnZXN0KCk7XG59XG5cbi8qKiBcdTA0MjhcdTA0MzhcdTA0NDRcdTA0NDBcdTA0NDNcdTA0MzVcdTA0NDIgXHUwNDQxXHUwNDM1XHUwNDNBXHUwNDQwXHUwNDM1XHUwNDQyIFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0NDVcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYgXHUwNDNEXHUwNDMwIFx1MDQzNFx1MDQzOFx1MDQ0MVx1MDQzQVx1MDQzNTogXHUwMEFCZW5jOlx1MDBCQiArIGJhc2U2NChpdiArIGNpcGhlcnRleHQpICovXG5leHBvcnQgZnVuY3Rpb24gZW5jcnlwdFNlY3JldChwbGFpbjogc3RyaW5nKTogc3RyaW5nIHtcbiAgY29uc3QgaXYgPSByYW5kb21CeXRlcygxMik7XG4gIGNvbnN0IGNpcGhlciA9IGNyZWF0ZUNpcGhlcml2KFwiYWVzLTI1Ni1nY21cIiwga2V5Qnl0ZXMoKSwgaXYpO1xuICBjb25zdCBlbmMgPSBCdWZmZXIuY29uY2F0KFtjaXBoZXIudXBkYXRlKHBsYWluLCBcInV0ZjhcIiksIGNpcGhlci5maW5hbCgpXSk7XG4gIGNvbnN0IHRhZyA9IGNpcGhlci5nZXRBdXRoVGFnKCk7XG4gIHJldHVybiBgZW5jOiR7QnVmZmVyLmNvbmNhdChbaXYsIHRhZywgZW5jXSkudG9TdHJpbmcoXCJiYXNlNjRcIil9YDtcbn1cblxuLyoqIFx1MDQyMFx1MDQzMFx1MDQ0MVx1MDQ0OFx1MDQzOFx1MDQ0NFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzMlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTAwQUJlbmM6XHUyMDI2XHUwMEJCOyBcdTA0M0VcdTA0MzFcdTA0NEJcdTA0NDdcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDQxXHUwNDQyIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQzQVx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0FcdTA0MzBcdTA0M0EgXHUwNDM1XHUwNDQxXHUwNDQyXHUwNDRDICovXG5leHBvcnQgZnVuY3Rpb24gZGVjcnlwdFNlY3JldChzdG9yZWQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIGlmICghc3RvcmVkLnN0YXJ0c1dpdGgoXCJlbmM6XCIpKSByZXR1cm4gc3RvcmVkO1xuICBjb25zdCBidWYgPSBCdWZmZXIuZnJvbShzdG9yZWQuc2xpY2UoNCksIFwiYmFzZTY0XCIpO1xuICBjb25zdCBpdiA9IGJ1Zi5zdWJhcnJheSgwLCAxMik7XG4gIGNvbnN0IHRhZyA9IGJ1Zi5zdWJhcnJheSgxMiwgMjgpO1xuICBjb25zdCBlbmMgPSBidWYuc3ViYXJyYXkoMjgpO1xuICBjb25zdCBkZWNpcGhlciA9IGNyZWF0ZURlY2lwaGVyaXYoXCJhZXMtMjU2LWdjbVwiLCBrZXlCeXRlcygpLCBpdik7XG4gIGRlY2lwaGVyLnNldEF1dGhUYWcodGFnKTtcbiAgcmV0dXJuIEJ1ZmZlci5jb25jYXQoW2RlY2lwaGVyLnVwZGF0ZShlbmMpLCBkZWNpcGhlci5maW5hbCgpXSkudG9TdHJpbmcoXCJ1dGY4XCIpO1xufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUEsK0NBQUFBLFVBQUFDLFNBQUE7QUFBQSxNQUFDLFNBQVMsR0FBRSxHQUFFO0FBQUMsa0JBQVUsT0FBT0QsWUFBUyxZQUFVLE9BQU9DLFVBQU9BLFFBQU8sVUFBUSxFQUFFLElBQUUsY0FBWSxPQUFPLFVBQVEsT0FBTyxNQUFJLE9BQU8sQ0FBQyxHQUFFLENBQUMsSUFBRSxZQUFVLE9BQU9ELFdBQVFBLFNBQVEsWUFBVSxFQUFFLElBQUUsRUFBRSxZQUFVLEVBQUU7QUFBQSxJQUFDLEdBQUUsZUFBYSxPQUFPLE9BQUssT0FBS0EsV0FBTSxXQUFVO0FBQUMsY0FBTyxNQUFJO0FBQUMsWUFBSSxJQUFFLEVBQUMsSUFBRyxTQUFTRSxJQUFFQyxJQUFFQyxJQUFFO0FBQUMsY0FBSUMsSUFBRTtBQUFFLFlBQUMsU0FBUyxHQUFFLEdBQUU7QUFBQztBQUFhLHdCQUFVLElBQUUsY0FBWSxRQUFPQSxLQUFFLFdBQVU7QUFBQyxrQkFBSUgsS0FBRSxXQUFVO0FBQUEsY0FBQyxHQUFFQyxLQUFFLGFBQVlDLEtBQUUsT0FBTyxXQUFTRCxNQUFHLE9BQU8sT0FBTyxjQUFZQSxNQUFHLGtCQUFrQixLQUFLLE9BQU8sVUFBVSxTQUFTLEdBQUVFLEtBQUUsQ0FBQyxTQUFRLFNBQVEsUUFBTyxRQUFPLE9BQU87QUFBRSx1QkFBU0MsR0FBRUosSUFBRUMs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O0FBQUEsWUFBQyxHQUFFQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJQyxLQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSSxTQUFTQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJQyxLQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSSxTQUFTQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJQyxLQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSSxTQUFTQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJQyxLQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSSxTQUFTQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFdBQVdDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE9BQUssUUFBTUEsTUFBR0EsTUFBRyxPQUFLQSxNQUFHLE9BQUtDLEtBQUVELE1BQUcsUUFBTUEsTUFBRyxPQUFLLFdBQVdDLEVBQUMsSUFBRUQsTUFBRyxRQUFNQSxNQUFHLE9BQUssU0FBU0MsRUFBQyxLQUFHLFFBQVEsSUFBSSx3REFBdUQsRUFBQyxNQUFLRCxJQUFFLE9BQU1DLEdBQUMsQ0FBQyxHQUFFQTtBQUFBLFVBQUU7QUFBQyxnQkFBTSxJQUFFLENBQUMsR0FBRSxVQUFTLFVBQVMsT0FBTSxPQUFNLEtBQUksVUFBUyxVQUFTLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsU0FBUSxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE1BQUssU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE1BQUssU0FBUSxNQUFLLFNBQVEsTUFBSyxTQUFRLEtBQUksU0FBUSxLQUFJLFNBQVEsS0FBSSxTQUFRLEtBQUksU0FBUSxJQUFHLFNBQVEsU0FBUSxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsU0FBUSxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FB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LE1BQU0sVUFBVSxLQUFLLENBQUM7QUFDekYsc0JBQUFDLFFBQUcsY0FBYyxVQUFVLE9BQU8sS0FBSyxHQUFHLENBQUM7QUFDM0MsYUFBTyxFQUFFLE1BQU0sU0FBUztBQUFBLElBQzFCLFVBQUU7QUFDQSxhQUFPLFFBQVE7QUFBQSxJQUNqQjtBQUFBLEVBQ0YsQ0FBQztBQUNIO0FBRUEsU0FBUyxlQUFlO0FBQ3RCLFFBQU0sSUFBSSwrQkFBYztBQUFBLElBQ3RCLE9BQU87QUFBQSxJQUNQLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLFdBQVc7QUFBQSxJQUNYLGlCQUFpQjtBQUFBLElBQ2pCLGlCQUFpQjtBQUFBLElBQ2pCLGdCQUFnQjtBQUFBLE1BQ2QsU0FBUyxrQkFBQUQsUUFBSyxLQUFLLFdBQVcsYUFBYTtBQUFBLE1BQzNDLGtCQUFrQjtBQUFBLE1BQ2xCLGlCQUFpQjtBQUFBLElBQ25CO0FBQUEsRUFDRixDQUFDO0FBRUQsTUFBSSxPQUFPO0FBQ1QsUUFBSSxRQUFRLHVCQUF1QjtBQUNuQyxRQUFJLFlBQVksYUFBYSxFQUFFLE1BQU0sU0FBUyxDQUFDO0FBQUEsRUFDakQsT0FBTztBQUNMLFFBQUksU0FBUyxrQkFBQUEsUUFBSyxLQUFLLFdBQVcsTUFBTSxRQUFRLFlBQVksQ0FBQztBQUFBLEVBQy9EO0FBQ0Y7QUFFQSxxQkFBSSxVQUFVLEVBQUUsS0FBSyxNQUFNO0FBQ3pCLGNBQVk7QUFDWixjQUFZO0FBQ1osZUFBYTtBQUNiLHVCQUFJLEdBQUcsWUFBWSxNQUFNO0FBQ3ZCLFFBQUksK0JBQWMsY0FBYyxFQUFFLFdBQVcsRUFBRyxjQUFhO0FBQUEsRUFDL0QsQ0FBQztBQUNILENBQUM7QUFFRCxxQkFBSSxHQUFHLHFCQUFxQixNQUFNO0FBQ2hDLE1BQUksUUFBUSxhQUFhLFNBQVUsc0JBQUksS0FBSztBQUM5QyxDQUFDOyIsCiAgIm5hbWVzIjogWyJleHBvcnRzIiwgIm1vZHVsZSIsICJlIiwgImEiLCAidCIsICJyIiwgIm4iLCAicyIsICJvIiwgImwiLCAidSIsICJkIiwgImMiLCAiaSIsICJoIiwgIngiLCAiayIsICJ2IiwgImYiLCAicCIsICJiIiwgImltcG9ydF9lbGVjdHJvbiIsICJpbXBvcnRfbm9kZV9wYXRoIiwgImltcG9ydF9ub2RlX2ZzIiwgIkR4ZlBhcnNlciIsICJ2IiwgImZzIiwgInBhdGgiLCAiZGIiLCAicGF0aCIsICJmcyJdCn0K
