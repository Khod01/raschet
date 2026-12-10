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
var import_electron = require("electron");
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
function fixLast(arr, key) {
  return arr.map((r, i) => {
    const v = r[key];
    const bad = i === arr.length - 1 && (v == null || !Number.isFinite(v) || v <= 0);
    return bad ? { ...r, [key]: Infinity } : r;
  });
}
var DEFAULT_MODEL = "gpt-6-luna";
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
    (m) => m.priceTiers?.length ? { ...m, priceTiers: fixLast(m.priceTiers, "maxMm") } : m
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
    gapByThickness: fixLast(
      stored?.gapByThickness?.length ? stored.gapByThickness : d.gapByThickness,
      "maxMm"
    ),
    cutPriceTiers: fixLast(cutTiers, "maxMm"),
    weldPriceTiers: fixLast(weldTiers, "legMm"),
    cutThicknessK: void 0,
    weldLegK: void 0
  };
}
var roundM = (x) => Math.round(x * 100) / 100;
function saveSettings(db2, s) {
  const stored = s.apiKey === KEY_MASK ? { ...s, apiKey: getSettings(db2).apiKey } : s;
  const out = {
    ...stored,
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
  db = import_node_path2.default.join(import_electron.app.getPath("userData"), "raschet.json");
  createSchema(db);
  return db;
}
function registerIpc() {
  import_electron.ipcMain.handle("settings:get", () => getSettings(openDb(), { maskKey: true }));
  import_electron.ipcMain.handle("settings:set", (_e, s) => {
    saveSettings(openDb(), s);
    return true;
  });
  import_electron.ipcMain.handle("history:list", () => listHistory(openDb()));
  import_electron.ipcMain.handle("history:save", (_e, c) => {
    saveCalculation(openDb(), c);
    return true;
  });
  import_electron.ipcMain.handle("history:update", (_e, c) => {
    updateCalculation(openDb(), c);
    return true;
  });
  import_electron.ipcMain.handle("history:delete", (_e, id) => {
    deleteCalculation(openDb(), id);
    return true;
  });
  import_electron.ipcMain.handle("ai:models", async () => {
    const key = getSettings(openDb()).apiKey;
    try {
      return { models: await listModels(key), error: null };
    } catch (err) {
      return { models: [], error: err.message };
    }
  });
  import_electron.ipcMain.handle("ai:analyze", async (_e, payload) => {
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
  import_electron.ipcMain.handle("dxf:metrics", (_e, text) => {
    try {
      return analyzeDxf(text);
    } catch (err) {
      throw new Error(err.message);
    }
  });
  import_electron.ipcMain.handle("export:pdf", async (_e, payload) => {
    if (!win) throw new Error("\u041E\u043A\u043D\u043E \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u043E");
    const safe = payload.suggestedName.replace(/[\\/:*?"<>|]/g, " ").trim() || "\u0420\u0430\u0441\u0447\u0451\u0442.pdf";
    const { canceled, filePath } = await import_electron.dialog.showSaveDialog(win, {
      defaultPath: import_node_path2.default.join(import_electron.app.getPath("documents"), `${safe}.pdf`),
      filters: [{ name: "PDF", extensions: ["pdf"] }]
    });
    if (canceled || !filePath) return { path: null };
    const pdfWin = new import_electron.BrowserWindow({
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
  win = new import_electron.BrowserWindow({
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
import_electron.app.whenReady().then(() => {
  registerIpc();
  createWindow();
  import_electron.app.on("activate", () => {
    if (import_electron.BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
import_electron.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") import_electron.app.quit();
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  registerIpc
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL2R4Zi1wYXJzZXIvZGlzdC9keGYtcGFyc2VyLmpzIiwgIi4uL2VsZWN0cm9uL21haW4udHMiLCAiLi4vZWxlY3Ryb24vemVuLnRzIiwgIi4uL3NyYy9jb3JlL2R4Zi50cyIsICIuLi9zcmMvY29yZS9zdG9yZS50cyIsICIuLi9zcmMvY29yZS9kZWZhdWx0cy50cyIsICIuLi9zcmMvY29yZS9jcnlwdG8udHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIiFmdW5jdGlvbihlLGEpe1wib2JqZWN0XCI9PXR5cGVvZiBleHBvcnRzJiZcIm9iamVjdFwiPT10eXBlb2YgbW9kdWxlP21vZHVsZS5leHBvcnRzPWEoKTpcImZ1bmN0aW9uXCI9PXR5cGVvZiBkZWZpbmUmJmRlZmluZS5hbWQ/ZGVmaW5lKFtdLGEpOlwib2JqZWN0XCI9PXR5cGVvZiBleHBvcnRzP2V4cG9ydHMuRHhmUGFyc2VyPWEoKTplLkR4ZlBhcnNlcj1hKCl9KFwidW5kZWZpbmVkXCIhPXR5cGVvZiBzZWxmP3NlbGY6dGhpcywoZnVuY3Rpb24oKXtyZXR1cm4oKCk9Pnt2YXIgZT17NDM6ZnVuY3Rpb24oZSxhLHQpe3ZhciByLG47IWZ1bmN0aW9uKHMsbyl7XCJ1c2Ugc3RyaWN0XCI7dm9pZCAwPT09KG49XCJmdW5jdGlvblwiPT10eXBlb2Yocj1mdW5jdGlvbigpe3ZhciBlPWZ1bmN0aW9uKCl7fSxhPVwidW5kZWZpbmVkXCIsdD10eXBlb2Ygd2luZG93IT09YSYmdHlwZW9mIHdpbmRvdy5uYXZpZ2F0b3IhPT1hJiYvVHJpZGVudFxcL3xNU0lFIC8udGVzdCh3aW5kb3cubmF2aWdhdG9yLnVzZXJBZ2VudCkscj1bXCJ0cmFjZVwiLFwiZGVidWdcIixcImluZm9cIixcIndhcm5cIixcImVycm9yXCJdO2Z1bmN0aW9uIG4oZSxhKXt2YXIgdD1lW2FdO2lmKFwiZnVuY3Rpb25cIj09dHlwZW9mIHQuYmluZClyZXR1cm4gdC5iaW5kKGUpO3RyeXtyZXR1cm4gRnVuY3Rpb24ucHJvdG90eXBlLmJpbmQuY2FsbCh0LGUpfWNhdGNoKGEpe3JldHVybiBmdW5jdGlvbigpe3JldHVybiBGdW5jdGlvbi5wcm90b3R5cGUuYXBwbHkuYXBwbHkodCxbZSxhcmd1bWVudHNdKX19fWZ1bmN0aW9uIHMoKXtjb25zb2xlLmxvZyYmKGNvbnNvbGUubG9nLmFwcGx5P2NvbnNvbGUubG9nLmFwcGx5KGNvbnNvbGUsYXJndW1lbnRzKTpGdW5jdGlvbi5wcm90b3R5cGUuYXBwbHkuYXBwbHkoY29uc29sZS5sb2csW2NvbnNvbGUsYXJndW1lbnRzXSkpLGNvbnNvbGUudHJhY2UmJmNvbnNvbGUudHJhY2UoKX1mdW5jdGlvbiBvKHIpe3JldHVyblwiZGVidWdcIj09PXImJihyPVwibG9nXCIpLHR5cGVvZiBjb25zb2xlIT09YSYmKFwidHJhY2VcIj09PXImJnQ/czp2b2lkIDAhPT1jb25zb2xlW3JdP24oY29uc29sZSxyKTp2b2lkIDAhPT1jb25zb2xlLmxvZz9uKGNvbnNvbGUsXCJsb2dcIik6ZSl9ZnVuY3Rpb24gYyhhLHQpe2Zvcih2YXIgbj0wO248ci5sZW5ndGg7bisrKXt2YXIgcz1yW25dO3RoaXNbc109bjxhP2U6dGhpcy5tZXRob2RGYWN0b3J5KHMsYSx0KX10aGlzLmxvZz10aGlzLmRlYnVnfWZ1bmN0aW9uIGwoZSx0LHIpe3JldHVybiBmdW5jdGlvbigpe3R5cGVvZiBjb25zb2xlIT09YSYmKGMuY2FsbCh0aGlzLHQsciksdGhpc1tlXS5hcHBseSh0aGlzLGFyZ3VtZW50cykpfX1mdW5jdGlvbiBpKGUsYSx0KXtyZXR1cm4gbyhlKXx8bC5hcHBseSh0aGlzLGFyZ3VtZW50cyl9ZnVuY3Rpb24gdShlLHQsbil7dmFyIHMsbz10aGlzLGw9XCJsb2dsZXZlbFwiO2Z1bmN0aW9uIHUoKXt2YXIgZTtpZih0eXBlb2Ygd2luZG93IT09YSYmbCl7dHJ5e2U9d2luZG93LmxvY2FsU3RvcmFnZVtsXX1jYXRjaChlKXt9aWYodHlwZW9mIGU9PT1hKXRyeXt2YXIgdD13aW5kb3cuZG9jdW1lbnQuY29va2llLHI9dC5pbmRleE9mKGVuY29kZVVSSUNvbXBvbmVudChsKStcIj1cIik7LTEhPT1yJiYoZT0vXihbXjtdKykvLmV4ZWModC5zbGljZShyKSlbMV0pfWNhdGNoKGUpe31yZXR1cm4gdm9pZCAwPT09by5sZXZlbHNbZV0mJihlPXZvaWQgMCksZX19XCJzdHJpbmdcIj09dHlwZW9mIGU/bCs9XCI6XCIrZTpcInN5bWJvbFwiPT10eXBlb2YgZSYmKGw9dm9pZCAwKSxvLm5hbWU9ZSxvLmxldmVscz17VFJBQ0U6MCxERUJVRzoxLElORk86MixXQVJOOjMsRVJST1I6NCxTSUxFTlQ6NX0sby5tZXRob2RGYWN0b3J5PW58fGksby5nZXRMZXZlbD1mdW5jdGlvbigpe3JldHVybiBzfSxvLnNldExldmVsPWZ1bmN0aW9uKHQsbil7aWYoXCJzdHJpbmdcIj09dHlwZW9mIHQmJnZvaWQgMCE9PW8ubGV2ZWxzW3QudG9VcHBlckNhc2UoKV0mJih0PW8ubGV2ZWxzW3QudG9VcHBlckNhc2UoKV0pLCEoXCJudW1iZXJcIj09dHlwZW9mIHQmJnQ+PTAmJnQ8PW8ubGV2ZWxzLlNJTEVOVCkpdGhyb3dcImxvZy5zZXRMZXZlbCgpIGNhbGxlZCB3aXRoIGludmFsaWQgbGV2ZWw6IFwiK3Q7aWYocz10LCExIT09biYmZnVuY3Rpb24oZSl7dmFyIHQ9KHJbZV18fFwic2lsZW50XCIpLnRvVXBwZXJDYXNlKCk7aWYodHlwZW9mIHdpbmRvdyE9PWEmJmwpe3RyeXtyZXR1cm4gdm9pZCh3aW5kb3cubG9jYWxTdG9yYWdlW2xdPXQpfWNhdGNoKGUpe310cnl7d2luZG93LmRvY3VtZW50LmNvb2tpZT1lbmNvZGVVUklDb21wb25lbnQobCkrXCI9XCIrdCtcIjtcIn1jYXRjaChlKXt9fX0odCksYy5jYWxsKG8sdCxlKSx0eXBlb2YgY29uc29sZT09PWEmJnQ8by5sZXZlbHMuU0lMRU5UKXJldHVyblwiTm8gY29uc29sZSBhdmFpbGFibGUgZm9yIGxvZ2dpbmdcIn0sby5zZXREZWZhdWx0TGV2ZWw9ZnVuY3Rpb24oZSl7dSgpfHxvLnNldExldmVsKGUsITEpfSxvLmVuYWJsZUFsbD1mdW5jdGlvbihlKXtvLnNldExldmVsKG8ubGV2ZWxzLlRSQUNFLGUpfSxvLmRpc2FibGVBbGw9ZnVuY3Rpb24oZSl7by5zZXRMZXZlbChvLmxldmVscy5TSUxFTlQsZSl9O3ZhciBkPXUoKTtudWxsPT1kJiYoZD1udWxsPT10P1wiV0FSTlwiOnQpLG8uc2V0TGV2ZWwoZCwhMSl9dmFyIGQ9bmV3IHUsdj17fTtkLmdldExvZ2dlcj1mdW5jdGlvbihlKXtpZihcInN5bWJvbFwiIT10eXBlb2YgZSYmXCJzdHJpbmdcIiE9dHlwZW9mIGV8fFwiXCI9PT1lKXRocm93IG5ldyBUeXBlRXJyb3IoXCJZb3UgbXVzdCBzdXBwbHkgYSBuYW1lIHdoZW4gY3JlYXRpbmcgYSBsb2dnZXIuXCIpO3ZhciBhPXZbZV07cmV0dXJuIGF8fChhPXZbZV09bmV3IHUoZSxkLmdldExldmVsKCksZC5tZXRob2RGYWN0b3J5KSksYX07dmFyIGI9dHlwZW9mIHdpbmRvdyE9PWE/d2luZG93LmxvZzp2b2lkIDA7cmV0dXJuIGQubm9Db25mbGljdD1mdW5jdGlvbigpe3JldHVybiB0eXBlb2Ygd2luZG93IT09YSYmd2luZG93LmxvZz09PWQmJih3aW5kb3cubG9nPWIpLGR9LGQuZ2V0TG9nZ2Vycz1mdW5jdGlvbigpe3JldHVybiB2fSxkLmRlZmF1bHQ9ZCxkfSk/ci5jYWxsKGEsdCxhLGUpOnIpfHwoZS5leHBvcnRzPW4pfSgpfX0sYT17fTtmdW5jdGlvbiB0KHIpe3ZhciBuPWFbcl07aWYodm9pZCAwIT09bilyZXR1cm4gbi5leHBvcnRzO3ZhciBzPWFbcl09e2V4cG9ydHM6e319O3JldHVybiBlW3JdLmNhbGwocy5leHBvcnRzLHMscy5leHBvcnRzLHQpLHMuZXhwb3J0c310Lm49ZT0+e3ZhciBhPWUmJmUuX19lc01vZHVsZT8oKT0+ZS5kZWZhdWx0OigpPT5lO3JldHVybiB0LmQoYSx7YX0pLGF9LHQuZD0oZSxhKT0+e2Zvcih2YXIgciBpbiBhKXQubyhhLHIpJiYhdC5vKGUscikmJk9iamVjdC5kZWZpbmVQcm9wZXJ0eShlLHIse2VudW1lcmFibGU6ITAsZ2V0OmFbcl19KX0sdC5vPShlLGEpPT5PYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwoZSxhKTt2YXIgcj17fTtyZXR1cm4oKCk9PntcInVzZSBzdHJpY3RcIjt0LmQocix7RHhmUGFyc2VyOigpPT5UfSk7Y2xhc3MgZXtjb25zdHJ1Y3RvcihlKXt0aGlzLl9wb2ludGVyPTAsdGhpcy5fZW9mPSExLHRoaXMuX2RhdGE9ZX1uZXh0KCl7aWYoIXRoaXMuaGFzTmV4dCgpKXRocm93IHRoaXMuX2VvZj9uZXcgRXJyb3IoXCJDYW5ub3QgY2FsbCAnbmV4dCcgYWZ0ZXIgRU9GIGdyb3VwIGhhcyBiZWVuIHJlYWRcIik6bmV3IEVycm9yKFwiVW5leHBlY3RlZCBlbmQgb2YgaW5wdXQ6IEVPRiBncm91cCBub3QgcmVhZCBiZWZvcmUgZW5kIG9mIGZpbGUuIEVuZGVkIG9uIGNvZGUgXCIrdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSk7Y29uc3QgZT17Y29kZTpwYXJzZUludCh0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKX07cmV0dXJuIHRoaXMuX3BvaW50ZXIrKyxlLnZhbHVlPWEoZS5jb2RlLHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0udHJpbSgpKSx0aGlzLl9wb2ludGVyKyssMD09PWUuY29kZSYmXCJFT0ZcIj09PWUudmFsdWUmJih0aGlzLl9lb2Y9ITApLHRoaXMubGFzdFJlYWRHcm91cD1lLGV9cGVlaygpe2lmKCF0aGlzLmhhc05leHQoKSl0aHJvdyB0aGlzLl9lb2Y/bmV3IEVycm9yKFwiQ2Fubm90IGNhbGwgJ25leHQnIGFmdGVyIEVPRiBncm91cCBoYXMgYmVlbiByZWFkXCIpOm5ldyBFcnJvcihcIlVuZXhwZWN0ZWQgZW5kIG9mIGlucHV0OiBFT0YgZ3JvdXAgbm90IHJlYWQgYmVmb3JlIGVuZCBvZiBmaWxlLiBFbmRlZCBvbiBjb2RlIFwiK3RoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0pO2NvbnN0IGU9e2NvZGU6cGFyc2VJbnQodGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSl9O3JldHVybiBlLnZhbHVlPWEoZS5jb2RlLHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcisxXS50cmltKCkpLGV9cmV3aW5kKGU9MSl7dGhpcy5fcG9pbnRlcj10aGlzLl9wb2ludGVyLTIqZX1oYXNOZXh0KCl7cmV0dXJuISh0aGlzLl9lb2Z8fHRoaXMuX3BvaW50ZXI+dGhpcy5fZGF0YS5sZW5ndGgtMil9aXNFT0YoKXtyZXR1cm4gdGhpcy5fZW9mfX1mdW5jdGlvbiBhKGUsYSl7cmV0dXJuIGU8PTk/YTplPj0xMCYmZTw9NTk/cGFyc2VGbG9hdChhKTplPj02MCYmZTw9OTk/cGFyc2VJbnQoYSk6ZT49MTAwJiZlPD0xMDk/YTplPj0xMTAmJmU8PTE0OT9wYXJzZUZsb2F0KGEpOmU+PTE2MCYmZTw9MTc5P3BhcnNlSW50KGEpOmU+PTIxMCYmZTw9MjM5P3BhcnNlRmxvYXQoYSk6ZT49MjcwJiZlPD0yODk/cGFyc2VJbnQoYSk6ZT49MjkwJiZlPD0yOTk/ZnVuY3Rpb24oZSl7aWYoXCIwXCI9PT1lKXJldHVybiExO2lmKFwiMVwiPT09ZSlyZXR1cm4hMDt0aHJvdyBUeXBlRXJyb3IoXCJTdHJpbmcgJ1wiK2UrXCInIGNhbm5vdCBiZSBjYXN0IHRvIEJvb2xlYW4gdHlwZVwiKX0oYSk6ZT49MzAwJiZlPD0zNjk/YTplPj0zNzAmJmU8PTM4OT9wYXJzZUludChhKTplPj0zOTAmJmU8PTM5OT9hOmU+PTQwMCYmZTw9NDA5P3BhcnNlSW50KGEpOmU+PTQxMCYmZTw9NDE5P2E6ZT49NDIwJiZlPD00Mjk/cGFyc2VJbnQoYSk6ZT49NDMwJiZlPD00Mzk/YTplPj00NDAmJmU8PTQ1OT9wYXJzZUludChhKTplPj00NjAmJmU8PTQ2OT9wYXJzZUZsb2F0KGEpOmU+PTQ3MCYmZTw9NDgxfHw5OTk9PT1lfHxlPj0xZTMmJmU8PTEwMDk/YTplPj0xMDEwJiZlPD0xMDU5P3BhcnNlRmxvYXQoYSk6ZT49MTA2MCYmZTw9MTA3MT9wYXJzZUludChhKTooY29uc29sZS5sb2coXCJXQVJOSU5HOiBHcm91cCBjb2RlIGRvZXMgbm90IGhhdmUgYSBkZWZpbmVkIHR5cGU6ICVqXCIse2NvZGU6ZSx2YWx1ZTphfSksYSl9Y29uc3Qgbj1bMCwxNjcxMTY4MCwxNjc3Njk2MCw2NTI4MCw2NTUzNSwyNTUsMTY3MTE5MzUsMTY3NzcyMTUsODQyMTUwNCwxMjYzMjI1NiwxNjcxMTY4MCwxNjc0NDMxOSwxMzM2OTM0NCwxMzM5NTU1OCwxMDAyNzAwOCwxMDA0NjU0MCw4MzIzMDcyLDgzMzkyNjMsNDk4MDczNiw0OTkwNTAyLDE2NzI3ODA4LDE2NzUyNTExLDEzMzgyNDAwLDEzNDAxOTU4LDEwMDM2NzM2LDEwMDUxNDA0LDgzMzEwMDgsODM0MzM1OSw0OTg1NjAwLDQ5OTI4MDYsMTY3NDQxOTIsMTY3NjA3MDMsMTMzOTU0NTYsMTM0MDg2MTQsMTAwNDY0NjQsMTAwNTYyNjgsODMzOTIwMCw4MzQ3NDU1LDQ5OTA0NjQsNDk5NTM2NiwxNjc2MDU3NiwxNjc2ODg5NSwxMzQwODUxMiwxMzQxNTAxNCwxMDA1NjE5MiwxMDA2MTEzMiw4MzQ3MzkyLDgzNTE1NTEsNDk5NTMyOCw0OTk3NjcwLDE2Nzc2OTYwLDE2Nzc3MDg3LDEzNDIxNTY4LDEzNDIxNjcwLDEwMDAwMzg0LDEwMDAwNDYwLDgzNTU1ODQsODM1NTY0Nyw1MDAwMTkyLDUwMDAyMzAsMTI1ODI2NTYsMTQ2Nzk5MzUsMTAwNzkyMzIsMTE3MTc3MzQsNzUxMDAxNiw4NzU1Mjc2LDYyNTg0MzIsNzMwNzA3MSwzNzU1MDA4LDQzNDQ4NzAsODM4ODM1MiwxMjU4Mjc4Myw2NzM2ODk2LDEwMDc5MzM0LDUwMTk2NDgsNzUxMDA5Miw0MTYxMjgwLDYyNTg0OTUsMjUwOTgyNCwzNzU1MDQ2LDQxOTQwNDgsMTA0ODU2MzEsMzM5NDU2MCw4Mzc1Mzk4LDI1MjkyODAsNjI2NDkwOCwyMDY0MTI4LDUyMDk5MTksMTI2NDY0MCwzMDk5Njg2LDY1MjgwLDgzODg0NzksNTIyMjQsNjczNjk5OCwzODkxMiw1MDE5NzI0LDMyNTEyLDQxNjEzNDMsMTk0NTYsMjUwOTg2Miw2NTM0Myw4Mzg4NTExLDUyMjc1LDY3MzcwMjMsMzg5NTAsNTAxOTc0MywzMjU0Myw0MTYxMzU5LDE5NDc1LDI1MDk4NzEsNjU0MDcsODM4ODU0Myw1MjMyNiw2NzM3MDQ5LDM4OTg4LDUwMTk3NjIsMzI1NzUsNDE2MTM3NSwxOTQ5NCwyNTA5ODgxLDY1NDcxLDgzODg1NzUsNTIzNzcsNjczNzA3NCwzOTAyNiw1MDE5NzgxLDMyNjA3LDQxNjEzOTEsMTk1MTMsMjUwOTg5MCw2NTUzNSw4Mzg4NjA3LDUyNDI4LDY3MzcxMDAsMzkwNjQsNTAxOTgwMCwzMjYzOSw0MTYxNDA3LDE5NTMyLDI1MDk5MDAsNDkxNTEsODM4MDQxNSwzOTM3Miw2NzMwNDQ0LDI5MzM2LDUwMTQ5MzYsMjQ0NDcsNDE1NzMxMSwxNDY2OCwyNTA3MzQwLDMyNzY3LDgzNzIyMjMsMjYzMTYsNjcyNDA0NCwxOTYwOCw1MDEwMDcyLDE2MjU1LDQxNTMyMTUsOTgwNCwyNTA1MDM2LDE2MzgzLDgzNjQwMzEsMTMyNjAsNjcxNzM4OCw5ODgwLDUwMDUyMDgsODA2Myw0MTQ5MTE5LDQ5NDAsMjUwMjQ3NiwyNTUsODM1NTgzOSwyMDQsNjcxMDk4OCwxNTIsNTAwMDM0NCwxMjcsNDE0NTAyMyw3NiwyNTAwMTcyLDQxMjkwMjMsMTA0NTI5OTEsMzM0MjU0MCw4MzQ5Mzg4LDI0OTA1MjAsNjI0NTUyOCwyMDMxNzQzLDUxOTM1OTksMTI0NTI2MCwzMDg5OTk2LDgzMjMzMjcsMTI1NTAxNDMsNjY4NDg3NiwxMDA1MzMyNCw0OTgwODg4LDc0OTA3MTIsNDEyODg5NSw2MjQyMTc1LDI0OTA0NDQsMzc0NTM1NiwxMjUxNzYzMSwxNDY0NzI5NSwxMDAyNzIxMiwxMTY5MTcyNCw3NDcxMjU2LDg3MzU4OTYsNjIyNjA0Nyw3MjkwNzUxLDM3MzU2MjgsNDMzNTE4MCwxNjcxMTkzNSwxNjc0NDQ0NywxMzM2OTU0OCwxMzM5NTY2MCw5OTYxNjI0LDk5ODEwODAsODMyMzE5OSw4MzM5MzI3LDQ5ODA4MTIsNDk5MDU0MCwxNjcxMTg3MSwxNjc0NDQxNSwxMzM2OTQ5NywxMzM5NTYzNCw5OTYxNTg2LDk5ODEwNjEsODMyMzE2Nyw4MzM5MzExLDQ5ODA3OTMsNDk5MDUzMCwxNjcxMTgwNywxNjc0NDM4MywxMzM2OTQ0NiwxMzM5NTYwOSw5OTYxNTQ4LDk5ODEwNDIsODMyMzEzNSw4MzM5Mjk1LDQ5ODA3NzQsNDk5MDUyMSwxNjcxMTc0MywxNjc0NDM1MSwxMzM2OTM5NSwxMzM5NTU4Myw5OTYxNTEwLDk5ODEwMjMsODMyMzEwMyw4MzM5Mjc5LDQ5ODA3NTUsNDk5MDUxMSwzMzU1NDQzLDU5ODcxNjMsODY4NDY3NiwxMTM4MjE4OSwxNDA3OTcwMiwxNjc3NzIxNV07ZnVuY3Rpb24gcyhlKXtjb25zdCBhPXt9O2UucmV3aW5kKCk7bGV0IHQ9ZS5uZXh0KCkscj10LmNvZGU7aWYoYS54PXQudmFsdWUscis9MTAsdD1lLm5leHQoKSx0LmNvZGUhPXIpdGhyb3cgbmV3IEVycm9yKFwiRXhwZWN0ZWQgY29kZSBmb3IgcG9pbnQgdmFsdWUgdG8gYmUgXCIrcitcIiBidXQgZ290IFwiK3QuY29kZStcIi5cIik7cmV0dXJuIGEueT10LnZhbHVlLHIrPTEwLHQ9ZS5uZXh0KCksdC5jb2RlIT1yPyhlLnJld2luZCgpLGEpOihhLno9dC52YWx1ZSxhKX1mdW5jdGlvbiBvKGUsYSx0KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDA6ZS50eXBlPWEudmFsdWU7YnJlYWs7Y2FzZSA1OmUuaGFuZGxlPWEudmFsdWU7YnJlYWs7Y2FzZSA2OmUubGluZVR5cGU9YS52YWx1ZTticmVhaztjYXNlIDg6ZS5sYXllcj1hLnZhbHVlO2JyZWFrO2Nhc2UgNDg6ZS5saW5lVHlwZVNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA2MDplLnZpc2libGU9MD09PWEudmFsdWU7YnJlYWs7Y2FzZSA2MjplLmNvbG9ySW5kZXg9YS52YWx1ZSxlLmNvbG9yPShyPU1hdGguYWJzKGEudmFsdWUpLG5bcl0pO2JyZWFrO2Nhc2UgNjc6ZS5pblBhcGVyU3BhY2U9MCE9PWEudmFsdWU7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7Y2FzZSAxMDE6Zm9yKDswIT1hLmNvZGU7KWE9dC5uZXh0KCk7dC5yZXdpbmQoKTticmVhaztjYXNlIDMzMDplLm93bmVySGFuZGxlPWEudmFsdWU7YnJlYWs7Y2FzZSAzNDc6ZS5tYXRlcmlhbE9iamVjdEhhbmRsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMzcwOmUubGluZXdlaWdodD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDIwOmUuY29sb3I9YS52YWx1ZTticmVhaztjYXNlIDFlMzplLmV4dGVuZGVkRGF0YT1lLmV4dGVuZGVkRGF0YXx8e30sZS5leHRlbmRlZERhdGEuY3VzdG9tU3RyaW5ncz1lLmV4dGVuZGVkRGF0YS5jdXN0b21TdHJpbmdzfHxbXSxlLmV4dGVuZGVkRGF0YS5jdXN0b21TdHJpbmdzLnB1c2goYS52YWx1ZSk7YnJlYWs7Y2FzZSAxMDAxOmUuZXh0ZW5kZWREYXRhPWUuZXh0ZW5kZWREYXRhfHx7fSxlLmV4dGVuZGVkRGF0YS5hcHBsaWNhdGlvbk5hbWU9YS52YWx1ZTticmVhaztkZWZhdWx0OnJldHVybiExfXZhciByO3JldHVybiEwfWNsYXNzIGN7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCIzREZBQ0VcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgNzA6dC5zaGFwZT0xPT0oMSZhLnZhbHVlKSx0Lmhhc0NvbnRpbnVvdXNMaW5ldHlwZVBhdHRlcm49MTI4PT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgMTA6dC52ZXJ0aWNlcz1sKGUsYSksYT1lLmxhc3RSZWFkR3JvdXA7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1mdW5jdGlvbiBsKGUsYSl7dmFyIHQ9W10scj0hMSxuPSExO2ZvcihsZXQgbz0wO288PTQ7bysrKXtmb3IodmFyIHM9e307IWUuaXNFT0YoKSYmMCE9PWEuY29kZSYmIW47KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOmNhc2UgMTE6Y2FzZSAxMjpjYXNlIDEzOmlmKHIpe249ITA7Y29udGludWV9cy54PWEudmFsdWUscj0hMDticmVhaztjYXNlIDIwOmNhc2UgMjE6Y2FzZSAyMjpjYXNlIDIzOnMueT1hLnZhbHVlO2JyZWFrO2Nhc2UgMzA6Y2FzZSAzMTpjYXNlIDMyOmNhc2UgMzM6cy56PWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpyZXR1cm4gdH1hPWUubmV4dCgpfXQucHVzaChzKSxyPSExLG49ITF9cmV0dXJuIGUucmV3aW5kKCksdH1jbGFzcyBpe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiQVJDXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY2VudGVyPXMoZSk7YnJlYWs7Y2FzZSA0MDp0LnJhZGl1cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5zdGFydEFuZ2xlPU1hdGguUEkvMTgwKmEudmFsdWU7YnJlYWs7Y2FzZSA1MTp0LmVuZEFuZ2xlPU1hdGguUEkvMTgwKmEudmFsdWUsdC5hbmdsZUxlbmd0aD10LmVuZEFuZ2xlLXQuc3RhcnRBbmdsZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHV7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJBVFRERUZcIn1wYXJzZUVudGl0eShlLGEpe3ZhciB0PXt0eXBlOmEudmFsdWUsc2NhbGU6MSx0ZXh0U3R5bGU6XCJTVEFOREFSRFwifTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjp0LnRhZz1hLnZhbHVlO2JyZWFrO2Nhc2UgMzp0LnByb21wdD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzp0LnRleHRTdHlsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5zdGFydFBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0LmVuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSAzOTp0LnRoaWNrbmVzcz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDA6dC50ZXh0SGVpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LnNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSA1MTp0Lm9ibGlxdWVBbmdsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNzA6dC5pbnZpc2libGU9ISEoMSZhLnZhbHVlKSx0LmNvbnN0YW50PSEhKDImYS52YWx1ZSksdC52ZXJpZmljYXRpb25SZXF1aXJlZD0hISg0JmEudmFsdWUpLHQucHJlc2V0PSEhKDgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA3MTp0LmJhY2t3YXJkcz0hISgyJmEudmFsdWUpLHQubWlycm9yZWQ9ISEoNCZhLnZhbHVlKTticmVhaztjYXNlIDcyOnQuaG9yaXpvbnRhbEp1c3RpZmljYXRpb249YS52YWx1ZTticmVhaztjYXNlIDczOnQuZmllbGRMZW5ndGg9YS52YWx1ZTticmVhaztjYXNlIDc0OnQudmVydGljYWxKdXN0aWZpY2F0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb25YPWEudmFsdWU7YnJlYWs7Y2FzZSAyMjA6dC5leHRydXNpb25EaXJlY3Rpb25ZPWEudmFsdWU7YnJlYWs7Y2FzZSAyMzA6dC5leHRydXNpb25EaXJlY3Rpb25aPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBke2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiQ0lSQ0xFXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY2VudGVyPXMoZSk7YnJlYWs7Y2FzZSA0MDp0LnJhZGl1cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5zdGFydEFuZ2xlPU1hdGguUEkvMTgwKmEudmFsdWU7YnJlYWs7Y2FzZSA1MTpjb25zdCByPU1hdGguUEkvMTgwKmEudmFsdWU7cjx0LnN0YXJ0QW5nbGU/dC5hbmdsZUxlbmd0aD1yKzIqTWF0aC5QSS10LnN0YXJ0QW5nbGU6dC5hbmdsZUxlbmd0aD1yLXQuc3RhcnRBbmdsZSx0LmVuZEFuZ2xlPXI7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyB2e2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiRElNRU5TSU9OXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDI6dC5ibG9jaz1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5hbmNob3JQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5taWRkbGVPZlRleHQ9cyhlKTticmVhaztjYXNlIDEyOnQuaW5zZXJ0aW9uUG9pbnQ9cyhlKTticmVhaztjYXNlIDEzOnQubGluZWFyT3JBbmd1bGFyUG9pbnQxPXMoZSk7YnJlYWs7Y2FzZSAxNDp0LmxpbmVhck9yQW5ndWxhclBvaW50Mj1zKGUpO2JyZWFrO2Nhc2UgMTU6dC5kaWFtZXRlck9yUmFkaXVzUG9pbnQ9cyhlKTticmVhaztjYXNlIDE2OnQuYXJjUG9pbnQ9cyhlKTticmVhaztjYXNlIDcwOnQuZGltZW5zaW9uVHlwZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNzE6dC5hdHRhY2htZW50UG9pbnQ9YS52YWx1ZTticmVhaztjYXNlIDQyOnQuYWN0dWFsTWVhc3VyZW1lbnQ9YS52YWx1ZTticmVhaztjYXNlIDE6dC50ZXh0PWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LmFuZ2xlPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBie2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiRUxMSVBTRVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LmNlbnRlcj1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5tYWpvckF4aXNFbmRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgNDA6dC5heGlzUmF0aW89YS52YWx1ZTticmVhaztjYXNlIDQxOnQuc3RhcnRBbmdsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDI6dC5lbmRBbmdsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMjp0Lm5hbWU9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHB7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJJTlNFUlRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMjp0Lm5hbWU9YS52YWx1ZTticmVhaztjYXNlIDQxOnQueFNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mjp0LnlTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDM6dC56U2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDEwOnQucG9zaXRpb249cyhlKTticmVhaztjYXNlIDUwOnQucm90YXRpb249YS52YWx1ZTticmVhaztjYXNlIDcwOnQuY29sdW1uQ291bnQ9YS52YWx1ZTticmVhaztjYXNlIDcxOnQucm93Q291bnQ9YS52YWx1ZTticmVhaztjYXNlIDQ0OnQuY29sdW1uU3BhY2luZz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDU6dC5yb3dTcGFjaW5nPWEudmFsdWU7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGZ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWUsdmVydGljZXM6W119O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQudmVydGljZXMudW5zaGlmdChzKGUpKTticmVhaztjYXNlIDExOnQudmVydGljZXMucHVzaChzKGUpKTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTAwOmJyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3Mga3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkxXUE9MWUxJTkVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07bGV0IHI9MDtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAzODp0LmVsZXZhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgMzk6dC5kZXB0aD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzA6dC5zaGFwZT0xPT0oMSZhLnZhbHVlKSx0Lmhhc0NvbnRpbnVvdXNMaW5ldHlwZVBhdHRlcm49MTI4PT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgOTA6cj1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC52ZXJ0aWNlcz14KHIsZSk7YnJlYWs7Y2FzZSA0MzowIT09YS52YWx1ZSYmKHQud2lkdGg9YS52YWx1ZSk7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb25YPWEudmFsdWU7YnJlYWs7Y2FzZSAyMjA6dC5leHRydXNpb25EaXJlY3Rpb25ZPWEudmFsdWU7YnJlYWs7Y2FzZSAyMzA6dC5leHRydXNpb25EaXJlY3Rpb25aPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1mdW5jdGlvbiB4KGUsYSl7aWYoIWV8fGU8PTApdGhyb3cgRXJyb3IoXCJuIG11c3QgYmUgZ3JlYXRlciB0aGFuIDAgdmVydGljaWVzXCIpO2NvbnN0IHQ9W107bGV0IHI9ITEsbj0hMSxzPWEubGFzdFJlYWRHcm91cDtmb3IobGV0IG89MDtvPGU7bysrKXtjb25zdCBlPXt9O2Zvcig7IWEuaXNFT0YoKSYmMCE9PXMuY29kZSYmIW47KXtzd2l0Y2gocy5jb2RlKXtjYXNlIDEwOmlmKHIpe249ITA7Y29udGludWV9ZS54PXMudmFsdWUscj0hMDticmVhaztjYXNlIDIwOmUueT1zLnZhbHVlO2JyZWFrO2Nhc2UgMzA6ZS56PXMudmFsdWU7YnJlYWs7Y2FzZSA0MDplLnN0YXJ0V2lkdGg9cy52YWx1ZTticmVhaztjYXNlIDQxOmUuZW5kV2lkdGg9cy52YWx1ZTticmVhaztjYXNlIDQyOjAhPXMudmFsdWUmJihlLmJ1bGdlPXMudmFsdWUpO2JyZWFrO2RlZmF1bHQ6cmV0dXJuIGEucmV3aW5kKCksciYmdC5wdXNoKGUpLGEucmV3aW5kKCksdH1zPWEubmV4dCgpfXQucHVzaChlKSxyPSExLG49ITF9cmV0dXJuIGEucmV3aW5kKCksdH1jbGFzcyBoe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiTVRFWFRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMzpjYXNlIDE6dC50ZXh0P3QudGV4dCs9YS52YWx1ZTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDEwOnQucG9zaXRpb249cyhlKTticmVhaztjYXNlIDExOnQuZGlyZWN0aW9uVmVjdG9yPXMoZSk7YnJlYWs7Y2FzZSA0MDp0LmhlaWdodD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC53aWR0aD1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzE6dC5hdHRhY2htZW50UG9pbnQ9YS52YWx1ZTticmVhaztjYXNlIDcyOnQuZHJhd2luZ0RpcmVjdGlvbj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgeXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlBPSU5UXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQucG9zaXRpb249cyhlKTticmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztjYXNlIDEwMDpicmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGd7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJWRVJURVhcIn1wYXJzZUVudGl0eShlLGEpe3ZhciB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQueD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjA6dC55PWEudmFsdWU7YnJlYWs7Y2FzZSAzMDp0Lno9YS52YWx1ZTticmVhaztjYXNlIDQwOmNhc2UgNDE6YnJlYWs7Y2FzZSA0MjowIT1hLnZhbHVlJiYodC5idWxnZT1hLnZhbHVlKTticmVhaztjYXNlIDcwOnQuY3VydmVGaXR0aW5nVmVydGV4PTAhPSgxJmEudmFsdWUpLHQuY3VydmVGaXRUYW5nZW50PTAhPSgyJmEudmFsdWUpLHQuc3BsaW5lVmVydGV4PTAhPSg4JmEudmFsdWUpLHQuc3BsaW5lQ29udHJvbFBvaW50PTAhPSgxNiZhLnZhbHVlKSx0LnRocmVlRFBvbHlsaW5lVmVydGV4PTAhPSgzMiZhLnZhbHVlKSx0LnRocmVlRFBvbHlsaW5lTWVzaD0wIT0oNjQmYS52YWx1ZSksdC5wb2x5ZmFjZU1lc2hWZXJ0ZXg9MCE9KDEyOCZhLnZhbHVlKTticmVhaztjYXNlIDUwOmJyZWFrO2Nhc2UgNzE6dC5mYWNlQT1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5mYWNlQj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5mYWNlQz1hLnZhbHVlO2JyZWFrO2Nhc2UgNzQ6dC5mYWNlRD1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgRXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlBPTFlMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXt2YXIgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDpjYXNlIDIwOmNhc2UgMzA6YnJlYWs7Y2FzZSAzOTp0LnRoaWNrbmVzcz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDA6Y2FzZSA0MTpicmVhaztjYXNlIDcwOnQuc2hhcGU9MCE9KDEmYS52YWx1ZSksdC5pbmNsdWRlc0N1cnZlRml0VmVydGljZXM9MCE9KDImYS52YWx1ZSksdC5pbmNsdWRlc1NwbGluZUZpdFZlcnRpY2VzPTAhPSg0JmEudmFsdWUpLHQuaXMzZFBvbHlsaW5lPTAhPSg4JmEudmFsdWUpLHQuaXMzZFBvbHlnb25NZXNoPTAhPSgxNiZhLnZhbHVlKSx0LmlzM2RQb2x5Z29uTWVzaENsb3NlZD0wIT0oMzImYS52YWx1ZSksdC5pc1BvbHlmYWNlTWVzaD0wIT0oNjQmYS52YWx1ZSksdC5oYXNDb250aW51b3VzTGluZXR5cGVQYXR0ZXJuPTAhPSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA3MTpjYXNlIDcyOmNhc2UgNzM6Y2FzZSA3NDpjYXNlIDc1OmJyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0LnZlcnRpY2VzPWZ1bmN0aW9uKGUsYSl7Y29uc3QgdD1uZXcgZyxyPVtdO2Zvcig7IWUuaXNFT0YoKTspaWYoMD09PWEuY29kZSlpZihcIlZFUlRFWFwiPT09YS52YWx1ZSlyLnB1c2godC5wYXJzZUVudGl0eShlLGEpKSxhPWUubGFzdFJlYWRHcm91cDtlbHNlIGlmKFwiU0VRRU5EXCI9PT1hLnZhbHVlKXt3KGUsYSk7YnJlYWt9cmV0dXJuIHJ9KGUsYSksdH19ZnVuY3Rpb24gdyhlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9YS5jb2RlOylvKHQsYSxlKSxhPWUubmV4dCgpO3JldHVybiB0fWNsYXNzIG17Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJTT0xJRFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHBvaW50czpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5wb2ludHNbMF09cyhlKTticmVhaztjYXNlIDExOnQucG9pbnRzWzFdPXMoZSk7YnJlYWs7Y2FzZSAxMjp0LnBvaW50c1syXT1zKGUpO2JyZWFrO2Nhc2UgMTM6dC5wb2ludHNbM109cyhlKTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgRntjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlNQTElORVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LmNvbnRyb2xQb2ludHN8fCh0LmNvbnRyb2xQb2ludHM9W10pLHQuY29udHJvbFBvaW50cy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMTE6dC5maXRQb2ludHN8fCh0LmZpdFBvaW50cz1bXSksdC5maXRQb2ludHMucHVzaChzKGUpKTticmVhaztjYXNlIDEyOnQuc3RhcnRUYW5nZW50PXMoZSk7YnJlYWs7Y2FzZSAxMzp0LmVuZFRhbmdlbnQ9cyhlKTticmVhaztjYXNlIDQwOnQua25vdFZhbHVlc3x8KHQua25vdFZhbHVlcz1bXSksdC5rbm90VmFsdWVzLnB1c2goYS52YWx1ZSk7YnJlYWs7Y2FzZSA3MDowIT0oMSZhLnZhbHVlKSYmKHQuY2xvc2VkPSEwKSwwIT0oMiZhLnZhbHVlKSYmKHQucGVyaW9kaWM9ITApLDAhPSg0JmEudmFsdWUpJiYodC5yYXRpb25hbD0hMCksMCE9KDgmYS52YWx1ZSkmJih0LnBsYW5hcj0hMCksMCE9KDE2JmEudmFsdWUpJiYodC5wbGFuYXI9ITAsdC5saW5lYXI9ITApO2JyZWFrO2Nhc2UgNzE6dC5kZWdyZWVPZlNwbGluZUN1cnZlPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mjp0Lm51bWJlck9mS25vdHM9YS52YWx1ZTticmVhaztjYXNlIDczOnQubnVtYmVyT2ZDb250cm9sUG9pbnRzPWEudmFsdWU7YnJlYWs7Y2FzZSA3NDp0Lm51bWJlck9mRml0UG9pbnRzPWEudmFsdWU7YnJlYWs7Y2FzZSAyMTA6dC5ub3JtYWxWZWN0b3I9cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIFB7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJURVhUXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuc3RhcnRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5lbmRQb2ludD1zKGUpO2JyZWFrO2Nhc2UgNDA6dC50ZXh0SGVpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LnhTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgMTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDcyOnQuaGFsaWduPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mzp0LnZhbGlnbj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19dmFyIE49dCg0MyksTz10Lm4oTik7TygpLnNldExldmVsKFwiZXJyb3JcIik7Y2xhc3MgVHtjb25zdHJ1Y3Rvcigpe3ZhciBlO3RoaXMuX2VudGl0eUhhbmRsZXJzPXt9LChlPXRoaXMpLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihjKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihpKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcih1KSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihkKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcih2KSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihiKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihwKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihmKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihrKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihoKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcih5KSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihFKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihtKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihGKSxlLnJlZ2lzdGVyRW50aXR5SGFuZGxlcihQKX1wYXJzZShlKXtyZXR1cm5cInN0cmluZ1wiPT10eXBlb2YgZT90aGlzLl9wYXJzZShlKTooY29uc29sZS5lcnJvcihcIkNhbm5vdCByZWFkIGR4ZiBzb3VyY2Ugb2YgdHlwZSBgXCIrdHlwZW9mIGUpLG51bGwpfXJlZ2lzdGVyRW50aXR5SGFuZGxlcihlKXtjb25zdCBhPW5ldyBlO3RoaXMuX2VudGl0eUhhbmRsZXJzW2EuRm9yRW50aXR5TmFtZV09YX1wYXJzZVN5bmMoZSl7cmV0dXJuIHRoaXMucGFyc2UoZSl9cGFyc2VTdHJlYW0oZSl7bGV0IGE9XCJcIjtjb25zdCB0PXRoaXM7cmV0dXJuIG5ldyBQcm9taXNlKCgocixuKT0+e2Uub24oXCJkYXRhXCIsKGU9PnthKz1lfSkpLGUub24oXCJlbmRcIiwoKCk9Pnt0cnl7cih0Ll9wYXJzZShhKSl9Y2F0Y2goZSl7bihlKX19KSksZS5vbihcImVycm9yXCIsKGU9PntuKGUpfSkpfSkpfV9wYXJzZShhKXtjb25zdCB0PXt9O2xldCByPTA7Y29uc3Qgcz1hLnNwbGl0KC9cXHJcXG58XFxyfFxcbi9nKSxvPW5ldyBlKHMpO2lmKCFvLmhhc05leHQoKSl0aHJvdyBFcnJvcihcIkVtcHR5IGZpbGVcIik7Y29uc3QgYz10aGlzO2xldCBsO2Z1bmN0aW9uIGkoKXtsZXQgZT1udWxsLGE9bnVsbDtjb25zdCB0PXt9O2ZvcihsPW8ubmV4dCgpOzspe2lmKEwobCwwLFwiRU5EU0VDXCIpKXtlJiYodFtlXT1hKTticmVha305PT09bC5jb2RlPyhlJiYodFtlXT1hKSxlPWwudmFsdWUpOjEwPT09bC5jb2RlP2E9e3g6bC52YWx1ZX06MjA9PT1sLmNvZGU/YS55PWwudmFsdWU6MzA9PT1sLmNvZGU/YS56PWwudmFsdWU6YT1sLnZhbHVlLGw9by5uZXh0KCl9cmV0dXJuIGw9by5uZXh0KCksdH1mdW5jdGlvbiB1KCl7Y29uc3QgZT17fTtmb3IobD1vLm5leHQoKTtcIkVPRlwiIT09bC52YWx1ZSYmIUwobCwwLFwiRU5EU0VDXCIpOylpZihMKGwsMCxcIkJMT0NLXCIpKXtPKCkuZGVidWcoXCJibG9jayB7XCIpO2NvbnN0IGE9ZCgpO08oKS5kZWJ1ZyhcIn1cIiksaChhKSxhLm5hbWU/ZVthLm5hbWVdPWE6TygpLmVycm9yKCdibG9jayB3aXRoIGhhbmRsZSBcIicrYS5oYW5kbGUrJ1wiIGlzIG1pc3NpbmcgYSBuYW1lLicpfWVsc2UgUyhsKSxsPW8ubmV4dCgpO3JldHVybiBlfWZ1bmN0aW9uIGQoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlOyl7c3dpdGNoKGwuY29kZSl7Y2FzZSAxOmUueHJlZlBhdGg9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjplLm5hbWU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzplLm5hbWUyPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDU6ZS5oYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgODplLmxheWVyPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDEwOmUucG9zaXRpb249eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNjc6ZS5wYXBlclNwYWNlPSEoIWwudmFsdWV8fDEhPWwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MDowIT1sLnZhbHVlJiYoZS50eXBlPWwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMDA6bD1vLm5leHQoKTticmVhaztjYXNlIDMzMDplLm93bmVySGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDA6aWYoXCJFTkRCTEtcIj09bC52YWx1ZSlicmVhaztlLmVudGl0aWVzPWsoITApO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfWlmKEwobCwwLFwiRU5EQkxLXCIpKXtsPW8ubmV4dCgpO2JyZWFrfX1yZXR1cm4gZX1mdW5jdGlvbiB2KCl7Y29uc3QgZT17fTtmb3IobD1vLm5leHQoKTtcIkVPRlwiIT09bC52YWx1ZSYmIUwobCwwLFwiRU5EU0VDXCIpOylMKGwsMCxcIlRBQkxFXCIpPyhsPW8ubmV4dCgpLGZbbC52YWx1ZV0/KE8oKS5kZWJ1ZyhsLnZhbHVlK1wiIFRhYmxlIHtcIiksZVtmW2wudmFsdWVdLnRhYmxlTmFtZV09cChsKSxPKCkuZGVidWcoXCJ9XCIpKTpPKCkuZGVidWcoXCJVbmhhbmRsZWQgVGFibGUgXCIrbC52YWx1ZSkpOmw9by5uZXh0KCk7cmV0dXJuIGw9by5uZXh0KCksZX1jb25zdCBiPVwiRU5EVEFCXCI7ZnVuY3Rpb24gcChlKXtjb25zdCBhPWZbZS52YWx1ZV0sdD17fTtsZXQgcj0wO2ZvcihsPW8ubmV4dCgpOyFMKGwsMCxiKTspc3dpdGNoKGwuY29kZSl7Y2FzZSA1OnQuaGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDMzMDp0Lm93bmVySGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDEwMDpcIkFjRGJTeW1ib2xUYWJsZVwiPT09bC52YWx1ZXx8UyhsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzA6cj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAwOmwudmFsdWU9PT1hLmR4ZlN5bWJvbE5hbWU/dFthLnRhYmxlUmVjb3Jkc1Byb3BlcnR5XT1hLnBhcnNlVGFibGVSZWNvcmRzKCk6KFMobCksbD1vLm5leHQoKSk7YnJlYWs7ZGVmYXVsdDpTKGwpLGw9by5uZXh0KCl9Y29uc3Qgbj10W2EudGFibGVSZWNvcmRzUHJvcGVydHldO2lmKG4pe2xldCBlPW4uY29uc3RydWN0b3I9PT1BcnJheT9uLmxlbmd0aDpcIm9iamVjdFwiPT10eXBlb2Ygbj9PYmplY3Qua2V5cyhuKS5sZW5ndGg6dm9pZCAwO3IhPT1lJiZPKCkud2FybihcIlBhcnNlZCBcIitlK1wiIFwiK2EuZHhmU3ltYm9sTmFtZStcIidzIGJ1dCBleHBlY3RlZCBcIityKX1yZXR1cm4gbD1vLm5leHQoKSx0fWNvbnN0IGY9e1ZQT1JUOnt0YWJsZVJlY29yZHNQcm9wZXJ0eTpcInZpZXdQb3J0c1wiLHRhYmxlTmFtZTpcInZpZXdQb3J0XCIsZHhmU3ltYm9sTmFtZTpcIlZQT1JUXCIscGFyc2VUYWJsZVJlY29yZHM6ZnVuY3Rpb24oKXtjb25zdCBlPVtdO2xldCBhPXt9O2ZvcihPKCkuZGVidWcoXCJWaWV3UG9ydCB7XCIpLGw9by5uZXh0KCk7IUwobCwwLGIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDI6YS5uYW1lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDEwOmEubG93ZXJMZWZ0Q29ybmVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExOmEudXBwZXJSaWdodENvcm5lcj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMjphLmNlbnRlcj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMzphLnNuYXBCYXNlUG9pbnQ9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTQ6YS5zbmFwU3BhY2luZz14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNTphLmdyaWRTcGFjaW5nPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDE2OmEudmlld0RpcmVjdGlvbkZyb21UYXJnZXQ9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTc6YS52aWV3VGFyZ2V0PXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDQyOmEubGVuc0xlbmd0aD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0MzphLmZyb250Q2xpcHBpbmdQbGFuZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0NDphLmJhY2tDbGlwcGluZ1BsYW5lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ1OmEudmlld0hlaWdodD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA1MDphLnNuYXBSb3RhdGlvbkFuZ2xlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDUxOmEudmlld1R3aXN0QW5nbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzk6YS5vcnRob2dyYXBoaWNUeXBlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDExMDphLnVjc09yaWdpbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTE6YS51Y3NYQXhpcz14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTI6YS51Y3NZQXhpcz14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxMTA6YS51Y3NPcmlnaW49eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjgxOmEucmVuZGVyTW9kZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyODE6YS5kZWZhdWx0TGlnaHRpbmdUeXBlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDI5MjphLmRlZmF1bHRMaWdodGluZ09uPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDMzMDphLm93bmVySGFuZGxlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDYzOmNhc2UgNDIxOmNhc2UgNDMxOmEuYW1iaWVudENvbG9yPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDA6XCJWUE9SVFwiPT09bC52YWx1ZSYmKE8oKS5kZWJ1ZyhcIn1cIiksZS5wdXNoKGEpLE8oKS5kZWJ1ZyhcIlZpZXdQb3J0IHtcIiksYT17fSxsPW8ubmV4dCgpKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX1yZXR1cm4gTygpLmRlYnVnKFwifVwiKSxlLnB1c2goYSksZX19LExUWVBFOnt0YWJsZVJlY29yZHNQcm9wZXJ0eTpcImxpbmVUeXBlc1wiLHRhYmxlTmFtZTpcImxpbmVUeXBlXCIsZHhmU3ltYm9sTmFtZTpcIkxUWVBFXCIscGFyc2VUYWJsZVJlY29yZHM6ZnVuY3Rpb24oKXtjb25zdCBlPXt9O2xldCBhLHQ9e30scj0wO2ZvcihPKCkuZGVidWcoXCJMVHlwZSB7XCIpLGw9by5uZXh0KCk7IUwobCwwLFwiRU5EVEFCXCIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDI6dC5uYW1lPWwudmFsdWUsYT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAzOnQuZGVzY3JpcHRpb249bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNzM6cj1sLnZhbHVlLHI+MCYmKHQucGF0dGVybj1bXSksbD1vLm5leHQoKTticmVhaztjYXNlIDQwOnQucGF0dGVybkxlbmd0aD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA0OTp0LnBhdHRlcm4ucHVzaChsLnZhbHVlKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpPKCkuZGVidWcoXCJ9XCIpLHI+MCYmciE9PXQucGF0dGVybi5sZW5ndGgmJk8oKS53YXJuKFwibGVuZ3RocyBkbyBub3QgbWF0Y2ggb24gTFRZUEUgcGF0dGVyblwiKSxlW2FdPXQsdD17fSxPKCkuZGVidWcoXCJMVHlwZSB7XCIpLGw9by5uZXh0KCk7YnJlYWs7ZGVmYXVsdDpsPW8ubmV4dCgpfXJldHVybiBPKCkuZGVidWcoXCJ9XCIpLGVbYV09dCxlfX0sTEFZRVI6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5OlwibGF5ZXJzXCIsdGFibGVOYW1lOlwibGF5ZXJcIixkeGZTeW1ib2xOYW1lOlwiTEFZRVJcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9e307bGV0IGEsdD17fTtmb3IoTygpLmRlYnVnKFwiTGF5ZXIge1wiKSxsPW8ubmV4dCgpOyFMKGwsMCxcIkVORFRBQlwiKTspc3dpdGNoKGwuY29kZSl7Y2FzZSAyOnQubmFtZT1sLnZhbHVlLGE9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNjI6dC52aXNpYmxlPWwudmFsdWU+PTAsdC5jb2xvckluZGV4PU1hdGguYWJzKGwudmFsdWUpLHQuY29sb3I9KHI9dC5jb2xvckluZGV4LG5bcl0pLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MDp0LmZyb3plbj0wIT0oMSZsLnZhbHVlKXx8MCE9KDImbC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDA6XCJMQVlFUlwiPT09bC52YWx1ZSYmKE8oKS5kZWJ1ZyhcIn1cIiksZVthXT10LE8oKS5kZWJ1ZyhcIkxheWVyIHtcIiksdD17fSxhPXZvaWQgMCxsPW8ubmV4dCgpKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX12YXIgcjtyZXR1cm4gTygpLmRlYnVnKFwifVwiKSxlW2FdPXQsZX19fTtmdW5jdGlvbiBrKGUpe2NvbnN0IGE9W10sdD1lP1wiRU5EQkxLXCI6XCJFTkRTRUNcIjtmb3IoZXx8KGw9by5uZXh0KCkpOzspaWYoMD09PWwuY29kZSl7aWYobC52YWx1ZT09PXQpYnJlYWs7Y29uc3QgZT1jLl9lbnRpdHlIYW5kbGVyc1tsLnZhbHVlXTtpZihudWxsPT1lKXtPKCkud2FybihcIlVuaGFuZGxlZCBlbnRpdHkgXCIrbC52YWx1ZSksbD1vLm5leHQoKTtjb250aW51ZX17TygpLmRlYnVnKGwudmFsdWUrXCIge1wiKTtjb25zdCB0PWUucGFyc2VFbnRpdHkobyxsKTtsPW8ubGFzdFJlYWRHcm91cCxPKCkuZGVidWcoXCJ9XCIpLGgodCksYS5wdXNoKHQpfX1lbHNlIGw9by5uZXh0KCk7cmV0dXJuXCJFTkRTRUNcIj09dCYmKGw9by5uZXh0KCkpLGF9ZnVuY3Rpb24geChlKXtjb25zdCBhPXt9O2xldCB0PWUuY29kZTtpZihhLng9ZS52YWx1ZSx0Kz0xMCwoZT1vLm5leHQoKSkuY29kZSE9dCl0aHJvdyBuZXcgRXJyb3IoXCJFeHBlY3RlZCBjb2RlIGZvciBwb2ludCB2YWx1ZSB0byBiZSBcIit0K1wiIGJ1dCBnb3QgXCIrZS5jb2RlK1wiLlwiKTtyZXR1cm4gYS55PWUudmFsdWUsdCs9MTAsKGU9by5uZXh0KCkpLmNvZGUhPXQ/KG8ucmV3aW5kKCksYSk6KGEuej1lLnZhbHVlLGEpfWZ1bmN0aW9uIGgoZSl7aWYoIWUpdGhyb3cgbmV3IFR5cGVFcnJvcihcImVudGl0eSBjYW5ub3QgYmUgdW5kZWZpbmVkIG9yIG51bGxcIik7ZS5oYW5kbGV8fChlLmhhbmRsZT1yKyspfXJldHVybiBmdW5jdGlvbigpe2ZvcihsPW8ubmV4dCgpOyFvLmlzRU9GKCk7KWlmKDA9PT1sLmNvZGUmJlwiU0VDVElPTlwiPT09bC52YWx1ZSl7aWYobD1vLm5leHQoKSwyIT09bC5jb2RlKXtjb25zb2xlLmVycm9yKFwiVW5leHBlY3RlZCBjb2RlICVzIGFmdGVyIDA6U0VDVElPTlwiLEQobCkpLGw9by5uZXh0KCk7Y29udGludWV9XCJIRUFERVJcIj09PWwudmFsdWU/KE8oKS5kZWJ1ZyhcIj4gSEVBREVSXCIpLHQuaGVhZGVyPWkoKSxPKCkuZGVidWcoXCI8XCIpKTpcIkJMT0NLU1wiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBCTE9DS1NcIiksdC5ibG9ja3M9dSgpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiRU5USVRJRVNcIj09PWwudmFsdWU/KE8oKS5kZWJ1ZyhcIj4gRU5USVRJRVNcIiksdC5lbnRpdGllcz1rKCExKSxPKCkuZGVidWcoXCI8XCIpKTpcIlRBQkxFU1wiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBUQUJMRVNcIiksdC50YWJsZXM9digpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiRU9GXCI9PT1sLnZhbHVlP08oKS5kZWJ1ZyhcIkVPRlwiKTpPKCkud2FybihcIlNraXBwaW5nIHNlY3Rpb24gJyVzJ1wiLGwudmFsdWUpfWVsc2UgbD1vLm5leHQoKX0oKSx0fX1mdW5jdGlvbiBMKGUsYSx0KXtyZXR1cm4gZS5jb2RlPT09YSYmZS52YWx1ZT09PXR9ZnVuY3Rpb24gUyhlKXtPKCkuZGVidWcoXCJ1bmhhbmRsZWQgZ3JvdXAgXCIrRChlKSl9ZnVuY3Rpb24gRChlKXtyZXR1cm4gZS5jb2RlK1wiOlwiK2UudmFsdWV9fSkoKSxyLkR4ZlBhcnNlcn0pKCl9KSk7IiwgImltcG9ydCB7IGFwcCwgQnJvd3NlcldpbmRvdywgZGlhbG9nLCBpcGNNYWluIH0gZnJvbSBcImVsZWN0cm9uXCI7XG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCI7XG5pbXBvcnQgZnMgZnJvbSBcIm5vZGU6ZnNcIjtcbmltcG9ydCB7IGFuYWx5emVEcmF3aW5nLCBsaXN0TW9kZWxzIH0gZnJvbSBcIi4vemVuXCI7XG5pbXBvcnQgeyBhbmFseXplRHhmIH0gZnJvbSBcIi4uL3NyYy9jb3JlL2R4ZlwiO1xuaW1wb3J0IHtcbiAgY3JlYXRlU2NoZW1hLFxuICBnZXRTZXR0aW5ncyxcbiAgc2F2ZVNldHRpbmdzLFxuICBsaXN0SGlzdG9yeSxcbiAgc2F2ZUNhbGN1bGF0aW9uLFxuICB1cGRhdGVDYWxjdWxhdGlvbixcbiAgZGVsZXRlQ2FsY3VsYXRpb24sXG4gIHR5cGUgRGIsXG59IGZyb20gXCIuLi9zcmMvY29yZS9zdG9yZVwiO1xuXG5jb25zdCBpc0RldiA9ICEhcHJvY2Vzcy5lbnYuVklURV9ERVY7XG5cbmxldCBkYjogRGIgfCBudWxsID0gbnVsbDtcbmxldCB3aW46IEJyb3dzZXJXaW5kb3cgfCBudWxsID0gbnVsbDtcblxuZnVuY3Rpb24gb3BlbkRiKCk6IERiIHtcbiAgaWYgKGRiKSByZXR1cm4gZGI7XG4gIGRiID0gcGF0aC5qb2luKGFwcC5nZXRQYXRoKFwidXNlckRhdGFcIiksIFwicmFzY2hldC5qc29uXCIpO1xuICBjcmVhdGVTY2hlbWEoZGIpO1xuICByZXR1cm4gZGI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlcklwYygpOiB2b2lkIHtcbiAgaXBjTWFpbi5oYW5kbGUoXCJzZXR0aW5nczpnZXRcIiwgKCkgPT4gZ2V0U2V0dGluZ3Mob3BlbkRiKCksIHsgbWFza0tleTogdHJ1ZSB9KSk7XG4gIGlwY01haW4uaGFuZGxlKFwic2V0dGluZ3M6c2V0XCIsIChfZSwgcykgPT4ge1xuICAgIHNhdmVTZXR0aW5ncyhvcGVuRGIoKSwgcyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6bGlzdFwiLCAoKSA9PiBsaXN0SGlzdG9yeShvcGVuRGIoKSkpO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6c2F2ZVwiLCAoX2UsIGMpID0+IHtcbiAgICBzYXZlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OnVwZGF0ZVwiLCAoX2UsIGMpID0+IHtcbiAgICB1cGRhdGVDYWxjdWxhdGlvbihvcGVuRGIoKSwgYyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6ZGVsZXRlXCIsIChfZSwgaWQpID0+IHtcbiAgICBkZWxldGVDYWxjdWxhdGlvbihvcGVuRGIoKSwgaWQpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJhaTptb2RlbHNcIiwgYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IGtleSA9IGdldFNldHRpbmdzKG9wZW5EYigpKS5hcGlLZXk7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiB7IG1vZGVsczogYXdhaXQgbGlzdE1vZGVscyhrZXkpLCBlcnJvcjogbnVsbCB9O1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgcmV0dXJuIHsgbW9kZWxzOiBbXSwgZXJyb3I6IChlcnIgYXMgRXJyb3IpLm1lc3NhZ2UgfTtcbiAgICB9XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImFpOmFuYWx5emVcIiwgYXN5bmMgKF9lLCBwYXlsb2FkOiB7IGltYWdlczogc3RyaW5nW10gfSkgPT4ge1xuICAgIGNvbnN0IHMgPSBnZXRTZXR0aW5ncyhvcGVuRGIoKSk7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBhbmFseXplRHJhd2luZyh7XG4gICAgICAgIGtleTogcy5hcGlLZXksXG4gICAgICAgIG1vZGVsOiBzLm1vZGVsLFxuICAgICAgICBpbWFnZXM6IHBheWxvYWQuaW1hZ2VzLFxuICAgICAgfSk7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoKGVyciBhcyBFcnJvcikubWVzc2FnZSk7XG4gICAgfVxuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJkeGY6bWV0cmljc1wiLCAoX2UsIHRleHQ6IHN0cmluZykgPT4ge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYW5hbHl6ZUR4Zih0ZXh0KTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcigoZXJyIGFzIEVycm9yKS5tZXNzYWdlKTtcbiAgICB9XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImV4cG9ydDpwZGZcIiwgYXN5bmMgKF9lLCBwYXlsb2FkOiB7IGh0bWw6IHN0cmluZzsgc3VnZ2VzdGVkTmFtZTogc3RyaW5nIH0pID0+IHtcbiAgICBpZiAoIXdpbikgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDFFXHUwNDNBXHUwNDNEXHUwNDNFIFx1MDQzRFx1MDQzNSBcdTA0M0VcdTA0NDJcdTA0M0FcdTA0NDBcdTA0NEJcdTA0NDJcdTA0M0VcIik7XG4gICAgY29uc3Qgc2FmZSA9IHBheWxvYWQuc3VnZ2VzdGVkTmFtZS5yZXBsYWNlKC9bXFxcXC86Kj9cIjw+fF0vZywgXCIgXCIpLnRyaW0oKSB8fCBcIlx1MDQyMFx1MDQzMFx1MDQ0MVx1MDQ0N1x1MDQ1MVx1MDQ0Mi5wZGZcIjtcbiAgICBjb25zdCB7IGNhbmNlbGVkLCBmaWxlUGF0aCB9ID0gYXdhaXQgZGlhbG9nLnNob3dTYXZlRGlhbG9nKHdpbiwge1xuICAgICAgZGVmYXVsdFBhdGg6IHBhdGguam9pbihhcHAuZ2V0UGF0aChcImRvY3VtZW50c1wiKSwgYCR7c2FmZX0ucGRmYCksXG4gICAgICBmaWx0ZXJzOiBbeyBuYW1lOiBcIlBERlwiLCBleHRlbnNpb25zOiBbXCJwZGZcIl0gfV0sXG4gICAgfSk7XG4gICAgaWYgKGNhbmNlbGVkIHx8ICFmaWxlUGF0aCkgcmV0dXJuIHsgcGF0aDogbnVsbCB9O1xuICAgIGNvbnN0IHBkZldpbiA9IG5ldyBCcm93c2VyV2luZG93KHtcbiAgICAgIHNob3c6IGZhbHNlLFxuICAgICAgd2ViUHJlZmVyZW5jZXM6IHsgb2Zmc2NyZWVuOiB0cnVlIH0sXG4gICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHBkZldpbi5sb2FkVVJMKFxuICAgICAgICBgZGF0YTp0ZXh0L2h0bWw7Y2hhcnNldD11dGYtOCwke2VuY29kZVVSSUNvbXBvbmVudChwYXlsb2FkLmh0bWwpfWAsXG4gICAgICApO1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgcGRmV2luLndlYkNvbnRlbnRzLnByaW50VG9QREYoeyBwcmludEJhY2tncm91bmQ6IHRydWUsIHBhZ2VTaXplOiBcIkE0XCIgfSk7XG4gICAgICBmcy53cml0ZUZpbGVTeW5jKGZpbGVQYXRoLCBCdWZmZXIuZnJvbShyZXMpKTtcbiAgICAgIHJldHVybiB7IHBhdGg6IGZpbGVQYXRoIH07XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIHBkZldpbi5kZXN0cm95KCk7XG4gICAgfVxuICB9KTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlV2luZG93KCkge1xuICB3aW4gPSBuZXcgQnJvd3NlcldpbmRvdyh7XG4gICAgd2lkdGg6IDEyODAsXG4gICAgaGVpZ2h0OiA4MDAsXG4gICAgbWluV2lkdGg6IDEwMDAsXG4gICAgbWluSGVpZ2h0OiA2NDAsXG4gICAgYmFja2dyb3VuZENvbG9yOiBcIiMxNzIzMUVcIixcbiAgICBhdXRvSGlkZU1lbnVCYXI6IHRydWUsXG4gICAgd2ViUHJlZmVyZW5jZXM6IHtcbiAgICAgIHByZWxvYWQ6IHBhdGguam9pbihfX2Rpcm5hbWUsIFwicHJlbG9hZC5janNcIiksXG4gICAgICBjb250ZXh0SXNvbGF0aW9uOiB0cnVlLFxuICAgICAgbm9kZUludGVncmF0aW9uOiBmYWxzZSxcbiAgICB9LFxuICB9KTtcblxuICBpZiAoaXNEZXYpIHtcbiAgICB3aW4ubG9hZFVSTChcImh0dHA6Ly9sb2NhbGhvc3Q6NTE3M1wiKTtcbiAgICB3aW4ud2ViQ29udGVudHMub3BlbkRldlRvb2xzKHsgbW9kZTogXCJkZXRhY2hcIiB9KTtcbiAgfSBlbHNlIHtcbiAgICB3aW4ubG9hZEZpbGUocGF0aC5qb2luKF9fZGlybmFtZSwgXCIuLlwiLCBcImRpc3RcIiwgXCJpbmRleC5odG1sXCIpKTtcbiAgfVxufVxuXG5hcHAud2hlblJlYWR5KCkudGhlbigoKSA9PiB7XG4gIHJlZ2lzdGVySXBjKCk7XG4gIGNyZWF0ZVdpbmRvdygpO1xuICBhcHAub24oXCJhY3RpdmF0ZVwiLCAoKSA9PiB7XG4gICAgaWYgKEJyb3dzZXJXaW5kb3cuZ2V0QWxsV2luZG93cygpLmxlbmd0aCA9PT0gMCkgY3JlYXRlV2luZG93KCk7XG4gIH0pO1xufSk7XG5cbmFwcC5vbihcIndpbmRvdy1hbGwtY2xvc2VkXCIsICgpID0+IHtcbiAgaWYgKHByb2Nlc3MucGxhdGZvcm0gIT09IFwiZGFyd2luXCIpIGFwcC5xdWl0KCk7XG59KTtcbiIsICJpbXBvcnQgdHlwZSB7IERyYXdpbmdEYXRhIH0gZnJvbSBcIi4uL3NyYy9jb3JlL3R5cGVzXCI7XG5cbmNvbnN0IEJBU0VfVVJMID0gXCJodHRwczovL29wZW5jb2RlLmFpL3plbi9nby92MVwiO1xuY29uc3QgU0VTU0lPTl9JRCA9IFwicmFzY2hldC1hcHBcIjtcblxuZnVuY3Rpb24gaGVhZGVycyhrZXk6IHN0cmluZyk6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4ge1xuICByZXR1cm4ge1xuICAgIEF1dGhvcml6YXRpb246IGBCZWFyZXIgJHtrZXl9YCxcbiAgICBcIngtb3BlbmNvZGUtc2Vzc2lvblwiOiBTRVNTSU9OX0lELFxuICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBjYWxsPFQ+KHVybDogc3RyaW5nLCBpbml0OiBSZXF1ZXN0SW5pdCwgcmV0cmllcyA9IDEpOiBQcm9taXNlPFQ+IHtcbiAgbGV0IHJlczogUmVzcG9uc2U7XG4gIGZvciAobGV0IGF0dGVtcHQgPSAwOyA7IGF0dGVtcHQrKykge1xuICAgIHRyeSB7XG4gICAgICByZXMgPSBhd2FpdCBmZXRjaCh1cmwsIGluaXQpO1xuICAgICAgYnJlYWs7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICBjb25zdCBlID0gZXJyIGFzIEVycm9yO1xuICAgICAgaWYgKGUubmFtZSA9PT0gXCJUaW1lb3V0RXJyb3JcIiB8fCBlLm5hbWUgPT09IFwiQWJvcnRFcnJvclwiKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIlx1MDQxRFx1MDQzNSBcdTA0MzRcdTA0M0VcdTA0MzZcdTA0MzRcdTA0MzBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NEMgXHUwNDNFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDMwIFx1MDQxOFx1MDQxOCAoXHUwNDQyXHUwNDMwXHUwNDM5XHUwNDNDXHUwNDMwXHUwNDQzXHUwNDQyIDIgXHUwNDNDXHUwNDM4XHUwNDNEKS4gXHUwNDFGXHUwNDNFXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMxXHUwNDQzXHUwNDM5XHUwNDQyXHUwNDM1IFx1MDQzNVx1MDQ0OVx1MDQ1MSBcdTA0NDBcdTA0MzBcdTA0MzcuXCIpO1xuICAgICAgfVxuICAgICAgaWYgKGF0dGVtcHQgPCByZXRyaWVzKSBjb250aW51ZTsgLy8gXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMyXHUwNDRCXHUwNDM5IFx1MDQ0MVx1MDQzNVx1MDQ0Mlx1MDQzNVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0NDFcdTA0MzFcdTA0M0VcdTA0MzkgXHUyMDE0IFx1MDQzRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQ0Rlx1MDQzNVx1MDQzQ1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDFEXHUwNDM1XHUwNDQyIFx1MDQzRlx1MDQzRVx1MDQzNFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0EgXHUwNDQxXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQzIFx1MDQxOFx1MDQxOC4gXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRDXHUwNDQyXHUwNDM1IFx1MDQzOFx1MDQzRFx1MDQ0Mlx1MDQzNVx1MDQ0MFx1MDQzRFx1MDQzNVx1MDQ0Mi5cIik7XG4gICAgfVxuICB9XG4gIGlmICghcmVzLm9rKSB7XG4gICAgbGV0IGRldGFpbCA9IFwiXCI7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGJvZHkgPSBhd2FpdCByZXMudGV4dCgpO1xuICAgICAgZGV0YWlsID0gYm9keS5zbGljZSgwLCAxMjApO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLyogXHUwNDQyXHUwNDM1XHUwNDNCXHUwNDNFIFx1MDQzRFx1MDQzNVx1MDQzNFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0M1x1MDQzRlx1MDQzRFx1MDQzRSAqL1xuICAgIH1cbiAgICBjb25zdCBoaW50ID1cbiAgICAgIHJlcy5zdGF0dXMgPT09IDQwMSB8fCByZXMuc3RhdHVzID09PSA0MDNcbiAgICAgICAgPyBcIlx1MDQxRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0Q1x1MDQ0Mlx1MDQzNSwgXHUwNDQ3XHUwNDQyXHUwNDNFIFx1MDQzQVx1MDQzQlx1MDQ0RVx1MDQ0NyBcdTA0MzJcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzVcdTA0M0QgXHUwNDQ2XHUwNDM1XHUwNDNCXHUwNDM4XHUwNDNBXHUwNDNFXHUwNDNDIChcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzhcdTA0M0RcdTA0MzBcdTA0MzVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDQxIG9jX3NrXykuXCJcbiAgICAgICAgOiBcIlx1MDQxRlx1MDQzRVx1MDQzMlx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQ0Mlx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDJcdTA0M0FcdTA0NDMgXHUwNDNGXHUwNDNFXHUwNDM3XHUwNDM2XHUwNDM1LlwiO1xuICAgIHRocm93IG5ldyBFcnJvcihgXHUwNDFFXHUwNDQ4XHUwNDM4XHUwNDMxXHUwNDNBXHUwNDMwIFx1MDQ0MVx1MDQzNVx1MDQ0MFx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQzMCBcdTA0MThcdTA0MTggKEhUVFAgJHtyZXMuc3RhdHVzfSkuICR7aGludH0gJHtkZXRhaWx9YC50cmltKCkpO1xuICB9XG4gIHJldHVybiAoYXdhaXQgcmVzLmpzb24oKSkgYXMgVDtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxpc3RNb2RlbHMoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHsgaWQ6IHN0cmluZzsgbmFtZTogc3RyaW5nIH1bXT4ge1xuICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbDx7IGRhdGE6IHsgaWQ6IHN0cmluZzsgbmFtZT86IHN0cmluZyB9W10gfT4oYCR7QkFTRV9VUkx9L21vZGVsc2AsIHtcbiAgICBoZWFkZXJzOiBoZWFkZXJzKGtleSksXG4gIH0pO1xuICByZXR1cm4gKGRhdGEuZGF0YSA/PyBbXSkubWFwKChtKSA9PiAoeyBpZDogbS5pZCwgbmFtZTogbS5uYW1lID8/IG0uaWQgfSkpO1xufVxuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDMwXHUwNDRGIFx1MDQzMlx1MDQzMFx1MDQzQlx1MDQzOFx1MDQzNFx1MDQzMFx1MDQ0Nlx1MDQzOFx1MDQ0RiBcdTA0M0VcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDJcdTA0MzAgXHUwNDE4XHUwNDE4IFx1MjE5MiBEcmF3aW5nRGF0YSB8IG51bGwgKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZURyYXdpbmdEYXRhKHJhdzogc3RyaW5nKTogRHJhd2luZ0RhdGEgfCBudWxsIHtcbiAgY29uc3QgbWF0Y2ggPSByYXcubWF0Y2goL1xce1tcXHNcXFNdKlxcfS8pO1xuICBpZiAoIW1hdGNoKSByZXR1cm4gbnVsbDtcbiAgbGV0IG9iajogdW5rbm93bjtcbiAgdHJ5IHtcbiAgICBvYmogPSBKU09OLnBhcnNlKG1hdGNoWzBdKTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbiAgaWYgKHR5cGVvZiBvYmogIT09IFwib2JqZWN0XCIgfHwgb2JqID09PSBudWxsKSByZXR1cm4gbnVsbDtcbiAgY29uc3QgbyA9IG9iaiBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgY29uc3QgYmVuZHMgPSB0eXBlb2Ygby5iZW5kcyA9PT0gXCJudW1iZXJcIiAmJiBvLmJlbmRzID49IDAgPyBNYXRoLnJvdW5kKG8uYmVuZHMpIDogbnVsbDtcbiAgaWYgKGJlbmRzID09PSBudWxsKSByZXR1cm4gbnVsbDtcbiAgY29uc3Qgd2VsZHM6IHsgbGVuZ3RoTTogbnVtYmVyOyBsZWdNbTogbnVtYmVyIH1bXSA9IFtdO1xuICBpZiAoQXJyYXkuaXNBcnJheShvLndlbGRzKSkge1xuICAgIGZvciAoY29uc3QgdyBvZiBvLndlbGRzIGFzIHVua25vd25bXSkge1xuICAgICAgY29uc3QgcmVjID0gdyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IG51bGw7XG4gICAgICBpZiAoXG4gICAgICAgIHR5cGVvZiByZWMgPT09IFwib2JqZWN0XCIgJiZcbiAgICAgICAgcmVjICE9PSBudWxsICYmXG4gICAgICAgIHR5cGVvZiByZWMubGVuZ3RoTSA9PT0gXCJudW1iZXJcIiAmJlxuICAgICAgICByZWMubGVuZ3RoTSA+IDAgJiZcbiAgICAgICAgdHlwZW9mIHJlYy5sZWdNbSA9PT0gXCJudW1iZXJcIiAmJlxuICAgICAgICByZWMubGVnTW0gPiAwXG4gICAgICApIHtcbiAgICAgICAgd2VsZHMucHVzaCh7IGxlbmd0aE06IHJlYy5sZW5ndGhNIGFzIG51bWJlciwgbGVnTW06IHJlYy5sZWdNbSBhcyBudW1iZXIgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiB7IGJlbmRzLCB3ZWxkcyB9O1xufVxuXG5jb25zdCBQUk9NUFQgPSBgXHUwNDIyXHUwNDRCIFx1MjAxNCBcdTA0M0VcdTA0M0ZcdTA0NEJcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDQyXHUwNDM1XHUwNDQ1XHUwNDNEXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDMzLVx1MDQ0MFx1MDQzMFx1MDQ0MVx1MDQ0N1x1MDQ1MVx1MDQ0Mlx1MDQ0N1x1MDQzOFx1MDQzQS4gXHUwNDFGXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDM0IFx1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQzRVx1MDQzOSBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQzOFx1MDQzNyBcdTA0M0JcdTA0MzhcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDMwIChcdTA0MzJcdTA0M0VcdTA0MzdcdTA0M0NcdTA0M0VcdTA0MzZcdTA0M0RcdTA0M0UsIFx1MDQ0MVx1MDQzMVx1MDQzRVx1MDQ0MFx1MDQzRVx1MDQ0N1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYgXHUwNDQxIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQ0MFx1MDQ0Mlx1MDQzQVx1MDQzRVx1MDQzOSBcdTA0MzggXHUwNDQxXHUwNDM1XHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM1XHUwNDNDKS4gXHUwNDFEXHUwNDMwXHUwNDM5XHUwNDM0XHUwNDM4IFx1MDQzRFx1MDQzMCBcdTA0M0RcdTA0NTFcdTA0M0M6XG5cbjEuIFx1MDQxQlx1MDQxOFx1MDQxRFx1MDQxOFx1MDQxOCBcdTA0MTNcdTA0MThcdTA0MTFcdTA0MTAgXHUyMDE0IFx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRSBcdTA0NDBcdTA0MzBcdTA0MzcgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDIFx1MDQ0MVx1MDQzRVx1MDQzM1x1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQzMDpcbiAgIFx1MjAyMiBcdTA0MURcdTA0MzAgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMyXHUwNDUxXHUwNDQwXHUwNDQyXHUwNDNBXHUwNDM1IChcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDM3XHUwNDMwXHUwNDMzXHUwNDNFXHUwNDQyXHUwNDNFXHUwNDMyXHUwNDNBXHUwNDMwKSBcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzggXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwIFx1MjAxNCBcdTA0M0ZcdTA0NDBcdTA0NEZcdTA0M0NcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDMwXHUwNDQwXHUwNDMwXHUwNDNCXHUwNDNCXHUwNDM1XHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDLCBcdTA0NDdcdTA0MzBcdTA0NDFcdTA0NDJcdTA0M0UgXHUwNDQxXHUwNDNFIFx1MDQ0OFx1MDQ0Mlx1MDQ0MFx1MDQzOFx1MDQ0NVx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzOSBcdTA0M0VcdTA0NDFcdTA0MzVcdTA0MzJcdTA0M0VcdTA0MzkuXG4gICBcdTIwMjIgXHUwNDEyIFx1MDQ0MVx1MDQzNVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOC9cdTA0NDBcdTA0MzBcdTA0MzdcdTA0NDBcdTA0MzVcdTA0MzdcdTA0MzUgXHUwNDM4XHUwNDM3XHUwNDNFXHUwNDMzXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0NEJcdTA0MzkgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQyIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQzMCBcdTA0NDEgXHUwNDQwXHUwNDMwXHUwNDM0XHUwNDM4XHUwNDQzXHUwNDQxXHUwNDNFXHUwNDNDIChSNSw1LCBSMiBcdTA0MzggXHUwNDQyLlx1MDQzRi4pIFx1MjAxNCBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDFFXHUwNDE0XHUwNDE4XHUwNDFEIFx1MDQzM1x1MDQzOFx1MDQzMS5cbiAgIFx1MjAyMiBcdTA0MThcdTA0MzdcdTA0M0VcdTA0MzNcdTA0M0RcdTA0NDNcdTA0NDJcdTA0NEJcdTA0MzkgXHUwNDFGLSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDI4LVx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDRcdTA0MzhcdTA0M0JcdTA0NEMgPSAyIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMC4gXHUwNDIzXHUwNDMzXHUwNDNFXHUwNDNCXHUwNDNFXHUwNDNBIFx1MDQxMy1cdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0RcdTA0NEJcdTA0MzkgPSAxIFx1MDQzM1x1MDQzOFx1MDQzMS5cbiAgIFx1MDQyMVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzOSBcdTA0MzBcdTA0M0FcdTA0M0FcdTA0NDNcdTA0NDBcdTA0MzBcdTA0NDJcdTA0M0RcdTA0M0UgXHUwNDNGXHUwNDNFIFx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzQyBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0MzBcdTA0M0MgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDM1XHUwNDM2XHUwNDMwLlxuXG4yLiBcdTA0MjFcdTA0MTJcdTA0MTBcdTA0MjBcdTA0MURcdTA0MkJcdTA0MTUgXHUwNDI4XHUwNDEyXHUwNDJCIFx1MjAxNCBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQ0OFx1MDQzMlx1MDQzMCBcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzAgXHUwNDMyIFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQzMFx1MDQ0NSBcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MDQzMiBcdTA0M0NcdTA0M0M6XG4gICBcdTIwMjIgXHUwNDFFXHUwNDMxXHUwNDNFXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzU6IFx1MDQyMjEvXHUwNDIyMy9cdTA0MjM0IFx1MDQ0MSBcdTA0MzJcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDFcdTA0M0FcdTA0M0VcdTA0MzksIFx1MDBBQlx1MjExNjFcdTAwQkIsIFx1MDBBQlx1MDQyMVx1MDQzMlx1MDQzMFx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0NDhcdTA0MzJcdTA0NEIgXHUwNDNGXHUwNDNFIFx1MDQxM1x1MDQxRVx1MDQyMVx1MDQyMiAxNDc3MS03Nlx1MDBCQi5cbiAgIFx1MjAyMiBcdTA0MUFcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUyMDE0IFx1MDQ0Nlx1MDQzOFx1MDQ0NFx1MDQ0MFx1MDQzMCBcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzUgXHUwMEFCXHUwNDFBXHUwMEJCIChcdTA0MUEzLCBcdTA0MUE0LCBcdTA0MUE1KSBcdTA0MzhcdTA0M0JcdTA0MzggXHUwNDQyXHUwNDM1XHUwNDNBXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNDIFx1MDBBQlx1MDQzQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MiA0XHUwMEJCLiBcdTA0MTVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIFx1MDQzRFx1MDQzOFx1MDQzM1x1MDQzNFx1MDQzNSBcdTA0M0RcdTA0MzUgXHUwNDQzXHUwNDNBXHUwNDMwXHUwNDM3XHUwNDMwXHUwNDNEIFx1MjAxNCBcdTA0M0ZcdTA0NDBcdTA0MzhcdTA0M0NcdTA0MzggNC5cbiAgIFx1MjAyMiBcdTA0MTRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0NDMgXHUwNDQ4XHUwNDMyXHUwNDMwIFx1MDQzMVx1MDQzNVx1MDQ0MFx1MDQzOCBcdTA0MzhcdTA0MzcgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNDXHUwNDM1XHUwNDQwXHUwNDNFXHUwNDMyIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0M0ZcdTA0M0UgXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDM1IFx1MDQzQVx1MDQ0MFx1MDQzRVx1MDQzQ1x1MDQzQVx1MDQzOC5cblxuXHUwNDFFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQyXHUwNDRDIFx1MDQyMVx1MDQyMlx1MDQyMFx1MDQxRVx1MDQxM1x1MDQxRSBcdTA0M0VcdTA0MzRcdTA0M0RcdTA0MzhcdTA0M0MgSlNPTi1cdTA0M0VcdTA0MzFcdTA0NEFcdTA0MzVcdTA0M0FcdTA0NDJcdTA0M0VcdTA0M0MgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzRlx1MDQzRVx1MDQ0Rlx1MDQ0MVx1MDQzRFx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOTpcbntcImJlbmRzXCI6IDxcdTA0NDdcdTA0MzhcdTA0NDFcdTA0M0JcdTA0M0U+LCBcIndlbGRzXCI6IFt7XCJsZW5ndGhNXCI6IDxcdTA0M0NcdTA0MzVcdTA0NDJcdTA0NDBcdTA0NEI+LCBcImxlZ01tXCI6IDxcdTA0M0NcdTA0M0M+fV19XG5cdTA0MTRcdTA0NDBcdTA0M0VcdTA0MzFcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDM3XHUwNDNEXHUwNDMwXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MjAxNCBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzcgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDQzLiBcdTA0MTVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDQ4XHUwNDMyXHUwNDNFXHUwNDMyIFx1MDQzRFx1MDQzNVx1MDQ0MiBcdTIwMTQgXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQzRlx1MDQzOFx1MDQ0MVx1MDQzRVx1MDQzQTsgXHUwNDM1XHUwNDQxXHUwNDNCXHUwNDM4IFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDFcdTA0M0FcdTA0MzBcdTA0NEYgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzRVx1MDQzMiBcdTIwMTQgYmVuZHM6IDAuYDtcblxuZnVuY3Rpb24gY2hhdEJvZHkobW9kZWw6IHN0cmluZywgaW1hZ2VzOiBzdHJpbmdbXSwgcmV0cnlOb3RlOiBzdHJpbmcpIHtcbiAgcmV0dXJuIHtcbiAgICBtb2RlbCxcbiAgICB0ZW1wZXJhdHVyZTogMCxcbiAgICBtZXNzYWdlczogW1xuICAgICAge1xuICAgICAgICByb2xlOiBcInVzZXJcIixcbiAgICAgICAgY29udGVudDogW1xuICAgICAgICAgIHsgdHlwZTogXCJ0ZXh0XCIsIHRleHQ6IFBST01QVCArIHJldHJ5Tm90ZSB9LFxuICAgICAgICAgIC4uLmltYWdlcy5tYXAoKHVybCkgPT4gKHsgdHlwZTogXCJpbWFnZV91cmxcIiwgaW1hZ2VfdXJsOiB7IHVybCB9IH0pKSxcbiAgICAgICAgXSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfTtcbn1cblxuaW50ZXJmYWNlIEFuYWx5emVBcmdzIHtcbiAga2V5OiBzdHJpbmc7XG4gIG1vZGVsOiBzdHJpbmc7XG4gIC8qKiBkYXRhOlVSTCBcdTA0MzhcdTA0MzdcdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0MzZcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDQ2IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQzNVx1MDQzNlx1MDQzMCAoUE5HL0pQRUcpLCBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzUgXHUwNDMyIFx1MDQ0MFx1MDQzNVx1MDQzRFx1MDQzNFx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MFx1MDQzNSBcdTA0MzhcdTA0MzcgUERGICovXG4gIGltYWdlczogc3RyaW5nW107XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhbmFseXplRHJhd2luZyhhcmdzOiBBbmFseXplQXJncyk6IFByb21pc2U8RHJhd2luZ0RhdGE+IHtcbiAgY29uc3QgeyBrZXksIG1vZGVsLCBpbWFnZXMgfSA9IGFyZ3M7XG4gIGNvbnN0IGFzayA9IChyZXRyeU5vdGUgPSBcIlwiKSA9PlxuICAgIGNhbGw8eyBjaG9pY2VzOiB7IG1lc3NhZ2U6IHsgY29udGVudDogc3RyaW5nIH0gfVtdIH0+KGAke0JBU0VfVVJMfS9jaGF0L2NvbXBsZXRpb25zYCwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IGhlYWRlcnMoa2V5KSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KGNoYXRCb2R5KG1vZGVsLCBpbWFnZXMsIHJldHJ5Tm90ZSkpLFxuICAgICAgc2lnbmFsOiBBYm9ydFNpZ25hbC50aW1lb3V0KDEyMF8wMDApLFxuICAgIH0pO1xuXG4gIGNvbnN0IHJlYWQgPSAoZGF0YTogeyBjaG9pY2VzOiB7IG1lc3NhZ2U6IHsgY29udGVudDogc3RyaW5nIH0gfVtdIH0pID0+IHtcbiAgICBjb25zdCByYXcgPSBkYXRhLmNob2ljZXM/LlswXT8ubWVzc2FnZT8uY29udGVudCA/PyBcIlwiO1xuICAgIHJldHVybiBwYXJzZURyYXdpbmdEYXRhKHJhdyk7XG4gIH07XG5cbiAgbGV0IHBhcnNlZCA9IHJlYWQoYXdhaXQgYXNrKCkpO1xuICAvLyBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0NDFcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDEgXHUwNDNGXHUwNDQwXHUwNDM4IFx1MDQzRlx1MDQ0M1x1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzQyBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0NDNcdTA0M0JcdTA0NENcdTA0NDJcdTA0MzBcdTA0NDJcdTA0MzU6IFx1MDQzQ1x1MDQzRVx1MDQzNFx1MDQzNVx1MDQzQlx1MDQ0QyBcdTA0M0NcdTA0M0VcdTA0MzNcdTA0M0JcdTA0MzAgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDQyXHUwNDRDIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQ0Qi9cdTA0NDhcdTA0MzJcdTA0NEJcbiAgaWYgKHBhcnNlZCAmJiBwYXJzZWQuYmVuZHMgPT09IDAgJiYgcGFyc2VkLndlbGRzLmxlbmd0aCA9PT0gMCkge1xuICAgIHBhcnNlZCA9IHJlYWQoYXdhaXQgYXNrKFwiXFxuXFxuXHUwNDEyXHUwNDFEXHUwNDE4XHUwNDFDXHUwNDEwXHUwNDFEXHUwNDE4XHUwNDE1OiBcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NEMgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDUxXHUwNDM2IFx1MDQzNVx1MDQ0OVx1MDQ1MSBcdTA0NDBcdTA0MzBcdTA0MzcuIFx1MDQxRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMgXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQzNVx1MDQzNFx1MDQzOFx1MDQzRFx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0MzAgXHUwNDM4IFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0NDhcdTA0MzJcdTA0M0VcdTA0MzIgXHUyMDE0IFx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzQVx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0Qy4gXHUwNDE4XHUwNDQ5XHUwNDM4IFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0MzAgXHUwNDNEXHUwNDMwIFx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzMlx1MDQ1MVx1MDQ0MFx1MDQ0Mlx1MDQzQVx1MDQzNSBcdTA0MzggXHUwNDMyIFx1MDQ0MVx1MDQzNVx1MDQ0N1x1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOC5cIikpO1xuICB9XG4gIGlmICghcGFyc2VkKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDE4XHUwNDE4IFx1MDQzRFx1MDQzNSBcdTA0NDFcdTA0M0NcdTA0M0VcdTA0MzMgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDQyXHUwNDRDIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQ1MVx1MDQzNi4gXHUwNDEyXHUwNDMyXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQ0QiBcdTA0MzggXHUwNDQ4XHUwNDMyXHUwNDRCIFx1MDQzMlx1MDQ0MFx1MDQ0M1x1MDQ0N1x1MDQzRFx1MDQ0M1x1MDQ0RS5cIik7XG4gIH1cbiAgcmV0dXJuIHBhcnNlZDtcbn1cbiIsICJpbXBvcnQgRHhmUGFyc2VyIGZyb20gXCJkeGYtcGFyc2VyXCI7XG5pbXBvcnQgdHlwZSB7IER4Zkdlb21ldHJ5IH0gZnJvbSBcIi4vdHlwZXNcIjtcblxuaW50ZXJmYWNlIFNlZyB7XG4gIHgxOiBudW1iZXI7XG4gIHkxOiBudW1iZXI7XG4gIHgyOiBudW1iZXI7XG4gIHkyOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBDaXJjbGUge1xuICBjeDogbnVtYmVyO1xuICBjeTogbnVtYmVyO1xuICByOiBudW1iZXI7XG59XG5cbmNvbnN0IEVQUyA9IDFlLTY7XG5cbmZ1bmN0aW9uIHVuaXRzU2NhbGUoaGVhZGVyOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVuZGVmaW5lZCk6IG51bWJlciB7XG4gIGNvbnN0IHYgPSBoZWFkZXI/LltcIiRJTlNVTklUU1wiXSBhcyBudW1iZXIgfCB1bmRlZmluZWQ7XG4gIC8vIDAvNC9cdTA0M0ZcdTA0M0UgXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFIFx1MjAxNCBcdTA0M0NcdTA0M0M7IDEgXHUyMDE0IFx1MDQzNFx1MDQ0RVx1MDQzOVx1MDQzQywgMiBcdTIwMTQgXHUwNDQ0XHUwNDQzXHUwNDQyLCA1IFx1MjAxNCBcdTA0NDFcdTA0M0MsIDYgXHUyMDE0IFx1MDQzQ1xuICBzd2l0Y2ggKHYpIHtcbiAgICBjYXNlIDE6XG4gICAgICByZXR1cm4gMjUuNDtcbiAgICBjYXNlIDI6XG4gICAgICByZXR1cm4gMzA0Ljg7XG4gICAgY2FzZSA1OlxuICAgICAgcmV0dXJuIDEwO1xuICAgIGNhc2UgNjpcbiAgICAgIHJldHVybiAxMDAwO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gMTtcbiAgfVxufVxuXG4vKiogXHUwNDE3XHUwNDMwXHUwNDNDXHUwNDRCXHUwNDNBXHUwNDMwXHUwNDM1XHUwNDQyIFx1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzOCBcdTA0MzIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDRCIFx1MDQzOCBcdTA0NDFcdTA0NDdcdTA0MzhcdTA0NDJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQ5XHUwNDMwXHUwNDM0XHUwNDRDIFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQzRVx1MDQzM1x1MDQzRSAoXHUwNDQ0XHUwNDNFXHUwNDQwXHUwNDNDXHUwNDQzXHUwNDNCXHUwNDMwIFx1MDQ0OFx1MDQzRFx1MDQ0M1x1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RikuICovXG5mdW5jdGlvbiBjaGFpbkxvb3BzKHNlZ3M6IFNlZ1tdKTogeyBhcmVhOiBudW1iZXI7IHBlcmltZXRlcjogbnVtYmVyOyB3OiBudW1iZXI7IGg6IG51bWJlciB9W10ge1xuICBjb25zdCByZW1haW5pbmcgPSBbLi4uc2Vnc107XG4gIGNvbnN0IGxvb3BzOiB7IGFyZWE6IG51bWJlcjsgcGVyaW1ldGVyOiBudW1iZXI7IHc6IG51bWJlcjsgaDogbnVtYmVyIH1bXSA9IFtdO1xuXG4gIHdoaWxlIChyZW1haW5pbmcubGVuZ3RoID4gMCkge1xuICAgIGNvbnN0IGxvb3A6IFNlZ1tdID0gW3JlbWFpbmluZy5wb3AoKSFdO1xuICAgIGxldCBjbG9zZWQgPSBmYWxzZTtcbiAgICB3aGlsZSAoIWNsb3NlZCAmJiByZW1haW5pbmcubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgdGFpbCA9IGxvb3BbbG9vcC5sZW5ndGggLSAxXS54MjtcbiAgICAgIGNvbnN0IHRhaWxZID0gbG9vcFtsb29wLmxlbmd0aCAtIDFdLnkyO1xuICAgICAgbGV0IGlkeCA9IHJlbWFpbmluZy5maW5kSW5kZXgoXG4gICAgICAgIChzKSA9PlxuICAgICAgICAgIChNYXRoLmFicyhzLngxIC0gdGFpbCkgPCBFUFMgJiYgTWF0aC5hYnMocy55MSAtIHRhaWxZKSA8IEVQUykgfHxcbiAgICAgICAgICAoTWF0aC5hYnMocy54MiAtIHRhaWwpIDwgRVBTICYmIE1hdGguYWJzKHMueTIgLSB0YWlsWSkgPCBFUFMpLFxuICAgICAgKTtcbiAgICAgIGlmIChpZHggPT09IC0xKSBicmVhaztcbiAgICAgIGNvbnN0IHNlZyA9IHJlbWFpbmluZy5zcGxpY2UoaWR4LCAxKVswXTtcbiAgICAgIGlmIChNYXRoLmFicyhzZWcueDIgLSB0YWlsKSA8IEVQUyAmJiBNYXRoLmFicyhzZWcueTIgLSB0YWlsWSkgPCBFUFMpIHtcbiAgICAgICAgbG9vcC5wdXNoKHsgeDE6IHNlZy54MiwgeTE6IHNlZy55MiwgeDI6IHNlZy54MSwgeTI6IHNlZy55MSB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGxvb3AucHVzaChzZWcpO1xuICAgICAgfVxuICAgICAgY29uc3QgaGVhZCA9IGxvb3BbMF0ueDE7XG4gICAgICBjb25zdCBoZWFkWSA9IGxvb3BbMF0ueTE7XG4gICAgICBjb25zdCBsYXN0ID0gbG9vcFtsb29wLmxlbmd0aCAtIDFdO1xuICAgICAgaWYgKE1hdGguYWJzKGxhc3QueDIgLSBoZWFkKSA8IEVQUyAmJiBNYXRoLmFicyhsYXN0LnkyIC0gaGVhZFkpIDwgRVBTKSBjbG9zZWQgPSB0cnVlO1xuICAgIH1cbiAgICBpZiAoIWNsb3NlZCkgY29udGludWU7IC8vIFx1MDQzRFx1MDQzNVx1MDQzN1x1MDQzMFx1MDQzQ1x1MDQzQVx1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0NDNcdTA0NDJcdTA0MzggXHUwNDNEXHUwNDM1IFx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQ0M1x1MDQ0RVx1MDQ0MiBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcblxuICAgIGxldCBhcmVhID0gMDtcbiAgICBsZXQgcGVyaW1ldGVyID0gMDtcbiAgICBsZXQgbWluWCA9IEluZmluaXR5O1xuICAgIGxldCBtaW5ZID0gSW5maW5pdHk7XG4gICAgbGV0IG1heFggPSAtSW5maW5pdHk7XG4gICAgbGV0IG1heFkgPSAtSW5maW5pdHk7XG4gICAgZm9yIChjb25zdCBzIG9mIGxvb3ApIHtcbiAgICAgIGFyZWEgKz0gcy54MSAqIHMueTIgLSBzLngyICogcy55MTtcbiAgICAgIHBlcmltZXRlciArPSBNYXRoLmh5cG90KHMueDIgLSBzLngxLCBzLnkyIC0gcy55MSk7XG4gICAgICBtaW5YID0gTWF0aC5taW4obWluWCwgcy54MSwgcy54Mik7XG4gICAgICBtaW5ZID0gTWF0aC5taW4obWluWSwgcy55MSwgcy55Mik7XG4gICAgICBtYXhYID0gTWF0aC5tYXgobWF4WCwgcy54MSwgcy54Mik7XG4gICAgICBtYXhZID0gTWF0aC5tYXgobWF4WSwgcy55MSwgcy55Mik7XG4gICAgfVxuICAgIGxvb3BzLnB1c2goeyBhcmVhOiBNYXRoLmFicyhhcmVhKSAvIDIsIHBlcmltZXRlciwgdzogbWF4WCAtIG1pblgsIGg6IG1heFkgLSBtaW5ZIH0pO1xuICB9XG4gIHJldHVybiBsb29wcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFuYWx5emVEeGYodGV4dDogc3RyaW5nKTogRHhmR2VvbWV0cnkge1xuICBjb25zdCBwYXJzZXIgPSBuZXcgRHhmUGFyc2VyKCk7XG4gIGxldCBwYXJzZWQ6IHsgZW50aXRpZXM/OiB1bmtub3duW107IGhlYWRlcj86IFJlY29yZDxzdHJpbmcsIHVua25vd24+IH07XG4gIHRyeSB7XG4gICAgcGFyc2VkID0gcGFyc2VyLnBhcnNlU3luYyh0ZXh0KSBhcyB0eXBlb2YgcGFyc2VkO1xuICB9IGNhdGNoIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MURcdTA0MzUgXHUwNDQzXHUwNDM0XHUwNDMwXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDRDIFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQ0QyBEWEYtXHUwNDQ0XHUwNDMwXHUwNDM5XHUwNDNCXCIpO1xuICB9XG4gIGNvbnN0IHNjYWxlID0gdW5pdHNTY2FsZShwYXJzZWQ/LmhlYWRlcik7XG5cbiAgY29uc3Qgc2VnczogU2VnW10gPSBbXTtcbiAgY29uc3QgY2lyY2xlczogQ2lyY2xlW10gPSBbXTtcbiAgY29uc3QgcHJldmlld1NlZ3M6IG51bWJlcltdW10gPSBbXTtcbiAgY29uc3QgYXJjUGllY2VzOiB7IGN4OiBudW1iZXI7IGN5OiBudW1iZXI7IHI6IG51bWJlcjsgc3dlZXA6IG51bWJlcjsgY2hvcmRTdGFydDogbnVtYmVyOyBjaG9yZEVuZDogbnVtYmVyIH1bXSA9IFtdO1xuICBsZXQgbWluWCA9IEluZmluaXR5O1xuICBsZXQgbWluWSA9IEluZmluaXR5O1xuICBsZXQgbWF4WCA9IC1JbmZpbml0eTtcbiAgbGV0IG1heFkgPSAtSW5maW5pdHk7XG4gIGxldCBjdXRNID0gMDtcblxuICBjb25zdCB0cmFjayA9ICh4OiBudW1iZXIsIHk6IG51bWJlcikgPT4ge1xuICAgIGlmICh4IDwgbWluWCkgbWluWCA9IHg7XG4gICAgaWYgKHkgPCBtaW5ZKSBtaW5ZID0geTtcbiAgICBpZiAoeCA+IG1heFgpIG1heFggPSB4O1xuICAgIGlmICh5ID4gbWF4WSkgbWF4WSA9IHk7XG4gIH07XG5cbiAgZm9yIChjb25zdCBlIG9mIChwYXJzZWQ/LmVudGl0aWVzID8/IFtdKSBhcyBSZWNvcmQ8c3RyaW5nLCBuZXZlcj5bXSkge1xuICAgIGNvbnN0IHR5cGUgPSBlLnR5cGUgYXMgc3RyaW5nO1xuICAgIGlmICh0eXBlID09PSBcIkxJTkVcIikge1xuICAgICAgY29uc3QgdiA9IGUgYXMgdW5rbm93biBhcyB7IHZlcnRpY2VzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH1bXSB9O1xuICAgICAgY29uc3QgW2EsIGJdID0gdi52ZXJ0aWNlcyA/PyBbXTtcbiAgICAgIGlmICghYSB8fCAhYikgY29udGludWU7XG4gICAgICBzZWdzLnB1c2goeyB4MTogYS54ICogc2NhbGUsIHkxOiBhLnkgKiBzY2FsZSwgeDI6IGIueCAqIHNjYWxlLCB5MjogYi55ICogc2NhbGUgfSk7XG4gICAgICB0cmFjayhhLnggKiBzY2FsZSwgYS55ICogc2NhbGUpO1xuICAgICAgdHJhY2soYi54ICogc2NhbGUsIGIueSAqIHNjYWxlKTtcbiAgICAgIHByZXZpZXdTZWdzLnB1c2goW2EueCAqIHNjYWxlLCBhLnkgKiBzY2FsZSwgYi54ICogc2NhbGUsIGIueSAqIHNjYWxlXSk7XG4gICAgICBjdXRNICs9IE1hdGguaHlwb3QoKGIueCAtIGEueCkgKiBzY2FsZSwgKGIueSAtIGEueSkgKiBzY2FsZSkgLyAxMDAwO1xuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gXCJDSVJDTEVcIikge1xuICAgICAgY29uc3QgYyA9IGUgYXMgdW5rbm93biBhcyB7IGNlbnRlcjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9OyByYWRpdXM6IG51bWJlciB9O1xuICAgICAgaWYgKCFjPy5jZW50ZXIgfHwgYy5yYWRpdXMgPT0gbnVsbCkgY29udGludWU7XG4gICAgICBjb25zdCByID0gYy5yYWRpdXMgKiBzY2FsZTtcbiAgICAgIGNpcmNsZXMucHVzaCh7IGN4OiBjLmNlbnRlci54ICogc2NhbGUsIGN5OiBjLmNlbnRlci55ICogc2NhbGUsIHIgfSk7XG4gICAgICB0cmFjayhjLmNlbnRlci54ICogc2NhbGUgLSByLCBjLmNlbnRlci55ICogc2NhbGUgLSByKTtcbiAgICAgIHRyYWNrKGMuY2VudGVyLnggKiBzY2FsZSArIHIsIGMuY2VudGVyLnkgKiBzY2FsZSArIHIpO1xuICAgICAgY3V0TSArPSAoMiAqIE1hdGguUEkgKiByKSAvIDEwMDA7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkxXUE9MWUxJTkVcIiB8fCB0eXBlID09PSBcIlBPTFlMSU5FXCIpIHtcbiAgICAgIGNvbnN0IHYgPSBlIGFzIHVua25vd24gYXMgeyB2ZXJ0aWNlczogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W107IHNoYXBlPzogYm9vbGVhbjsgY2xvc2VkPzogYm9vbGVhbiB9O1xuICAgICAgY29uc3QgcHRzID0gKHYudmVydGljZXMgPz8gW10pLm1hcCgocCkgPT4gKHsgeDogcC54ICogc2NhbGUsIHk6IHAueSAqIHNjYWxlIH0pKTtcbiAgICAgIGlmIChwdHMubGVuZ3RoIDwgMikgY29udGludWU7XG4gICAgICBjb25zdCBjbG9zZWRGbGFnID0gdHlwZSA9PT0gXCJMV1BPTFlMSU5FXCIgPyBCb29sZWFuKHYuc2hhcGUpIDogQm9vbGVhbih2LmNsb3NlZCk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHB0cy5sZW5ndGg7IGkrKykge1xuICAgICAgICBjb25zdCBhID0gcHRzW2ldO1xuICAgICAgICBjb25zdCBpc0Nsb3NpbmcgPSBpID09PSBwdHMubGVuZ3RoIC0gMTtcbiAgICAgICAgaWYgKGlzQ2xvc2luZyAmJiAhY2xvc2VkRmxhZykgYnJlYWs7XG4gICAgICAgIGNvbnN0IGIgPSBwdHNbKGkgKyAxKSAlIHB0cy5sZW5ndGhdO1xuICAgICAgICBzZWdzLnB1c2goeyB4MTogYS54LCB5MTogYS55LCB4MjogYi54LCB5MjogYi55IH0pO1xuICAgICAgICBwcmV2aWV3U2Vncy5wdXNoKFthLngsIGEueSwgYi54LCBiLnldKTtcbiAgICAgICAgdHJhY2soYS54LCBhLnkpO1xuICAgICAgICB0cmFjayhiLngsIGIueSk7XG4gICAgICAgIGN1dE0gKz0gTWF0aC5oeXBvdChiLnggLSBhLngsIGIueSAtIGEueSkgLyAxMDAwO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gXCJBUkNcIikge1xuICAgICAgY29uc3QgYyA9IGUgYXMgdW5rbm93biBhcyB7XG4gICAgICAgIGNlbnRlcjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xuICAgICAgICByYWRpdXM6IG51bWJlcjtcbiAgICAgICAgc3RhcnRBbmdsZT86IG51bWJlcjtcbiAgICAgICAgZW5kQW5nbGU/OiBudW1iZXI7XG4gICAgICAgIGFuZ2xlTGVuZ3RoPzogbnVtYmVyO1xuICAgICAgfTtcbiAgICAgIGlmICghYz8uY2VudGVyIHx8IGMucmFkaXVzID09IG51bGwpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgciA9IGMucmFkaXVzICogc2NhbGU7XG4gICAgICBjb25zdCBjeCA9IGMuY2VudGVyLnggKiBzY2FsZTtcbiAgICAgIGNvbnN0IGN5ID0gYy5jZW50ZXIueSAqIHNjYWxlO1xuICAgICAgY29uc3QgYTAgPSBjLnN0YXJ0QW5nbGUgPz8gMDtcbiAgICAgIGNvbnN0IHN3ZWVwID1cbiAgICAgICAgYy5hbmdsZUxlbmd0aCAhPSBudWxsICYmIGMuYW5nbGVMZW5ndGggPiAwXG4gICAgICAgICAgPyBjLmFuZ2xlTGVuZ3RoXG4gICAgICAgICAgOiAoYy5lbmRBbmdsZSA/PyAwKSAtIGEwICsgKChjLmVuZEFuZ2xlID8/IDApIDw9IGEwID8gMiAqIE1hdGguUEkgOiAwKTtcbiAgICAgIGN1dE0gKz0gKHIgKiBzd2VlcCkgLyAxMDAwO1xuICAgICAgLy8gXHUwNDM0XHUwNDQzXHUwNDMzXHUwNDMwIFx1MDQzMFx1MDQzRlx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQ0MVx1MDQzOFx1MDQzQ1x1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDVcdTA0M0VcdTA0NDBcdTA0MzRcdTA0MzBcdTA0M0NcdTA0MzggXHUyMDE0IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDlcdTA0MzBcdTA0MzRcdTA0MzgsIFx1MDQzN1x1MDQzMFx1MDQzQ1x1MDQ0Qlx1MDQzQVx1MDQzMFx1MDQzRFx1MDQzOFx1MDQ0RiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0MzAgXHUwNDM4IFx1MDQzRlx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0MVx1MDQzQ1x1MDQzRVx1MDQ0Mlx1MDQ0MFx1MDQzMFxuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCg2LCBNYXRoLmNlaWwoKHN3ZWVwIC8gKDIgKiBNYXRoLlBJKSkgKiAzMikpO1xuICAgICAgY29uc3QgY2hvcmRTdGFydCA9IHNlZ3MubGVuZ3RoO1xuICAgICAgbGV0IHByZXYgPSB7IHg6IGN4ICsgciAqIE1hdGguY29zKGEwKSwgeTogY3kgKyByICogTWF0aC5zaW4oYTApIH07XG4gICAgICB0cmFjayhwcmV2LngsIHByZXYueSk7XG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8PSBzdGVwczsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGFuZyA9IGEwICsgKHN3ZWVwICogaSkgLyBzdGVwcztcbiAgICAgICAgY29uc3QgcHQgPSB7IHg6IGN4ICsgciAqIE1hdGguY29zKGFuZyksIHk6IGN5ICsgciAqIE1hdGguc2luKGFuZykgfTtcbiAgICAgICAgc2Vncy5wdXNoKHsgeDE6IHByZXYueCwgeTE6IHByZXYueSwgeDI6IHB0LngsIHkyOiBwdC55IH0pO1xuICAgICAgICBwcmV2aWV3U2Vncy5wdXNoKFtwcmV2LngsIHByZXYueSwgcHQueCwgcHQueV0pO1xuICAgICAgICB0cmFjayhwdC54LCBwdC55KTtcbiAgICAgICAgcHJldiA9IHB0O1xuICAgICAgfVxuICAgICAgYXJjUGllY2VzLnB1c2goeyBjeCwgY3ksIHIsIHN3ZWVwLCBjaG9yZFN0YXJ0LCBjaG9yZEVuZDogc2Vncy5sZW5ndGggfSk7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkVMTElQU0VcIikge1xuICAgICAgY29uc3QgYyA9IGUgYXMgdW5rbm93biBhcyB7XG4gICAgICAgIGNlbnRlcjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xuICAgICAgICBtYWpvckF4aXNFbmRQb2ludDogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9O1xuICAgICAgICBheGlzUmF0aW8/OiBudW1iZXI7XG4gICAgICAgIHN0YXJ0QW5nbGVEZWdyZWVzPzogbnVtYmVyO1xuICAgICAgICBlbmRBbmdsZURlZ3JlZXM/OiBudW1iZXI7XG4gICAgICB9O1xuICAgICAgaWYgKCFjPy5jZW50ZXIgfHwgIWMubWFqb3JBeGlzRW5kUG9pbnQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcnggPSBNYXRoLmh5cG90KGMubWFqb3JBeGlzRW5kUG9pbnQueCwgYy5tYWpvckF4aXNFbmRQb2ludC55KSAqIHNjYWxlO1xuICAgICAgY29uc3QgcnkgPSByeCAqIChjLmF4aXNSYXRpbyA/PyAxKTtcbiAgICAgIGNvbnN0IHJvdCA9IE1hdGguYXRhbjIoYy5tYWpvckF4aXNFbmRQb2ludC55LCBjLm1ham9yQXhpc0VuZFBvaW50LngpO1xuICAgICAgY29uc3QgYTAgPSBjLnN0YXJ0QW5nbGVEZWdyZWVzID8/IDA7XG4gICAgICBjb25zdCBhMSA9IGMuZW5kQW5nbGVEZWdyZWVzID8/IDIgKiBNYXRoLlBJO1xuICAgICAgbGV0IHByZXY6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gNDg7IGkrKykge1xuICAgICAgICBjb25zdCB0ID0gYTAgKyAoKGExIC0gYTApICogaSkgLyA0ODtcbiAgICAgICAgY29uc3QgZXggPSByeCAqIE1hdGguY29zKHQpO1xuICAgICAgICBjb25zdCBleSA9IHJ5ICogTWF0aC5zaW4odCk7XG4gICAgICAgIGNvbnN0IHB0ID0ge1xuICAgICAgICAgIHg6IGMuY2VudGVyLnggKiBzY2FsZSArIGV4ICogTWF0aC5jb3Mocm90KSAtIGV5ICogTWF0aC5zaW4ocm90KSxcbiAgICAgICAgICB5OiBjLmNlbnRlci55ICogc2NhbGUgKyBleCAqIE1hdGguc2luKHJvdCkgKyBleSAqIE1hdGguY29zKHJvdCksXG4gICAgICAgIH07XG4gICAgICAgIHRyYWNrKHB0LngsIHB0LnkpO1xuICAgICAgICBpZiAocHJldikge1xuICAgICAgICAgIHNlZ3MucHVzaCh7IHgxOiBwcmV2LngsIHkxOiBwcmV2LnksIHgyOiBwdC54LCB5MjogcHQueSB9KTtcbiAgICAgICAgICBwcmV2aWV3U2Vncy5wdXNoKFtwcmV2LngsIHByZXYueSwgcHQueCwgcHQueV0pO1xuICAgICAgICAgIGN1dE0gKz0gTWF0aC5oeXBvdChwdC54IC0gcHJldi54LCBwdC55IC0gcHJldi55KSAvIDEwMDA7XG4gICAgICAgIH1cbiAgICAgICAgcHJldiA9IHB0O1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gXCJTUExJTkVcIikge1xuICAgICAgLy8gXHUwNDMwXHUwNDNGXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDRGIFx1MDQzRlx1MDQzRSBcdTA0M0VcdTA0M0ZcdTA0M0VcdTA0NDBcdTA0M0RcdTA0NEJcdTA0M0MgXHUwNDQyXHUwNDNFXHUwNDQ3XHUwNDNBXHUwNDMwXHUwNDNDIFx1MjAxNCBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0MzdcdTA0M0FcdTA0M0UgXHUwNDNBIFx1MDQ0MFx1MDQzNVx1MDQzMFx1MDQzQlx1MDQ0Q1x1MDQzRFx1MDQzRVx1MDQzQ1x1MDQ0MyBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0NDMgXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDMwXG4gICAgICBjb25zdCB2ID0gZSBhcyB1bmtub3duIGFzIHsgY29udHJvbFBvaW50czogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9W107IGNsb3NlZD86IGJvb2xlYW4gfTtcbiAgICAgIGNvbnN0IHB0cyA9ICh2LmNvbnRyb2xQb2ludHMgPz8gW10pLm1hcCgocCkgPT4gKHsgeDogcC54ICogc2NhbGUsIHk6IHAueSAqIHNjYWxlIH0pKTtcbiAgICAgIGlmIChwdHMubGVuZ3RoIDwgMikgY29udGludWU7XG4gICAgICBpZiAodi5jbG9zZWQgJiYgcHRzLmxlbmd0aCA+IDIpIHB0cy5wdXNoKHB0c1swXSk7XG4gICAgICBsZXQgcHJldjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gICAgICBmb3IgKGNvbnN0IHB0IG9mIHB0cykge1xuICAgICAgICB0cmFjayhwdC54LCBwdC55KTtcbiAgICAgICAgaWYgKHByZXYpIHtcbiAgICAgICAgICBzZWdzLnB1c2goeyB4MTogcHJldi54LCB5MTogcHJldi55LCB4MjogcHQueCwgeTI6IHB0LnkgfSk7XG4gICAgICAgICAgcHJldmlld1NlZ3MucHVzaChbcHJldi54LCBwcmV2LnksIHB0LngsIHB0LnldKTtcbiAgICAgICAgICBjdXRNICs9IE1hdGguaHlwb3QocHQueCAtIHByZXYueCwgcHQueSAtIHByZXYueSkgLyAxMDAwO1xuICAgICAgICB9XG4gICAgICAgIHByZXYgPSBwdDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyBcdTA0MTRcdTA0NDNcdTA0MzNcdTA0MzgsIFx1MDQzMiBcdTA0NDFcdTA0NDNcdTA0M0NcdTA0M0NcdTA0MzUgXHUwNDQxXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDMyXHUwNDNCXHUwNDRGXHUwNDRFXHUwNDQ5XHUwNDM4XHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQzRFx1MDQ0M1x1MDQ0RSBcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEMgKFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzRSBcdTA0MzggXHUwNDQyXHUwNDNFIFx1MDQzNlx1MDQzNSBcdTA0M0NcdTA0MzVcdTA0NDFcdTA0NDJcdTA0M0UpIFx1MjAxNCBcdTA0NERcdTA0NDJcdTA0M0UgXHUwNDNFXHUwNDQyXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQxXHUwNDQyXHUwNDM4XHUwNDM1LFxuICAvLyBcdTA0M0RcdTA0MzBcdTA0NDBcdTA0MzhcdTA0NDFcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0M0RcdTA0M0VcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDQzXHUwNDNFXHUwNDNBXHUwNDQwXHUwNDQzXHUwNDM2XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRGXHUwNDNDXHUwNDM4OiBcdTA0NDNcdTA0MzFcdTA0MzhcdTA0NDBcdTA0MzBcdTA0MzVcdTA0M0MgXHUwNDM4XHUwNDQ1IFx1MDQ0NVx1MDQzRVx1MDQ0MFx1MDQzNFx1MDQ0QiBcdTA0MzggXHUwNDQwXHUwNDM1XHUwNDMzXHUwNDM4XHUwNDQxXHUwNDQyXHUwNDQwXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDM1XHUwNDNDIFx1MDQzQVx1MDQzMFx1MDQzQSBDSVJDTEVcbiAgY29uc3QgZ3JvdXBzID0gbmV3IE1hcDxzdHJpbmcsIHR5cGVvZiBhcmNQaWVjZXM+KCk7XG4gIGZvciAoY29uc3QgYSBvZiBhcmNQaWVjZXMpIHtcbiAgICBjb25zdCBrZXkgPSBgJHthLmN4LnRvRml4ZWQoMSl9fCR7YS5jeS50b0ZpeGVkKDEpfXwke2Euci50b0ZpeGVkKDEpfWA7XG4gICAgY29uc3QgYXJyID0gZ3JvdXBzLmdldChrZXkpID8/IFtdO1xuICAgIGFyci5wdXNoKGEpO1xuICAgIGdyb3Vwcy5zZXQoa2V5LCBhcnIpO1xuICB9XG4gIGNvbnN0IHJlbW92ZUlkeCA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICBjb25zdCBkcm9wUHJldmlldyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICBmb3IgKGNvbnN0IFssIGFycl0gb2YgZ3JvdXBzKSB7XG4gICAgY29uc3Qgc3dlZXAgPSBhcnIucmVkdWNlKChzLCBhKSA9PiBzICsgTWF0aC5hYnMoYS5zd2VlcCksIDApO1xuICAgIGlmIChzd2VlcCA+PSAyICogTWF0aC5QSSAtIDAuMDUpIHtcbiAgICAgIGNvbnN0IHsgY3gsIGN5LCByIH0gPSBhcnJbMF07XG4gICAgICBjaXJjbGVzLnB1c2goeyBjeCwgY3ksIHIgfSk7XG4gICAgICBmb3IgKGNvbnN0IGEgb2YgYXJyKSB7XG4gICAgICAgIGZvciAobGV0IGkgPSBhLmNob3JkU3RhcnQ7IGkgPCBhLmNob3JkRW5kOyBpKyspIHtcbiAgICAgICAgICByZW1vdmVJZHguYWRkKGkpO1xuICAgICAgICAgIGRyb3BQcmV2aWV3LmFkZChpKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuICBpZiAocmVtb3ZlSWR4LnNpemUpIHtcbiAgICBmb3IgKGxldCBpID0gc2Vncy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgaWYgKHJlbW92ZUlkeC5oYXMoaSkpIHtcbiAgICAgICAgc2Vncy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIHByZXZpZXdTZWdzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBsb29wcyA9IGNoYWluTG9vcHMoc2Vncyk7XG4gIGNvbnN0IHcgPSBtYXhYID4gbWluWCA/IG1heFggLSBtaW5YIDogMDtcbiAgY29uc3QgaCA9IG1heFkgPiBtaW5ZID8gbWF4WSAtIG1pblkgOiAwO1xuXG4gIC8vIFx1MDQxMlx1MDQzRFx1MDQzNVx1MDQ0OFx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDAgXHUyMDE0IFx1MDQzRlx1MDQzNVx1MDQ0Mlx1MDQzQlx1MDQ0RiBcdTA0NDEgXHUwNDNEXHUwNDMwXHUwNDM4XHUwNDMxXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDQ4XHUwNDM1XHUwNDM5IFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0OVx1MDQzMFx1MDQzNFx1MDQ0Q1x1MDQ0RTsgXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQzNVx1MDQ0Mlx1MDQzQlx1MDQzOCBcdTIwMTQgXHUwNDMyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4L1x1MDQzRlx1MDQzMFx1MDQzN1x1MDQ0QlxuICBsZXQgb3V0ZXJBcmVhID0gMDtcbiAgbGV0IGhvbGVzQXJlYSA9IDA7XG4gIGNvbnN0IGN1dG91dHM6IHsgYXJlYU0yOiBudW1iZXI7IHdNbTogbnVtYmVyOyBoTW06IG51bWJlciB9W10gPSBbXTtcbiAgY29uc3Qgb3V0ZXJJZHggPSBsb29wcy5yZWR1Y2UoKG1pLCBsLCBpKSA9PiAobC5hcmVhID4gbG9vcHNbbWldLmFyZWEgPyBpIDogbWkpLCAwKTtcbiAgbG9vcHMuZm9yRWFjaCgobCwgaSkgPT4ge1xuICAgIGlmIChpID09PSBvdXRlcklkeCkge1xuICAgICAgb3V0ZXJBcmVhID0gbC5hcmVhO1xuICAgIH0gZWxzZSB7XG4gICAgICBob2xlc0FyZWEgKz0gbC5hcmVhO1xuICAgICAgY3V0b3V0cy5wdXNoKHsgYXJlYU0yOiByb3VuZDkobC5hcmVhIC8gMWU2KSwgd01tOiByb3VuZDEobC53KSwgaE1tOiByb3VuZDEobC5oKSB9KTtcbiAgICB9XG4gIH0pO1xuICBjb25zdCBob2xlTGltaXQgPSBNYXRoLm1pbih3LCBoKSAvIDIgfHwgSW5maW5pdHk7XG4gIGNvbnN0IGhvbGVzQnlEID0gbmV3IE1hcDxudW1iZXIsIG51bWJlcj4oKTtcbiAgZm9yIChjb25zdCBjIG9mIGNpcmNsZXMpIHtcbiAgICBjdXRNICs9IDA7IC8vIFx1MDQzNFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzggXHUwNDQzXHUwNDM2XHUwNDM1IFx1MDQ0M1x1MDQ0N1x1MDQ0Mlx1MDQzNVx1MDQzRFx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMxXHUwNDNFXHUwNDQwXHUwNDM1IFx1MDQ0MVx1MDQ0M1x1MDQ0OVx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzNVx1MDQzOVxuICAgIGlmIChjLnIgKiAyIDwgaG9sZUxpbWl0KSB7XG4gICAgICBob2xlc0FyZWEgKz0gTWF0aC5QSSAqIGMuciAqKiAyO1xuICAgICAgY29uc3QgZCA9IHJvdW5kMShjLnIgKiAyKTtcbiAgICAgIGhvbGVzQnlELnNldChkLCAoaG9sZXNCeUQuZ2V0KGQpID8/IDApICsgMSk7XG4gICAgfVxuICB9XG4gIGNvbnN0IGhvbGVzID0gWy4uLmhvbGVzQnlELmVudHJpZXMoKV0ubWFwKChbZCwgbl0pID0+ICh7IGQsIG4gfSkpO1xuXG4gIHJldHVybiB7XG4gICAgY3V0TGVuZ3RoTTogcm91bmQ0KGN1dE0pLFxuICAgIGhvbGVzLFxuICAgIGFyZWFNMjogcm91bmQ5KG91dGVyQXJlYSAvIDFlNiksXG4gICAgaG9sZXNBcmVhTTI6IHJvdW5kOShob2xlc0FyZWEgLyAxZTYpLFxuICAgIGJvdW5kc01tOiB7IHc6IHJvdW5kMSh3KSwgaDogcm91bmQxKGgpIH0sXG4gICAgY29udG91cnM6IGxvb3BzLmxlbmd0aCArIGNpcmNsZXMubGVuZ3RoLFxuICAgIHByZXZpZXc6IHtcbiAgICAgIHNlZ3M6IHByZXZpZXdTZWdzLFxuICAgICAgY2lyY2xlczogY2lyY2xlcy5tYXAoKGMpID0+IFtjLmN4LCBjLmN5LCBjLnJdKSxcbiAgICB9LFxuICAgIGN1dG91dHMsXG4gIH07XG59XG5cbmNvbnN0IHJvdW5kNCA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoeCAqIDEwMDAwKSAvIDEwMDAwO1xuY29uc3Qgcm91bmQ5ID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMWU5KSAvIDFlOTtcbmNvbnN0IHJvdW5kMSA9ICh4OiBudW1iZXIpID0+IE1hdGgucm91bmQoeCAqIDEwKSAvIDEwO1xuIiwgImltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiO1xuaW1wb3J0IHBhdGggZnJvbSBcIm5vZGU6cGF0aFwiO1xuaW1wb3J0IHR5cGUgeyBNYXRlcmlhbCwgVGFyaWZmcyB9IGZyb20gXCIuL3R5cGVzXCI7XG5pbXBvcnQgeyBkZWZhdWx0VGFyaWZmcywgZGVmYXVsdE1hdGVyaWFscywgZGVmYXVsdFNoZWV0IH0gZnJvbSBcIi4vZGVmYXVsdHNcIjtcbmltcG9ydCB7IGVuY3J5cHRTZWNyZXQsIGRlY3J5cHRTZWNyZXQgfSBmcm9tIFwiLi9jcnlwdG9cIjtcblxuLyoqIFx1MDQxQ1x1MDQzMFx1MDQ0MVx1MDQzQVx1MDQzMCBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDdcdTA0MzAsIFx1MDQzQVx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQ0MFx1MDQ0M1x1MDQ0RSBcdTA0MzJcdTA0MzhcdTA0MzRcdTA0MzhcdTA0NDIgXHUwNDM4XHUwNDNEXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDQ0XHUwNDM1XHUwNDM5XHUwNDQxIFx1MDQzMlx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzRSBcdTA0NDBcdTA0MzVcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3XHUwNDMwICovXG5leHBvcnQgY29uc3QgS0VZX01BU0sgPSBcIlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlx1MjAyMlwiO1xuXG4vKiogXHUwNDFGXHUwNDNFXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDNEXHUwNDRGXHUwNDRGIFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzQVx1MDQzMCBcdTA0NDJcdTA0MzBcdTA0MzFcdTA0M0JcdTA0MzhcdTA0NDZcdTA0NEIgXHUwNDNGXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDMzXHUwNDNFXHUwNDMyIFx1MjAxNCBcdTA0MzJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0MzRcdTA0MzAgXHUwMEFCXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwMEJCOiBcdTA0NDdcdTA0MzhcdTA0M0RcdTA0MzhcdTA0NDIgSW5maW5pdHksIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQ0OFx1MDQzOFx1MDQzOSBudWxsIFx1MDQzMiBKU09OICovXG5mdW5jdGlvbiBmaXhMYXN0PFQ+KGFycjogVFtdLCBrZXk6IGtleW9mIFQpOiBUW10ge1xuICByZXR1cm4gYXJyLm1hcCgociwgaSkgPT4ge1xuICAgIGNvbnN0IHYgPSByW2tleV0gYXMgdW5rbm93biBhcyBudW1iZXIgfCBudWxsIHwgdW5kZWZpbmVkO1xuICAgIGNvbnN0IGJhZCA9IGkgPT09IGFyci5sZW5ndGggLSAxICYmICh2ID09IG51bGwgfHwgIU51bWJlci5pc0Zpbml0ZSh2KSB8fCB2IDw9IDApO1xuICAgIHJldHVybiBiYWQgPyB7IC4uLnIsIFtrZXldOiBJbmZpbml0eSB9IDogcjtcbiAgfSk7XG59XG5cbi8qKiBcdTA0MUNcdTA0M0VcdTA0MzRcdTA0MzVcdTA0M0JcdTA0NEMgXHUwNDE4XHUwNDE4IFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgKFx1MDQzNFx1MDQzNVx1MDQ0OFx1MDQ1MVx1MDQzMlx1MDQzMFx1MDQ0RiwgXHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDNEXHUwNDMwIFx1MDQzMiBcdTA0NDBcdTA0MzVcdTA0MzNcdTA0MzhcdTA0M0VcdTA0M0RcdTA0MzUsIFx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzgpICovXG5leHBvcnQgY29uc3QgREVGQVVMVF9NT0RFTCA9IFwiZ3B0LTYtbHVuYVwiO1xuXG4vKiogXHUwNDI1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDNCXHUwNDM4XHUwNDQ5XHUwNDM1IFx1MjAxNCBKU09OLVx1MDQ0NFx1MDQzMFx1MDQzOVx1MDQzQiBcdTA0MzIgdXNlckRhdGEgKFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0M0RcdTA0MzBcdTA0NDJcdTA0MzhcdTA0MzJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNDXHUwNDNFXHUwNDM0XHUwNDQzXHUwNDNCXHUwNDM1XHUwNDM5LCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDlcdTA0MzUgXHUwNDQxXHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDMwIC5leGUpICovXG5leHBvcnQgdHlwZSBEYiA9IHN0cmluZztcblxuZXhwb3J0IGludGVyZmFjZSBTZXR0aW5ncyB7XG4gIGFwaUtleTogc3RyaW5nO1xuICBtb2RlbDogc3RyaW5nO1xuICB0YXJpZmZzOiBUYXJpZmZzO1xuICBtYXRlcmlhbHM6IE1hdGVyaWFsW107XG4gIC8qKiBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyIFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgKi9cbiAgc2hlZXQ6IHsgdzogbnVtYmVyOyBoOiBudW1iZXI7IGtlcmY6IG51bWJlciB9O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIENhbGN1bGF0aW9uIHtcbiAgaWQ6IHN0cmluZztcbiAgdGl0bGU6IHN0cmluZztcbiAgc3RhdHVzOiBcImRyYWZ0XCIgfCBcInJlYWR5XCI7XG4gIGNyZWF0ZWRBdDogc3RyaW5nO1xuICB0b3RhbDogbnVtYmVyO1xuICBxdHk6IG51bWJlcjtcbiAgcGF5bG9hZDogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgU3RvcmUge1xuICBzZXR0aW5ncz86IFNldHRpbmdzO1xuICBoaXN0b3J5OiBDYWxjdWxhdGlvbltdO1xufVxuXG5mdW5jdGlvbiBsb2FkKGZpbGU6IERiKTogU3RvcmUge1xuICB0cnkge1xuICAgIHJldHVybiB7IGhpc3Rvcnk6IFtdLCAuLi4oSlNPTi5wYXJzZShmcy5yZWFkRmlsZVN5bmMoZmlsZSwgXCJ1dGY4XCIpKSBhcyBPbWl0PFN0b3JlLCBcImhpc3RvcnlcIj4gJiBQYXJ0aWFsPFN0b3JlPikgfTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHsgaGlzdG9yeTogW10gfTtcbiAgfVxufVxuXG5mdW5jdGlvbiBwZXJzaXN0KGZpbGU6IERiLCBzdG9yZTogU3RvcmUpOiB2b2lkIHtcbiAgZnMubWtkaXJTeW5jKHBhdGguZGlybmFtZShmaWxlKSwgeyByZWN1cnNpdmU6IHRydWUgfSk7XG4gIGZzLndyaXRlRmlsZVN5bmMoZmlsZSwgSlNPTi5zdHJpbmdpZnkoc3RvcmUsIG51bGwsIDEpLCBcInV0ZjhcIik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVTY2hlbWEoZGI6IERiKTogdm9pZCB7XG4gIHBlcnNpc3QoZGIsIGxvYWQoZGIpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFNldHRpbmdzKGRiOiBEYiwgb3B0cz86IHsgbWFza0tleT86IGJvb2xlYW4gfSk6IFNldHRpbmdzIHtcbiAgY29uc3QgZCA9IGRlZmF1bHRUYXJpZmZzKCk7XG4gIGNvbnN0IHMgPVxuICAgIGxvYWQoZGIpLnNldHRpbmdzID8/IHtcbiAgICAgIGFwaUtleTogXCJcIixcbiAgICAgIG1vZGVsOiBERUZBVUxUX01PREVMLFxuICAgICAgdGFyaWZmczogZCxcbiAgICAgIG1hdGVyaWFsczogZGVmYXVsdE1hdGVyaWFscygpLFxuICAgICAgc2hlZXQ6IGRlZmF1bHRTaGVldCgpLFxuICAgIH07XG4gIGNvbnN0IGZ1bGw6IFNldHRpbmdzID0ge1xuICAgIC4uLnMsXG4gICAgLy8gXHUwNDNDXHUwNDNFXHUwNDM0XHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzN1x1MDQzMFx1MDQ0NFx1MDQzOFx1MDQzQVx1MDQ0MVx1MDQzOFx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzMDogXHUwNDMyXHUwNDRCXHUwNDMxXHUwNDNFXHUwNDQwIFx1MDQzRlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzN1x1MDQzRVx1MDQzMlx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQzQlx1MDQ0RSBcdTA0M0RcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NDNcdTA0M0ZcdTA0MzVcdTA0M0RcbiAgICBtb2RlbDogREVGQVVMVF9NT0RFTCxcbiAgICBzaGVldDogcy5zaGVldCA/PyBkZWZhdWx0U2hlZXQoKSxcbiAgICB0YXJpZmZzOiBtaWdyYXRlVGFyaWZmcyhzLnRhcmlmZnMsIGQpLFxuICB9O1xuICAvLyBJbmZpbml0eSBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDM3XHUwNDMwXHUwNDNGXHUwNDM4XHUwNDQxXHUwNDM4IFx1MDQzMiBKU09OIFx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzRFx1MDQzRVx1MDQzMlx1MDQzOFx1MDQ0Mlx1MDQ0MVx1MDQ0RiBudWxsIFx1MjAxNCBcdTA0MzJcdTA0M0VcdTA0NDFcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzBcdTA0MzJcdTA0M0JcdTA0MzhcdTA0MzJcdTA0MzBcdTA0MzVcdTA0M0MgXHUwMEFCXHUwNDMyXHUwNDRCXHUwNDQ4XHUwNDM1XHUwMEJCIFx1MDQ0MyBcdTA0M0NcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDBcdTA0MzhcdTA0MzBcdTA0M0JcdTA0M0VcdTA0MzJcbiAgZnVsbC5tYXRlcmlhbHMgPSBmdWxsLm1hdGVyaWFscy5tYXAoKG0pID0+XG4gICAgbS5wcmljZVRpZXJzPy5sZW5ndGhcbiAgICAgID8geyAuLi5tLCBwcmljZVRpZXJzOiBmaXhMYXN0KG0ucHJpY2VUaWVycywgXCJtYXhNbVwiKSB9XG4gICAgICA6IG0sXG4gICk7XG4gIGZ1bGwuYXBpS2V5ID0gZGVjcnlwdFNlY3JldChmdWxsLmFwaUtleSk7XG4gIGlmIChvcHRzPy5tYXNrS2V5ICYmIGZ1bGwuYXBpS2V5KSBmdWxsLmFwaUtleSA9IEtFWV9NQVNLO1xuICByZXR1cm4gZnVsbDtcbn1cblxuLyoqIFx1MDQyMVx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQ0Qlx1MDQzNSBcdTA0M0FcdTA0M0VcdTA0NERcdTA0NDRcdTA0NDRcdTA0MzhcdTA0NDZcdTA0MzhcdTA0MzVcdTA0M0RcdTA0NDJcdTA0NEIgKFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzQVx1MDQzMCBcdTAwRDdrLCBcdTA0NDFcdTA0MzJcdTA0MzBcdTA0NDBcdTA0M0FcdTA0MzAgXHUwMEQ3aykgXHUyMTkyIFx1MDQzRlx1MDQ0MFx1MDQ0Rlx1MDQzQ1x1MDQ0Qlx1MDQzNSBcdTA0NDZcdTA0MzVcdTA0M0RcdTA0NEIgXHUyMEJEL1x1MDQzQzsgSW5maW5pdHkgXHUwNDMyIEpTT04gXHUwNDQxXHUwNDQyXHUwNDMwXHUwNDNCIG51bGwgXHUyMTkyIFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzMlx1MDQ0MFx1MDQzMFx1MDQ0OVx1MDQzMFx1MDQzNVx1MDQzQyAqL1xuZnVuY3Rpb24gbWlncmF0ZVRhcmlmZnMoc3RvcmVkOiBQYXJ0aWFsPFRhcmlmZnM+IHwgdW5kZWZpbmVkLCBkOiBUYXJpZmZzKTogVGFyaWZmcyB7XG4gIGNvbnN0IG9sZCA9IChzdG9yZWQgPz8ge30pIGFzIFBhcnRpYWw8VGFyaWZmcz4gJiB7XG4gICAgY3V0VGhpY2tuZXNzSz86IHsgbWF4TW06IG51bWJlcjsgazogbnVtYmVyIH1bXTtcbiAgICB3ZWxkTGVnSz86IHsgbGVnTW06IG51bWJlcjsgazogbnVtYmVyIH1bXTtcbiAgfTtcbiAgbGV0IGN1dFRpZXJzID0gc3RvcmVkPy5jdXRQcmljZVRpZXJzPy5sZW5ndGggPyBzdG9yZWQuY3V0UHJpY2VUaWVycyA6IFtdO1xuICBsZXQgd2VsZFRpZXJzID0gc3RvcmVkPy53ZWxkUHJpY2VUaWVycz8ubGVuZ3RoID8gc3RvcmVkLndlbGRQcmljZVRpZXJzIDogW107XG4gIGlmICghY3V0VGllcnMubGVuZ3RoICYmIG9sZC5jdXRUaGlja25lc3NLPy5sZW5ndGgpIHtcbiAgICBjdXRUaWVycyA9IG9sZC5jdXRUaGlja25lc3NLLm1hcCgocikgPT4gKHtcbiAgICAgIG1heE1tOiByLm1heE1tLFxuICAgICAgcHJpY2VQZXJNZXRlcjogcm91bmRNKHIuayAqIChzdG9yZWQ/LmN1dFBlck1ldGVyID8/IGQuY3V0UGVyTWV0ZXIpKSxcbiAgICB9KSk7XG4gIH1cbiAgaWYgKCF3ZWxkVGllcnMubGVuZ3RoICYmIG9sZC53ZWxkTGVnSz8ubGVuZ3RoKSB7XG4gICAgd2VsZFRpZXJzID0gb2xkLndlbGRMZWdLLm1hcCgocikgPT4gKHtcbiAgICAgIGxlZ01tOiByLmxlZ01tLFxuICAgICAgcHJpY2VQZXJNZXRlcjogcm91bmRNKHIuayAqIChzdG9yZWQ/LndlbGRQZXJNZXRlciA/PyBkLndlbGRQZXJNZXRlcikpLFxuICAgIH0pKTtcbiAgfVxuICByZXR1cm4ge1xuICAgIC4uLmQsXG4gICAgLi4uc3RvcmVkLFxuICAgIHBpZXJjZUVhY2g6IHN0b3JlZD8ucGllcmNlRWFjaCA/PyBkLnBpZXJjZUVhY2gsXG4gICAgZ2FwQnlUaGlja25lc3M6IGZpeExhc3QoXG4gICAgICBzdG9yZWQ/LmdhcEJ5VGhpY2tuZXNzPy5sZW5ndGggPyBzdG9yZWQuZ2FwQnlUaGlja25lc3MgOiBkLmdhcEJ5VGhpY2tuZXNzLFxuICAgICAgXCJtYXhNbVwiLFxuICAgICksXG4gICAgY3V0UHJpY2VUaWVyczogZml4TGFzdChjdXRUaWVycywgXCJtYXhNbVwiKSxcbiAgICB3ZWxkUHJpY2VUaWVyczogZml4TGFzdCh3ZWxkVGllcnMsIFwibGVnTW1cIiksXG4gICAgY3V0VGhpY2tuZXNzSzogdW5kZWZpbmVkLFxuICAgIHdlbGRMZWdLOiB1bmRlZmluZWQsXG4gIH0gYXMgdW5rbm93biBhcyBUYXJpZmZzO1xufVxuXG5jb25zdCByb3VuZE0gPSAoeDogbnVtYmVyKSA9PiBNYXRoLnJvdW5kKHggKiAxMDApIC8gMTAwO1xuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZVNldHRpbmdzKGRiOiBEYiwgczogU2V0dGluZ3MpOiB2b2lkIHtcbiAgY29uc3Qgc3RvcmVkOiBTZXR0aW5ncyA9XG4gICAgcy5hcGlLZXkgPT09IEtFWV9NQVNLXG4gICAgICA/IHsgLi4ucywgYXBpS2V5OiBnZXRTZXR0aW5ncyhkYikuYXBpS2V5IH0gLy8gXHUwNDNDXHUwNDMwXHUwNDQxXHUwNDNBXHUwNDMwIFx1MjAxNCBcdTA0M0FcdTA0M0JcdTA0NEVcdTA0NDcgXHUwNDNEXHUwNDM1IFx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzM1x1MDQzMFx1MDQzNVx1MDQzQ1xuICAgICAgOiBzO1xuICBjb25zdCBvdXQ6IFNldHRpbmdzID0ge1xuICAgIC4uLnN0b3JlZCxcbiAgICBhcGlLZXk6IHN0b3JlZC5hcGlLZXkgPyBlbmNyeXB0U2VjcmV0KHN0b3JlZC5hcGlLZXkpIDogXCJcIixcbiAgfTtcbiAgY29uc3Qgc3RvcmUgPSBsb2FkKGRiKTtcbiAgc3RvcmUuc2V0dGluZ3MgPSBvdXQ7XG4gIHBlcnNpc3QoZGIsIHN0b3JlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGxpc3RIaXN0b3J5KGRiOiBEYik6IENhbGN1bGF0aW9uW10ge1xuICByZXR1cm4gbG9hZChkYikuaGlzdG9yeTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVDYWxjdWxhdGlvbihkYjogRGIsIGM6IENhbGN1bGF0aW9uKTogdm9pZCB7XG4gIGNvbnN0IHN0b3JlID0gbG9hZChkYik7XG4gIHN0b3JlLmhpc3RvcnkucHVzaChjKTtcbiAgcGVyc2lzdChkYiwgc3RvcmUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdXBkYXRlQ2FsY3VsYXRpb24oZGI6IERiLCBjOiBDYWxjdWxhdGlvbik6IHZvaWQge1xuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xuICBzdG9yZS5oaXN0b3J5ID0gc3RvcmUuaGlzdG9yeS5tYXAoKHgpID0+ICh4LmlkID09PSBjLmlkID8gYyA6IHgpKTtcbiAgcGVyc2lzdChkYiwgc3RvcmUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGVsZXRlQ2FsY3VsYXRpb24oZGI6IERiLCBpZDogc3RyaW5nKTogdm9pZCB7XG4gIGNvbnN0IHN0b3JlID0gbG9hZChkYik7XG4gIHN0b3JlLmhpc3RvcnkgPSBzdG9yZS5oaXN0b3J5LmZpbHRlcigoeCkgPT4geC5pZCAhPT0gaWQpO1xuICBwZXJzaXN0KGRiLCBzdG9yZSk7XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBNYXRlcmlhbCwgVGFyaWZmcyB9IGZyb20gXCIuL3R5cGVzXCI7XG5cbi8qKiBcdTA0MTRcdTA0MzVcdTA0NDRcdTA0M0VcdTA0M0JcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDQyXHUwNDMwXHUwNDQwXHUwNDM4XHUwNDQ0XHUwNDRCIFx1MjAxNCBcdTA0NDBcdTA0NEJcdTA0M0RcdTA0M0VcdTA0NDdcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDM1XHUwNDNEXHUwNDQyXHUwNDM4XHUwNDQwXHUwNDRCIChcdTA0MzRcdTA0MzVcdTA0M0FcdTA0MzBcdTA0MzFcdTA0NDBcdTA0NEMgMjAyNiksIFx1MDQ0MFx1MDQzNVx1MDQzNFx1MDQzMFx1MDQzQVx1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQ0M1x1MDQ0RVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0MzIgXHUwNDNEXHUwNDMwXHUwNDQxXHUwNDQyXHUwNDQwXHUwNDNFXHUwNDM5XHUwNDNBXHUwNDMwXHUwNDQ1ICovXG5leHBvcnQgZnVuY3Rpb24gZGVmYXVsdFRhcmlmZnMoKTogVGFyaWZmcyB7XG4gIHJldHVybiB7XG4gICAgd2FzdGVSYXRlOiAwLjE1LFxuICAgIGJlbmRFYWNoOiA0MCxcbiAgICB6aW5jUGVyVG9uOiAzNjAwMCxcbiAgICBtYXJrdXBQY3Q6IDAsXG4gICAgcGllcmNlRWFjaDogMTAsXG4gICAgZ2FwQnlUaGlja25lc3M6IFtcbiAgICAgIHsgbWF4TW06IDIsIGdhcE1tOiAzIH0sXG4gICAgICB7IG1heE1tOiA2LCBnYXBNbTogNSB9LFxuICAgICAgeyBtYXhNbTogMTIsIGdhcE1tOiA2IH0sXG4gICAgICB7IG1heE1tOiBJbmZpbml0eSwgZ2FwTW06IDggfSxcbiAgICBdLFxuICAgIGN1dFBlck1ldGVyOiAzNSxcbiAgICBjdXRQcmljZVRpZXJzOiBbXG4gICAgICB7IG1heE1tOiAyLCBwcmljZVBlck1ldGVyOiAyOCB9LFxuICAgICAgeyBtYXhNbTogNiwgcHJpY2VQZXJNZXRlcjogMzUgfSxcbiAgICAgIHsgbWF4TW06IDEyLCBwcmljZVBlck1ldGVyOiA0OSB9LFxuICAgICAgeyBtYXhNbTogSW5maW5pdHksIHByaWNlUGVyTWV0ZXI6IDcwIH0sXG4gICAgXSxcbiAgICB3ZWxkUGVyTWV0ZXI6IDgwMCxcbiAgICB3ZWxkUHJpY2VUaWVyczogW1xuICAgICAgeyBsZWdNbTogMywgcHJpY2VQZXJNZXRlcjogNjQwIH0sXG4gICAgICB7IGxlZ01tOiA0LCBwcmljZVBlck1ldGVyOiA4MDAgfSxcbiAgICAgIHsgbGVnTW06IDUsIHByaWNlUGVyTWV0ZXI6IDEwNDAgfSxcbiAgICAgIHsgbGVnTW06IEluZmluaXR5LCBwcmljZVBlck1ldGVyOiAxMzYwIH0sXG4gICAgXSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRlZmF1bHRNYXRlcmlhbHMoKTogTWF0ZXJpYWxbXSB7XG4gIHJldHVybiBbXG4gICAge1xuICAgICAgaWQ6IFwic3QzXCIsXG4gICAgICBuYW1lOiBcIlx1MDQyMVx1MDQ0MjMgKFx1MDQ0N1x1MDQ1MVx1MDQ0MFx1MDQzRFx1MDQzMFx1MDQ0RilcIixcbiAgICAgIGRlbnNpdHk6IDc4NTAsXG4gICAgICBwcmljZVBlclRvbjogNzUwMDAsXG4gICAgICBwcmljZVRpZXJzOiBbXG4gICAgICAgIHsgbWF4TW06IDIsIHByaWNlUGVyVG9uOiA4MDAwMCB9LFxuICAgICAgICB7IG1heE1tOiA0LCBwcmljZVBlclRvbjogNzUwMDAgfSxcbiAgICAgICAgeyBtYXhNbTogOCwgcHJpY2VQZXJUb246IDcyMDAwIH0sXG4gICAgICAgIHsgbWF4TW06IEluZmluaXR5LCBwcmljZVBlclRvbjogNzAwMDAgfSxcbiAgICAgIF0sXG4gICAgICBub1ppbmM6IGZhbHNlLFxuICAgIH0sXG4gICAgeyBpZDogXCIwOWcyc1wiLCBuYW1lOiBcIjA5XHUwNDEzMlx1MDQyMSAoXHUwNDNEXHUwNDM4XHUwNDM3XHUwNDNBXHUwNDNFXHUwNDNCXHUwNDM1XHUwNDMzXHUwNDM4XHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDNEXHUwNDMwXHUwNDRGKVwiLCBkZW5zaXR5OiA3ODUwLCBwcmljZVBlclRvbjogODIwMDAsIG5vWmluYzogZmFsc2UgfSxcbiAgICB7IGlkOiBcImlub3hcIiwgbmFtZTogXCJcdTA0MURcdTA0MzVcdTA0NDBcdTA0MzZcdTA0MzBcdTA0MzJcdTA0MzVcdTA0MzlcdTA0M0FcdTA0MzAgQUlTSSAzMDRcIiwgZGVuc2l0eTogNzkwMCwgcHJpY2VQZXJUb246IDI2MDAwMCwgbm9aaW5jOiB0cnVlIH0sXG4gICAgeyBpZDogXCJhbHVcIiwgbmFtZTogXCJcdTA0MTBcdTA0M0JcdTA0NEVcdTA0M0NcdTA0MzhcdTA0M0RcdTA0MzhcdTA0MzkgXHUwNDEwXHUwNDFDXHUwNDMzXCIsIGRlbnNpdHk6IDI3MDAsIHByaWNlUGVyVG9uOiAzMjAwMDAsIG5vWmluYzogdHJ1ZSB9LFxuICBdO1xufVxuXG4vKiogXHUwNDIxXHUwNDQyXHUwNDMwXHUwNDNEXHUwNDM0XHUwNDMwXHUwNDQwXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0MiBcdTA0M0ZcdTA0M0UgXHUwNDQzXHUwNDNDXHUwNDNFXHUwNDNCXHUwNDQ3XHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRFLCBcdTA0M0NcdTA0M0MgKi9cbmV4cG9ydCBmdW5jdGlvbiBkZWZhdWx0U2hlZXQoKSB7XG4gIHJldHVybiB7IHc6IDEyNTAsIGg6IDI1MDAsIGtlcmY6IDMgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVDaXBoZXJpdiwgY3JlYXRlRGVjaXBoZXJpdiwgcmFuZG9tQnl0ZXMsIGNyZWF0ZUhhc2ggfSBmcm9tIFwibm9kZTpjcnlwdG9cIjtcblxuY29uc3QgU0VDUkVUID0gXCJyYXNjaGV0LWFwcDo6b2Mtc2s6OnYxXCI7XG5cbmZ1bmN0aW9uIGtleUJ5dGVzKCk6IEJ1ZmZlciB7XG4gIHJldHVybiBjcmVhdGVIYXNoKFwic2hhMjU2XCIpLnVwZGF0ZShTRUNSRVQpLmRpZ2VzdCgpO1xufVxuXG4vKiogXHUwNDI4XHUwNDM4XHUwNDQ0XHUwNDQwXHUwNDQzXHUwNDM1XHUwNDQyIFx1MDQ0MVx1MDQzNVx1MDQzQVx1MDQ0MFx1MDQzNVx1MDQ0MiBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDQ1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzRFx1MDQzMCBcdTA0MzRcdTA0MzhcdTA0NDFcdTA0M0FcdTA0MzU6IFx1MDBBQmVuYzpcdTAwQkIgKyBiYXNlNjQoaXYgKyBjaXBoZXJ0ZXh0KSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGVuY3J5cHRTZWNyZXQocGxhaW46IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IGl2ID0gcmFuZG9tQnl0ZXMoMTIpO1xuICBjb25zdCBjaXBoZXIgPSBjcmVhdGVDaXBoZXJpdihcImFlcy0yNTYtZ2NtXCIsIGtleUJ5dGVzKCksIGl2KTtcbiAgY29uc3QgZW5jID0gQnVmZmVyLmNvbmNhdChbY2lwaGVyLnVwZGF0ZShwbGFpbiwgXCJ1dGY4XCIpLCBjaXBoZXIuZmluYWwoKV0pO1xuICBjb25zdCB0YWcgPSBjaXBoZXIuZ2V0QXV0aFRhZygpO1xuICByZXR1cm4gYGVuYzoke0J1ZmZlci5jb25jYXQoW2l2LCB0YWcsIGVuY10pLnRvU3RyaW5nKFwiYmFzZTY0XCIpfWA7XG59XG5cbi8qKiBcdTA0MjBcdTA0MzBcdTA0NDFcdTA0NDhcdTA0MzhcdTA0NDRcdTA0NDBcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzJcdTA0MzBcdTA0MzVcdTA0NDIgXHUwMEFCZW5jOlx1MjAyNlx1MDBCQjsgXHUwNDNFXHUwNDMxXHUwNDRCXHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0Mlx1MDQzNVx1MDQzQVx1MDQ0MVx1MDQ0MiBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNBXHUwNDMwXHUwNDNBIFx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0QyAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlY3J5cHRTZWNyZXQoc3RvcmVkOiBzdHJpbmcpOiBzdHJpbmcge1xuICBpZiAoIXN0b3JlZC5zdGFydHNXaXRoKFwiZW5jOlwiKSkgcmV0dXJuIHN0b3JlZDtcbiAgY29uc3QgYnVmID0gQnVmZmVyLmZyb20oc3RvcmVkLnNsaWNlKDQpLCBcImJhc2U2NFwiKTtcbiAgY29uc3QgaXYgPSBidWYuc3ViYXJyYXkoMCwgMTIpO1xuICBjb25zdCB0YWcgPSBidWYuc3ViYXJyYXkoMTIsIDI4KTtcbiAgY29uc3QgZW5jID0gYnVmLnN1YmFycmF5KDI4KTtcbiAgY29uc3QgZGVjaXBoZXIgPSBjcmVhdGVEZWNpcGhlcml2KFwiYWVzLTI1Ni1nY21cIiwga2V5Qnl0ZXMoKSwgaXYpO1xuICBkZWNpcGhlci5zZXRBdXRoVGFnKHRhZyk7XG4gIHJldHVybiBCdWZmZXIuY29uY2F0KFtkZWNpcGhlci51cGRhdGUoZW5jKSwgZGVjaXBoZXIuZmluYWwoKV0pLnRvU3RyaW5nKFwidXRmOFwiKTtcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBLCtDQUFBQSxVQUFBQyxTQUFBO0FBQUEsTUFBQyxTQUFTLEdBQUUsR0FBRTtBQUFDLGtCQUFVLE9BQU9ELFlBQVMsWUFBVSxPQUFPQyxVQUFPQSxRQUFPLFVBQVEsRUFBRSxJQUFFLGNBQVksT0FBTyxVQUFRLE9BQU8sTUFBSSxPQUFPLENBQUMsR0FBRSxDQUFDLElBQUUsWUFBVSxPQUFPRCxXQUFRQSxTQUFRLFlBQVUsRUFBRSxJQUFFLEVBQUUsWUFBVSxFQUFFO0FBQUEsSUFBQyxHQUFFLGVBQWEsT0FBTyxPQUFLLE9BQUtBLFdBQU0sV0FBVTtBQUFDLGNBQU8sTUFBSTtBQUFDLFlBQUksSUFBRSxFQUFDLElBQUcsU0FBU0UsSUFBRUMsSUFBRUMsSUFBRTtBQUFDLGNBQUlDLElBQUU7QUFBRSxZQUFDLFNBQVMsR0FBRSxHQUFFO0FBQUM7QUFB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TUFBSSxTQUFTQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFdBQVdDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUksU0FBU0MsRUFBQyxJQUFFRCxNQUFHLE9BQUtBLE1BQUcsT0FBSSxTQUFTQSxJQUFFO0FBQUMsa0JBQUcsUUFBTUEsR0FBRSxRQUFNO0FBQUcsa0JBQUcsUUFBTUEsR0FBRSxRQUFNO0FBQUcsb0JBQU0sVUFBVSxhQUFXQSxLQUFFLGtDQUFrQztBQUFBLFlBQUMsR0FBRUMsRUFBQyxJQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSUMsS0FBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUksU0FBU0MsRUFBQyxJQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSUMsS0FBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUksU0FBU0MsRUFBQyxJQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSUMsS0FBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUksU0FBU0MsRUFBQyxJQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSUMsS0FBRUQsTUFBRyxPQUFLQSxNQUFHLE1BQUksU0FBU0MsRUFBQyxJQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSSxXQUFXQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxPQUFLLFFBQU1BLE1BQUdBLE1BQUcsT0FBS0EsTUFBRyxPQUFLQyxLQUFFRCxNQUFHLFFBQU1BLE1BQUcsT0FBSyxXQUFXQyxFQUFDLElBQUVELE1BQUcsUUFBTUEsTUFBRyxPQUFLLFNBQVNDLEVBQUMsS0FBRyxRQUFRLElBQUksd0RBQXVELEVBQUMsTUFBS0QsSUFBRSxPQUFNQyxHQUFDLENBQUMsR0FBRUE7QUFBQSxVQUFFO0FBQUMsZ0JBQU0sSUFBRSxDQUFDLEdBQUUsVUFBUyxVQUFTLE9BQU0sT0FBTSxLQUFJLFVBQVMsVUFBUyxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxNQUFLLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxNQUFLLFNBQVEsTUFBSyxTQUFRLE1BQUssU0FBUSxLQUFJLFNBQVEsS0FBSSxTQUFRLEtBQUksU0FBUSxLQUFJLFNBQVEsSUFBRyxTQUFRLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFFBQVE7QUFBRSxtQkFBUyxFQUFFRCxJQUFFO0FBQUMsa0JBQU1DLEtBQUUsQ0FBQztBQUFFLFlBQUFELEdBQUUsT0FBTztBQUFFLGdCQUFJRSxLQUFFRixHQUFFLEtBQUssR0FBRUcsS0FBRUQsR0FBRTtBQUFLLGdCQUFHRCxHQUFFLElBQUVDLEdBQUUsT0FBTUMsTUFBRyxJQUFHRCxLQUFFRixHQUFFLEtBQUssR0FBRUUsR0FBRSxRQUFNQyxHQUFFLE9BQU0sSUFBSSxNQUFNLHlDQUF1Q0EsS0FBRSxjQUFZRCxHQUFFLE9BQUssR0FBRztBQUFFLG1CQUFPRCxHQUFFLElBQUVDLEdBQUUsT0FBTUMsTUFBRyxJQUFHRCxLQUFFRixHQUFFLEtBQUssR0FBRUUsR0FBRSxRQUFNQyxNQUFHSCxHQUFFLE9BQU8sR0FBRUMsT0FBSUEsR0FBRSxJQUFFQyxHQUFFLE9BQU1EO0FBQUEsVUFBRTtBQUFDLG1CQUFTLEVBQUVELElBQUVDLElBQUVDLElBQUU7QUFBQyxvQkFBT0QsR0FBRSxNQUFLO0FBQUEsY0FBQyxLQUFLO0FBQUUsZ0JBQUFELEdBQUUsT0FBS0MsR0FBRTtBQUFNO0FBQUEsY0FBTSxLQUFLO0FBQUUsZ0JBQUFELEdBQUUsU0FBT0MsR0FBRTtBQUFNO0FBQUEsY0FBTSxLQUFLO0FBQUUsZ0JBQUFELEdBQUUsV0FBU0MsR0FBRTtBQUFNO0FBQUEsY0FBTSxLQUFLO0FBQUUsZ0JBQUFELEdBQUUsUUFBTUMsR0FBRTtBQUFNO0FBQUEsY0FBTSxLQUFLO0FBQUcsZ0JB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QU8sT0FBS0EsR0FBRSxPQUFLTixLQUFFLEVBQUMsR0FBRU0sR0FBRSxNQUFLLElBQUUsT0FBS0EsR0FBRSxPQUFLTixHQUFFLElBQUVNLEdBQUUsUUFBTSxPQUFLQSxHQUFFLE9BQUtOLEdBQUUsSUFBRU0sR0FBRSxRQUFNTixLQUFFTSxHQUFFLE9BQU1BLEtBQUVELEdBQUUsS0FBSztBQUFBLGdCQUFDO0FBQUMsdUJBQU9DLEtBQUVELEdBQUUsS0FBSyxHQUFFSjtBQUFBLGNBQUM7QUFBQyx1QkFBU00sS0FBRztBQUFDLHNCQUFNUixLQUFFLENBQUM7QUFBRSxxQkFBSU8sS0FBRUQsR0FBRSxLQUFLLEdBQUUsVUFBUUMsR0FBRSxTQUFPLENBQUMsRUFBRUEsSUFBRSxHQUFFLFFBQVEsSUFBRyxLQUFHLEVBQUVBLElBQUUsR0FBRSxPQUFPLEdBQUU7QUFBQyxvQkFBRSxFQUFFLE1BQU0sU0FBUztBQUFFLHdCQUFNTixLQUFFUSxHQUFFO0FBQUUsb0JBQUUsRUFBRSxNQUFNLEdBQUcsR0FBRUcsR0FBRVgsRUFBQyxHQUFFQSxHQUFFLE9BQUtELEdBQUVDLEdBQUUsSUFBSSxJQUFFQSxLQUFFLEVBQUUsRUFBRSxNQUFNLHdCQUFzQkEsR0FBRSxTQUFPLHNCQUFzQjtBQUFBLGdCQUFDLE1BQU0sR0FBRU0sRUFBQyxHQUFFQSxLQUFFRCxHQUFFLEtBQUs7QUFBRSx1QkFBT047QUFBQSxjQUFDO0FBQUMsdUJBQVNTLEtBQUc7QUFBQyxzQkFBTVQsS0FBRSxDQUFDO0FBQUUscUJBQUlPLEtBQUVELEdBQUUsS0FBSyxHQUFFLFVBQVFDLEdBQUUsU0FBTztBQUFDLDBCQUFPQSxHQUFFLE1BQUs7QUFBQSxvQkFBQyxLQUFLO0FBQUUsc0JBQUFQLEdBQUUsV0FBU08sR0FBRSxPQUFNQSxLQUFFRCxHQUFFLEtBQUs7QUFBRTtBQUFBLG9CQUFNLEtBQUs7QUFBRSxzQkFBQU4sR0FBRSxPQUFLTyxHQUFFLE9BQU1BLEtBQUVELEdBQUUsS0FBSztBQUFFO0FBQUEsb0JBQU0sS0FBSztBQUFFLHNCQUFBTixHQUFFLFFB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LFFBQ1gsZ0NBQWdDLG1CQUFtQixRQUFRLElBQUksQ0FBQztBQUFBLE1BQ2xFO0FBQ0EsWUFBTSxNQUFNLE1BQU0sT0FBTyxZQUFZLFdBQVcsRUFBRSxpQkFBaUIsTUFBTSxVQUFVLEtBQUssQ0FBQztBQUN6RixzQkFBQUMsUUFBRyxjQUFjLFVBQVUsT0FBTyxLQUFLLEdBQUcsQ0FBQztBQUMzQyxhQUFPLEVBQUUsTUFBTSxTQUFTO0FBQUEsSUFDMUIsVUFBRTtBQUNBLGFBQU8sUUFBUTtBQUFBLElBQ2pCO0FBQUEsRUFDRixDQUFDO0FBQ0g7QUFFQSxTQUFTLGVBQWU7QUFDdEIsUUFBTSxJQUFJLDhCQUFjO0FBQUEsSUFDdEIsT0FBTztBQUFBLElBQ1AsUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsV0FBVztBQUFBLElBQ1gsaUJBQWlCO0FBQUEsSUFDakIsaUJBQWlCO0FBQUEsSUFDakIsZ0JBQWdCO0FBQUEsTUFDZCxTQUFTLGtCQUFBRCxRQUFLLEtBQUssV0FBVyxhQUFhO0FBQUEsTUFDM0Msa0JBQWtCO0FBQUEsTUFDbEIsaUJBQWlCO0FBQUEsSUFDbkI7QUFBQSxFQUNGLENBQUM7QUFFRCxNQUFJLE9BQU87QUFDVCxRQUFJLFFBQVEsdUJBQXVCO0FBQ25DLFFBQUksWUFBWSxhQUFhLEVBQUUsTUFBTSxTQUFTLENBQUM7QUFBQSxFQUNqRCxPQUFPO0FBQ0wsUUFBSSxTQUFTLGtCQUFBQSxRQUFLLEtBQUssV0FBVyxNQUFNLFFBQVEsWUFBWSxDQUFDO0FBQUEsRUFDL0Q7QUFDRjtBQUVBLG9CQUFJLFVBQVUsRUFBRSxLQUFLLE1BQU07QUFDekIsY0FBWTtBQUNaLGVBQWE7QUFDYixzQkFBSSxHQUFHLFlBQVksTUFBTTtBQUN2QixRQUFJLDhCQUFjLGNBQWMsRUFBRSxXQUFXLEVBQUcsY0FBYTtBQUFBLEVBQy9ELENBQUM7QUFDSCxDQUFDO0FBRUQsb0JBQUksR0FBRyxxQkFBcUIsTUFBTTtBQUNoQyxNQUFJLFFBQVEsYUFBYSxTQUFVLHFCQUFJLEtBQUs7QUFDOUMsQ0FBQzsiLAogICJuYW1lcyI6IFsiZXhwb3J0cyIsICJtb2R1bGUiLCAiZSIsICJhIiwgInQiLCAiciIsICJuIiwgInMiLCAibyIsICJsIiwgInUiLCAiZCIsICJjIiwgImkiLCAiaCIsICJ4IiwgImsiLCAidiIsICJmIiwgInAiLCAiYiIsICJpbXBvcnRfbm9kZV9wYXRoIiwgImltcG9ydF9ub2RlX2ZzIiwgIkR4ZlBhcnNlciIsICJmcyIsICJwYXRoIiwgImRiIiwgInBhdGgiLCAiZnMiXQp9Cg==
