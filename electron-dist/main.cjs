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
    cutPerMeter: 35,
    bendEach: 40,
    weldPerMeter: 800,
    zincPerTon: 36e3,
    markupPct: 0,
    pierceEach: 10,
    cutThicknessK: [
      { maxMm: 2, k: 0.8 },
      { maxMm: 6, k: 1 },
      { maxMm: 12, k: 1.4 },
      { maxMm: Infinity, k: 2 }
    ],
    weldLegK: [
      { legMm: 3, k: 0.8 },
      { legMm: 4, k: 1 },
      { legMm: 5, k: 1.3 },
      { legMm: Infinity, k: 1.7 }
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

// src/core/store.ts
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
function getSettings(db2) {
  const s = load(db2).settings ?? {
    apiKey: "",
    model: "subq-savant-1.4-free",
    tariffs: defaultTariffs(),
    materials: defaultMaterials(),
    sheet: defaultSheet()
  };
  return { ...s, sheet: s.sheet ?? defaultSheet() };
}
function saveSettings(db2, s) {
  const store = load(db2);
  store.settings = s;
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
  import_electron.ipcMain.handle("settings:get", () => getSettings(openDb()));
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
  import_electron.ipcMain.handle("ai:models", async (_e, rawKey) => {
    const key = String(rawKey ?? "").trim();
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL2R4Zi1wYXJzZXIvZGlzdC9keGYtcGFyc2VyLmpzIiwgIi4uL2VsZWN0cm9uL21haW4udHMiLCAiLi4vZWxlY3Ryb24vemVuLnRzIiwgIi4uL3NyYy9jb3JlL2R4Zi50cyIsICIuLi9zcmMvY29yZS9zdG9yZS50cyIsICIuLi9zcmMvY29yZS9kZWZhdWx0cy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiIWZ1bmN0aW9uKGUsYSl7XCJvYmplY3RcIj09dHlwZW9mIGV4cG9ydHMmJlwib2JqZWN0XCI9PXR5cGVvZiBtb2R1bGU/bW9kdWxlLmV4cG9ydHM9YSgpOlwiZnVuY3Rpb25cIj09dHlwZW9mIGRlZmluZSYmZGVmaW5lLmFtZD9kZWZpbmUoW10sYSk6XCJvYmplY3RcIj09dHlwZW9mIGV4cG9ydHM/ZXhwb3J0cy5EeGZQYXJzZXI9YSgpOmUuRHhmUGFyc2VyPWEoKX0oXCJ1bmRlZmluZWRcIiE9dHlwZW9mIHNlbGY/c2VsZjp0aGlzLChmdW5jdGlvbigpe3JldHVybigoKT0+e3ZhciBlPXs0MzpmdW5jdGlvbihlLGEsdCl7dmFyIHIsbjshZnVuY3Rpb24ocyxvKXtcInVzZSBzdHJpY3RcIjt2b2lkIDA9PT0obj1cImZ1bmN0aW9uXCI9PXR5cGVvZihyPWZ1bmN0aW9uKCl7dmFyIGU9ZnVuY3Rpb24oKXt9LGE9XCJ1bmRlZmluZWRcIix0PXR5cGVvZiB3aW5kb3chPT1hJiZ0eXBlb2Ygd2luZG93Lm5hdmlnYXRvciE9PWEmJi9UcmlkZW50XFwvfE1TSUUgLy50ZXN0KHdpbmRvdy5uYXZpZ2F0b3IudXNlckFnZW50KSxyPVtcInRyYWNlXCIsXCJkZWJ1Z1wiLFwiaW5mb1wiLFwid2FyblwiLFwiZXJyb3JcIl07ZnVuY3Rpb24gbihlLGEpe3ZhciB0PWVbYV07aWYoXCJmdW5jdGlvblwiPT10eXBlb2YgdC5iaW5kKXJldHVybiB0LmJpbmQoZSk7dHJ5e3JldHVybiBGdW5jdGlvbi5wcm90b3R5cGUuYmluZC5jYWxsKHQsZSl9Y2F0Y2goYSl7cmV0dXJuIGZ1bmN0aW9uKCl7cmV0dXJuIEZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5hcHBseSh0LFtlLGFyZ3VtZW50c10pfX19ZnVuY3Rpb24gcygpe2NvbnNvbGUubG9nJiYoY29uc29sZS5sb2cuYXBwbHk/Y29uc29sZS5sb2cuYXBwbHkoY29uc29sZSxhcmd1bWVudHMpOkZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseS5hcHBseShjb25zb2xlLmxvZyxbY29uc29sZSxhcmd1bWVudHNdKSksY29uc29sZS50cmFjZSYmY29uc29sZS50cmFjZSgpfWZ1bmN0aW9uIG8ocil7cmV0dXJuXCJkZWJ1Z1wiPT09ciYmKHI9XCJsb2dcIiksdHlwZW9mIGNvbnNvbGUhPT1hJiYoXCJ0cmFjZVwiPT09ciYmdD9zOnZvaWQgMCE9PWNvbnNvbGVbcl0/bihjb25zb2xlLHIpOnZvaWQgMCE9PWNvbnNvbGUubG9nP24oY29uc29sZSxcImxvZ1wiKTplKX1mdW5jdGlvbiBjKGEsdCl7Zm9yKHZhciBuPTA7bjxyLmxlbmd0aDtuKyspe3ZhciBzPXJbbl07dGhpc1tzXT1uPGE/ZTp0aGlzLm1ldGhvZEZhY3RvcnkocyxhLHQpfXRoaXMubG9nPXRoaXMuZGVidWd9ZnVuY3Rpb24gbChlLHQscil7cmV0dXJuIGZ1bmN0aW9uKCl7dHlwZW9mIGNvbnNvbGUhPT1hJiYoYy5jYWxsKHRoaXMsdCxyKSx0aGlzW2VdLmFwcGx5KHRoaXMsYXJndW1lbnRzKSl9fWZ1bmN0aW9uIGkoZSxhLHQpe3JldHVybiBvKGUpfHxsLmFwcGx5KHRoaXMsYXJndW1lbnRzKX1mdW5jdGlvbiB1KGUsdCxuKXt2YXIgcyxvPXRoaXMsbD1cImxvZ2xldmVsXCI7ZnVuY3Rpb24gdSgpe3ZhciBlO2lmKHR5cGVvZiB3aW5kb3chPT1hJiZsKXt0cnl7ZT13aW5kb3cubG9jYWxTdG9yYWdlW2xdfWNhdGNoKGUpe31pZih0eXBlb2YgZT09PWEpdHJ5e3ZhciB0PXdpbmRvdy5kb2N1bWVudC5jb29raWUscj10LmluZGV4T2YoZW5jb2RlVVJJQ29tcG9uZW50KGwpK1wiPVwiKTstMSE9PXImJihlPS9eKFteO10rKS8uZXhlYyh0LnNsaWNlKHIpKVsxXSl9Y2F0Y2goZSl7fXJldHVybiB2b2lkIDA9PT1vLmxldmVsc1tlXSYmKGU9dm9pZCAwKSxlfX1cInN0cmluZ1wiPT10eXBlb2YgZT9sKz1cIjpcIitlOlwic3ltYm9sXCI9PXR5cGVvZiBlJiYobD12b2lkIDApLG8ubmFtZT1lLG8ubGV2ZWxzPXtUUkFDRTowLERFQlVHOjEsSU5GTzoyLFdBUk46MyxFUlJPUjo0LFNJTEVOVDo1fSxvLm1ldGhvZEZhY3Rvcnk9bnx8aSxvLmdldExldmVsPWZ1bmN0aW9uKCl7cmV0dXJuIHN9LG8uc2V0TGV2ZWw9ZnVuY3Rpb24odCxuKXtpZihcInN0cmluZ1wiPT10eXBlb2YgdCYmdm9pZCAwIT09by5sZXZlbHNbdC50b1VwcGVyQ2FzZSgpXSYmKHQ9by5sZXZlbHNbdC50b1VwcGVyQ2FzZSgpXSksIShcIm51bWJlclwiPT10eXBlb2YgdCYmdD49MCYmdDw9by5sZXZlbHMuU0lMRU5UKSl0aHJvd1wibG9nLnNldExldmVsKCkgY2FsbGVkIHdpdGggaW52YWxpZCBsZXZlbDogXCIrdDtpZihzPXQsITEhPT1uJiZmdW5jdGlvbihlKXt2YXIgdD0ocltlXXx8XCJzaWxlbnRcIikudG9VcHBlckNhc2UoKTtpZih0eXBlb2Ygd2luZG93IT09YSYmbCl7dHJ5e3JldHVybiB2b2lkKHdpbmRvdy5sb2NhbFN0b3JhZ2VbbF09dCl9Y2F0Y2goZSl7fXRyeXt3aW5kb3cuZG9jdW1lbnQuY29va2llPWVuY29kZVVSSUNvbXBvbmVudChsKStcIj1cIit0K1wiO1wifWNhdGNoKGUpe319fSh0KSxjLmNhbGwobyx0LGUpLHR5cGVvZiBjb25zb2xlPT09YSYmdDxvLmxldmVscy5TSUxFTlQpcmV0dXJuXCJObyBjb25zb2xlIGF2YWlsYWJsZSBmb3IgbG9nZ2luZ1wifSxvLnNldERlZmF1bHRMZXZlbD1mdW5jdGlvbihlKXt1KCl8fG8uc2V0TGV2ZWwoZSwhMSl9LG8uZW5hYmxlQWxsPWZ1bmN0aW9uKGUpe28uc2V0TGV2ZWwoby5sZXZlbHMuVFJBQ0UsZSl9LG8uZGlzYWJsZUFsbD1mdW5jdGlvbihlKXtvLnNldExldmVsKG8ubGV2ZWxzLlNJTEVOVCxlKX07dmFyIGQ9dSgpO251bGw9PWQmJihkPW51bGw9PXQ/XCJXQVJOXCI6dCksby5zZXRMZXZlbChkLCExKX12YXIgZD1uZXcgdSx2PXt9O2QuZ2V0TG9nZ2VyPWZ1bmN0aW9uKGUpe2lmKFwic3ltYm9sXCIhPXR5cGVvZiBlJiZcInN0cmluZ1wiIT10eXBlb2YgZXx8XCJcIj09PWUpdGhyb3cgbmV3IFR5cGVFcnJvcihcIllvdSBtdXN0IHN1cHBseSBhIG5hbWUgd2hlbiBjcmVhdGluZyBhIGxvZ2dlci5cIik7dmFyIGE9dltlXTtyZXR1cm4gYXx8KGE9dltlXT1uZXcgdShlLGQuZ2V0TGV2ZWwoKSxkLm1ldGhvZEZhY3RvcnkpKSxhfTt2YXIgYj10eXBlb2Ygd2luZG93IT09YT93aW5kb3cubG9nOnZvaWQgMDtyZXR1cm4gZC5ub0NvbmZsaWN0PWZ1bmN0aW9uKCl7cmV0dXJuIHR5cGVvZiB3aW5kb3chPT1hJiZ3aW5kb3cubG9nPT09ZCYmKHdpbmRvdy5sb2c9YiksZH0sZC5nZXRMb2dnZXJzPWZ1bmN0aW9uKCl7cmV0dXJuIHZ9LGQuZGVmYXVsdD1kLGR9KT9yLmNhbGwoYSx0LGEsZSk6cil8fChlLmV4cG9ydHM9bil9KCl9fSxhPXt9O2Z1bmN0aW9uIHQocil7dmFyIG49YVtyXTtpZih2b2lkIDAhPT1uKXJldHVybiBuLmV4cG9ydHM7dmFyIHM9YVtyXT17ZXhwb3J0czp7fX07cmV0dXJuIGVbcl0uY2FsbChzLmV4cG9ydHMscyxzLmV4cG9ydHMsdCkscy5leHBvcnRzfXQubj1lPT57dmFyIGE9ZSYmZS5fX2VzTW9kdWxlPygpPT5lLmRlZmF1bHQ6KCk9PmU7cmV0dXJuIHQuZChhLHthfSksYX0sdC5kPShlLGEpPT57Zm9yKHZhciByIGluIGEpdC5vKGEscikmJiF0Lm8oZSxyKSYmT2JqZWN0LmRlZmluZVByb3BlcnR5KGUscix7ZW51bWVyYWJsZTohMCxnZXQ6YVtyXX0pfSx0Lm89KGUsYSk9Pk9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChlLGEpO3ZhciByPXt9O3JldHVybigoKT0+e1widXNlIHN0cmljdFwiO3QuZChyLHtEeGZQYXJzZXI6KCk9PlR9KTtjbGFzcyBle2NvbnN0cnVjdG9yKGUpe3RoaXMuX3BvaW50ZXI9MCx0aGlzLl9lb2Y9ITEsdGhpcy5fZGF0YT1lfW5leHQoKXtpZighdGhpcy5oYXNOZXh0KCkpdGhyb3cgdGhpcy5fZW9mP25ldyBFcnJvcihcIkNhbm5vdCBjYWxsICduZXh0JyBhZnRlciBFT0YgZ3JvdXAgaGFzIGJlZW4gcmVhZFwiKTpuZXcgRXJyb3IoXCJVbmV4cGVjdGVkIGVuZCBvZiBpbnB1dDogRU9GIGdyb3VwIG5vdCByZWFkIGJlZm9yZSBlbmQgb2YgZmlsZS4gRW5kZWQgb24gY29kZSBcIit0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKTtjb25zdCBlPXtjb2RlOnBhcnNlSW50KHRoaXMuX2RhdGFbdGhpcy5fcG9pbnRlcl0pfTtyZXR1cm4gdGhpcy5fcG9pbnRlcisrLGUudmFsdWU9YShlLmNvZGUsdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXS50cmltKCkpLHRoaXMuX3BvaW50ZXIrKywwPT09ZS5jb2RlJiZcIkVPRlwiPT09ZS52YWx1ZSYmKHRoaXMuX2VvZj0hMCksdGhpcy5sYXN0UmVhZEdyb3VwPWUsZX1wZWVrKCl7aWYoIXRoaXMuaGFzTmV4dCgpKXRocm93IHRoaXMuX2VvZj9uZXcgRXJyb3IoXCJDYW5ub3QgY2FsbCAnbmV4dCcgYWZ0ZXIgRU9GIGdyb3VwIGhhcyBiZWVuIHJlYWRcIik6bmV3IEVycm9yKFwiVW5leHBlY3RlZCBlbmQgb2YgaW5wdXQ6IEVPRiBncm91cCBub3QgcmVhZCBiZWZvcmUgZW5kIG9mIGZpbGUuIEVuZGVkIG9uIGNvZGUgXCIrdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyXSk7Y29uc3QgZT17Y29kZTpwYXJzZUludCh0aGlzLl9kYXRhW3RoaXMuX3BvaW50ZXJdKX07cmV0dXJuIGUudmFsdWU9YShlLmNvZGUsdGhpcy5fZGF0YVt0aGlzLl9wb2ludGVyKzFdLnRyaW0oKSksZX1yZXdpbmQoZT0xKXt0aGlzLl9wb2ludGVyPXRoaXMuX3BvaW50ZXItMiplfWhhc05leHQoKXtyZXR1cm4hKHRoaXMuX2VvZnx8dGhpcy5fcG9pbnRlcj50aGlzLl9kYXRhLmxlbmd0aC0yKX1pc0VPRigpe3JldHVybiB0aGlzLl9lb2Z9fWZ1bmN0aW9uIGEoZSxhKXtyZXR1cm4gZTw9OT9hOmU+PTEwJiZlPD01OT9wYXJzZUZsb2F0KGEpOmU+PTYwJiZlPD05OT9wYXJzZUludChhKTplPj0xMDAmJmU8PTEwOT9hOmU+PTExMCYmZTw9MTQ5P3BhcnNlRmxvYXQoYSk6ZT49MTYwJiZlPD0xNzk/cGFyc2VJbnQoYSk6ZT49MjEwJiZlPD0yMzk/cGFyc2VGbG9hdChhKTplPj0yNzAmJmU8PTI4OT9wYXJzZUludChhKTplPj0yOTAmJmU8PTI5OT9mdW5jdGlvbihlKXtpZihcIjBcIj09PWUpcmV0dXJuITE7aWYoXCIxXCI9PT1lKXJldHVybiEwO3Rocm93IFR5cGVFcnJvcihcIlN0cmluZyAnXCIrZStcIicgY2Fubm90IGJlIGNhc3QgdG8gQm9vbGVhbiB0eXBlXCIpfShhKTplPj0zMDAmJmU8PTM2OT9hOmU+PTM3MCYmZTw9Mzg5P3BhcnNlSW50KGEpOmU+PTM5MCYmZTw9Mzk5P2E6ZT49NDAwJiZlPD00MDk/cGFyc2VJbnQoYSk6ZT49NDEwJiZlPD00MTk/YTplPj00MjAmJmU8PTQyOT9wYXJzZUludChhKTplPj00MzAmJmU8PTQzOT9hOmU+PTQ0MCYmZTw9NDU5P3BhcnNlSW50KGEpOmU+PTQ2MCYmZTw9NDY5P3BhcnNlRmxvYXQoYSk6ZT49NDcwJiZlPD00ODF8fDk5OT09PWV8fGU+PTFlMyYmZTw9MTAwOT9hOmU+PTEwMTAmJmU8PTEwNTk/cGFyc2VGbG9hdChhKTplPj0xMDYwJiZlPD0xMDcxP3BhcnNlSW50KGEpOihjb25zb2xlLmxvZyhcIldBUk5JTkc6IEdyb3VwIGNvZGUgZG9lcyBub3QgaGF2ZSBhIGRlZmluZWQgdHlwZTogJWpcIix7Y29kZTplLHZhbHVlOmF9KSxhKX1jb25zdCBuPVswLDE2NzExNjgwLDE2Nzc2OTYwLDY1MjgwLDY1NTM1LDI1NSwxNjcxMTkzNSwxNjc3NzIxNSw4NDIxNTA0LDEyNjMyMjU2LDE2NzExNjgwLDE2NzQ0MzE5LDEzMzY5MzQ0LDEzMzk1NTU4LDEwMDI3MDA4LDEwMDQ2NTQwLDgzMjMwNzIsODMzOTI2Myw0OTgwNzM2LDQ5OTA1MDIsMTY3Mjc4MDgsMTY3NTI1MTEsMTMzODI0MDAsMTM0MDE5NTgsMTAwMzY3MzYsMTAwNTE0MDQsODMzMTAwOCw4MzQzMzU5LDQ5ODU2MDAsNDk5MjgwNiwxNjc0NDE5MiwxNjc2MDcwMywxMzM5NTQ1NiwxMzQwODYxNCwxMDA0NjQ2NCwxMDA1NjI2OCw4MzM5MjAwLDgzNDc0NTUsNDk5MDQ2NCw0OTk1MzY2LDE2NzYwNTc2LDE2NzY4ODk1LDEzNDA4NTEyLDEzNDE1MDE0LDEwMDU2MTkyLDEwMDYxMTMyLDgzNDczOTIsODM1MTU1MSw0OTk1MzI4LDQ5OTc2NzAsMTY3NzY5NjAsMTY3NzcwODcsMTM0MjE1NjgsMTM0MjE2NzAsMTAwMDAzODQsMTAwMDA0NjAsODM1NTU4NCw4MzU1NjQ3LDUwMDAxOTIsNTAwMDIzMCwxMjU4MjY1NiwxNDY3OTkzNSwxMDA3OTIzMiwxMTcxNzczNCw3NTEwMDE2LDg3NTUyNzYsNjI1ODQzMiw3MzA3MDcxLDM3NTUwMDgsNDM0NDg3MCw4Mzg4MzUyLDEyNTgyNzgzLDY3MzY4OTYsMTAwNzkzMzQsNTAxOTY0OCw3NTEwMDkyLDQxNjEyODAsNjI1ODQ5NSwyNTA5ODI0LDM3NTUwNDYsNDE5NDA0OCwxMDQ4NTYzMSwzMzk0NTYwLDgzNzUzOTgsMjUyOTI4MCw2MjY0OTA4LDIwNjQxMjgsNTIwOTkxOSwxMjY0NjQwLDMwOTk2ODYsNjUyODAsODM4ODQ3OSw1MjIyNCw2NzM2OTk4LDM4OTEyLDUwMTk3MjQsMzI1MTIsNDE2MTM0MywxOTQ1NiwyNTA5ODYyLDY1MzQzLDgzODg1MTEsNTIyNzUsNjczNzAyMywzODk1MCw1MDE5NzQzLDMyNTQzLDQxNjEzNTksMTk0NzUsMjUwOTg3MSw2NTQwNyw4Mzg4NTQzLDUyMzI2LDY3MzcwNDksMzg5ODgsNTAxOTc2MiwzMjU3NSw0MTYxMzc1LDE5NDk0LDI1MDk4ODEsNjU0NzEsODM4ODU3NSw1MjM3Nyw2NzM3MDc0LDM5MDI2LDUwMTk3ODEsMzI2MDcsNDE2MTM5MSwxOTUxMywyNTA5ODkwLDY1NTM1LDgzODg2MDcsNTI0MjgsNjczNzEwMCwzOTA2NCw1MDE5ODAwLDMyNjM5LDQxNjE0MDcsMTk1MzIsMjUwOTkwMCw0OTE1MSw4MzgwNDE1LDM5MzcyLDY3MzA0NDQsMjkzMzYsNTAxNDkzNiwyNDQ0Nyw0MTU3MzExLDE0NjY4LDI1MDczNDAsMzI3NjcsODM3MjIyMywyNjMxNiw2NzI0MDQ0LDE5NjA4LDUwMTAwNzIsMTYyNTUsNDE1MzIxNSw5ODA0LDI1MDUwMzYsMTYzODMsODM2NDAzMSwxMzI2MCw2NzE3Mzg4LDk4ODAsNTAwNTIwOCw4MDYzLDQxNDkxMTksNDk0MCwyNTAyNDc2LDI1NSw4MzU1ODM5LDIwNCw2NzEwOTg4LDE1Miw1MDAwMzQ0LDEyNyw0MTQ1MDIzLDc2LDI1MDAxNzIsNDEyOTAyMywxMDQ1Mjk5MSwzMzQyNTQwLDgzNDkzODgsMjQ5MDUyMCw2MjQ1NTI4LDIwMzE3NDMsNTE5MzU5OSwxMjQ1MjYwLDMwODk5OTYsODMyMzMyNywxMjU1MDE0Myw2Njg0ODc2LDEwMDUzMzI0LDQ5ODA4ODgsNzQ5MDcxMiw0MTI4ODk1LDYyNDIxNzUsMjQ5MDQ0NCwzNzQ1MzU2LDEyNTE3NjMxLDE0NjQ3Mjk1LDEwMDI3MjEyLDExNjkxNzI0LDc0NzEyNTYsODczNTg5Niw2MjI2MDQ3LDcyOTA3NTEsMzczNTYyOCw0MzM1MTgwLDE2NzExOTM1LDE2NzQ0NDQ3LDEzMzY5NTQ4LDEzMzk1NjYwLDk5NjE2MjQsOTk4MTA4MCw4MzIzMTk5LDgzMzkzMjcsNDk4MDgxMiw0OTkwNTQwLDE2NzExODcxLDE2NzQ0NDE1LDEzMzY5NDk3LDEzMzk1NjM0LDk5NjE1ODYsOTk4MTA2MSw4MzIzMTY3LDgzMzkzMTEsNDk4MDc5Myw0OTkwNTMwLDE2NzExODA3LDE2NzQ0MzgzLDEzMzY5NDQ2LDEzMzk1NjA5LDk5NjE1NDgsOTk4MTA0Miw4MzIzMTM1LDgzMzkyOTUsNDk4MDc3NCw0OTkwNTIxLDE2NzExNzQzLDE2NzQ0MzUxLDEzMzY5Mzk1LDEzMzk1NTgzLDk5NjE1MTAsOTk4MTAyMyw4MzIzMTAzLDgzMzkyNzksNDk4MDc1NSw0OTkwNTExLDMzNTU0NDMsNTk4NzE2Myw4Njg0Njc2LDExMzgyMTg5LDE0MDc5NzAyLDE2Nzc3MjE1XTtmdW5jdGlvbiBzKGUpe2NvbnN0IGE9e307ZS5yZXdpbmQoKTtsZXQgdD1lLm5leHQoKSxyPXQuY29kZTtpZihhLng9dC52YWx1ZSxyKz0xMCx0PWUubmV4dCgpLHQuY29kZSE9cil0aHJvdyBuZXcgRXJyb3IoXCJFeHBlY3RlZCBjb2RlIGZvciBwb2ludCB2YWx1ZSB0byBiZSBcIityK1wiIGJ1dCBnb3QgXCIrdC5jb2RlK1wiLlwiKTtyZXR1cm4gYS55PXQudmFsdWUscis9MTAsdD1lLm5leHQoKSx0LmNvZGUhPXI/KGUucmV3aW5kKCksYSk6KGEuej10LnZhbHVlLGEpfWZ1bmN0aW9uIG8oZSxhLHQpe3N3aXRjaChhLmNvZGUpe2Nhc2UgMDplLnR5cGU9YS52YWx1ZTticmVhaztjYXNlIDU6ZS5oYW5kbGU9YS52YWx1ZTticmVhaztjYXNlIDY6ZS5saW5lVHlwZT1hLnZhbHVlO2JyZWFrO2Nhc2UgODplLmxheWVyPWEudmFsdWU7YnJlYWs7Y2FzZSA0ODplLmxpbmVUeXBlU2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDYwOmUudmlzaWJsZT0wPT09YS52YWx1ZTticmVhaztjYXNlIDYyOmUuY29sb3JJbmRleD1hLnZhbHVlLGUuY29sb3I9KHI9TWF0aC5hYnMoYS52YWx1ZSksbltyXSk7YnJlYWs7Y2FzZSA2NzplLmluUGFwZXJTcGFjZT0wIT09YS52YWx1ZTticmVhaztjYXNlIDEwMDpicmVhaztjYXNlIDEwMTpmb3IoOzAhPWEuY29kZTspYT10Lm5leHQoKTt0LnJld2luZCgpO2JyZWFrO2Nhc2UgMzMwOmUub3duZXJIYW5kbGU9YS52YWx1ZTticmVhaztjYXNlIDM0NzplLm1hdGVyaWFsT2JqZWN0SGFuZGxlPWEudmFsdWU7YnJlYWs7Y2FzZSAzNzA6ZS5saW5ld2VpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MjA6ZS5jb2xvcj1hLnZhbHVlO2JyZWFrO2Nhc2UgMWUzOmUuZXh0ZW5kZWREYXRhPWUuZXh0ZW5kZWREYXRhfHx7fSxlLmV4dGVuZGVkRGF0YS5jdXN0b21TdHJpbmdzPWUuZXh0ZW5kZWREYXRhLmN1c3RvbVN0cmluZ3N8fFtdLGUuZXh0ZW5kZWREYXRhLmN1c3RvbVN0cmluZ3MucHVzaChhLnZhbHVlKTticmVhaztjYXNlIDEwMDE6ZS5leHRlbmRlZERhdGE9ZS5leHRlbmRlZERhdGF8fHt9LGUuZXh0ZW5kZWREYXRhLmFwcGxpY2F0aW9uTmFtZT1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6cmV0dXJuITF9dmFyIHI7cmV0dXJuITB9Y2xhc3MgY3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIjNERkFDRVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSA3MDp0LnNoYXBlPTE9PSgxJmEudmFsdWUpLHQuaGFzQ29udGludW91c0xpbmV0eXBlUGF0dGVybj0xMjg9PSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSAxMDp0LnZlcnRpY2VzPWwoZSxhKSxhPWUubGFzdFJlYWRHcm91cDticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWZ1bmN0aW9uIGwoZSxhKXt2YXIgdD1bXSxyPSExLG49ITE7Zm9yKGxldCBvPTA7bzw9NDtvKyspe2Zvcih2YXIgcz17fTshZS5pc0VPRigpJiYwIT09YS5jb2RlJiYhbjspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6Y2FzZSAxMTpjYXNlIDEyOmNhc2UgMTM6aWYocil7bj0hMDtjb250aW51ZX1zLng9YS52YWx1ZSxyPSEwO2JyZWFrO2Nhc2UgMjA6Y2FzZSAyMTpjYXNlIDIyOmNhc2UgMjM6cy55PWEudmFsdWU7YnJlYWs7Y2FzZSAzMDpjYXNlIDMxOmNhc2UgMzI6Y2FzZSAzMzpzLno9YS52YWx1ZTticmVhaztkZWZhdWx0OnJldHVybiB0fWE9ZS5uZXh0KCl9dC5wdXNoKHMpLHI9ITEsbj0hMX1yZXR1cm4gZS5yZXdpbmQoKSx0fWNsYXNzIGl7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJBUkNcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5jZW50ZXI9cyhlKTticmVhaztjYXNlIDQwOnQucmFkaXVzPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnN0YXJ0QW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZTticmVhaztjYXNlIDUxOnQuZW5kQW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZSx0LmFuZ2xlTGVuZ3RoPXQuZW5kQW5nbGUtdC5zdGFydEFuZ2xlO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWD1hLnZhbHVlO2JyZWFrO2Nhc2UgMjIwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWT1hLnZhbHVlO2JyZWFrO2Nhc2UgMjMwOnQuZXh0cnVzaW9uRGlyZWN0aW9uWj1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgdXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkFUVERFRlwifXBhcnNlRW50aXR5KGUsYSl7dmFyIHQ9e3R5cGU6YS52YWx1ZSxzY2FsZToxLHRleHRTdHlsZTpcIlNUQU5EQVJEXCJ9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDE6dC50ZXh0PWEudmFsdWU7YnJlYWs7Y2FzZSAyOnQudGFnPWEudmFsdWU7YnJlYWs7Y2FzZSAzOnQucHJvbXB0PWEudmFsdWU7YnJlYWs7Y2FzZSA3OnQudGV4dFN0eWxlPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LnN0YXJ0UG9pbnQ9cyhlKTticmVhaztjYXNlIDExOnQuZW5kUG9pbnQ9cyhlKTticmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSA0MDp0LnRleHRIZWlnaHQ9YS52YWx1ZTticmVhaztjYXNlIDQxOnQuc2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDUwOnQucm90YXRpb249YS52YWx1ZTticmVhaztjYXNlIDUxOnQub2JsaXF1ZUFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSA3MDp0LmludmlzaWJsZT0hISgxJmEudmFsdWUpLHQuY29uc3RhbnQ9ISEoMiZhLnZhbHVlKSx0LnZlcmlmaWNhdGlvblJlcXVpcmVkPSEhKDQmYS52YWx1ZSksdC5wcmVzZXQ9ISEoOCZhLnZhbHVlKTticmVhaztjYXNlIDcxOnQuYmFja3dhcmRzPSEhKDImYS52YWx1ZSksdC5taXJyb3JlZD0hISg0JmEudmFsdWUpO2JyZWFrO2Nhc2UgNzI6dC5ob3Jpem9udGFsSnVzdGlmaWNhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5maWVsZExlbmd0aD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzQ6dC52ZXJ0aWNhbEp1c3RpZmljYXRpb249YS52YWx1ZTticmVhaztjYXNlIDEwMDpicmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGR7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJDSVJDTEVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5jZW50ZXI9cyhlKTticmVhaztjYXNlIDQwOnQucmFkaXVzPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnN0YXJ0QW5nbGU9TWF0aC5QSS8xODAqYS52YWx1ZTticmVhaztjYXNlIDUxOmNvbnN0IHI9TWF0aC5QSS8xODAqYS52YWx1ZTtyPHQuc3RhcnRBbmdsZT90LmFuZ2xlTGVuZ3RoPXIrMipNYXRoLlBJLXQuc3RhcnRBbmdsZTp0LmFuZ2xlTGVuZ3RoPXItdC5zdGFydEFuZ2xlLHQuZW5kQW5nbGU9cjticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIHZ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJESU1FTlNJT05cIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMjp0LmJsb2NrPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LmFuY2hvclBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0Lm1pZGRsZU9mVGV4dD1zKGUpO2JyZWFrO2Nhc2UgMTI6dC5pbnNlcnRpb25Qb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTM6dC5saW5lYXJPckFuZ3VsYXJQb2ludDE9cyhlKTticmVhaztjYXNlIDE0OnQubGluZWFyT3JBbmd1bGFyUG9pbnQyPXMoZSk7YnJlYWs7Y2FzZSAxNTp0LmRpYW1ldGVyT3JSYWRpdXNQb2ludD1zKGUpO2JyZWFrO2Nhc2UgMTY6dC5hcmNQb2ludD1zKGUpO2JyZWFrO2Nhc2UgNzA6dC5kaW1lbnNpb25UeXBlPWEudmFsdWU7YnJlYWs7Y2FzZSA3MTp0LmF0dGFjaG1lbnRQb2ludD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDI6dC5hY3R1YWxNZWFzdXJlbWVudD1hLnZhbHVlO2JyZWFrO2Nhc2UgMTp0LnRleHQ9YS52YWx1ZTticmVhaztjYXNlIDUwOnQuYW5nbGU9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWNsYXNzIGJ7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJFTExJUFNFXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY2VudGVyPXMoZSk7YnJlYWs7Y2FzZSAxMTp0Lm1ham9yQXhpc0VuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSA0MDp0LmF4aXNSYXRpbz1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC5zdGFydEFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mjp0LmVuZEFuZ2xlPWEudmFsdWU7YnJlYWs7Y2FzZSAyOnQubmFtZT1hLnZhbHVlO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgcHtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIklOU0VSVFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAyOnQubmFtZT1hLnZhbHVlO2JyZWFrO2Nhc2UgNDE6dC54U2NhbGU9YS52YWx1ZTticmVhaztjYXNlIDQyOnQueVNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA0Mzp0LnpTY2FsZT1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgNTA6dC5yb3RhdGlvbj1hLnZhbHVlO2JyZWFrO2Nhc2UgNzA6dC5jb2x1bW5Db3VudD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzE6dC5yb3dDb3VudD1hLnZhbHVlO2JyZWFrO2Nhc2UgNDQ6dC5jb2x1bW5TcGFjaW5nPWEudmFsdWU7YnJlYWs7Y2FzZSA0NTp0LnJvd1NwYWNpbmc9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgZntjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIkxJTkVcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZSx2ZXJ0aWNlczpbXX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC52ZXJ0aWNlcy51bnNoaWZ0KHMoZSkpO2JyZWFrO2Nhc2UgMTE6dC52ZXJ0aWNlcy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7Y2FzZSAxMDA6YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBre2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiTFdQT0xZTElORVwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlLHZlcnRpY2VzOltdfTtsZXQgcj0wO2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDM4OnQuZWxldmF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAzOTp0LmRlcHRoPWEudmFsdWU7YnJlYWs7Y2FzZSA3MDp0LnNoYXBlPTE9PSgxJmEudmFsdWUpLHQuaGFzQ29udGludW91c0xpbmV0eXBlUGF0dGVybj0xMjg9PSgxMjgmYS52YWx1ZSk7YnJlYWs7Y2FzZSA5MDpyPWEudmFsdWU7YnJlYWs7Y2FzZSAxMDp0LnZlcnRpY2VzPXgocixlKTticmVhaztjYXNlIDQzOjAhPT1hLnZhbHVlJiYodC53aWR0aD1hLnZhbHVlKTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblg9YS52YWx1ZTticmVhaztjYXNlIDIyMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblk9YS52YWx1ZTticmVhaztjYXNlIDIzMDp0LmV4dHJ1c2lvbkRpcmVjdGlvblo9YS52YWx1ZTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHR9fWZ1bmN0aW9uIHgoZSxhKXtpZighZXx8ZTw9MCl0aHJvdyBFcnJvcihcIm4gbXVzdCBiZSBncmVhdGVyIHRoYW4gMCB2ZXJ0aWNpZXNcIik7Y29uc3QgdD1bXTtsZXQgcj0hMSxuPSExLHM9YS5sYXN0UmVhZEdyb3VwO2ZvcihsZXQgbz0wO288ZTtvKyspe2NvbnN0IGU9e307Zm9yKDshYS5pc0VPRigpJiYwIT09cy5jb2RlJiYhbjspe3N3aXRjaChzLmNvZGUpe2Nhc2UgMTA6aWYocil7bj0hMDtjb250aW51ZX1lLng9cy52YWx1ZSxyPSEwO2JyZWFrO2Nhc2UgMjA6ZS55PXMudmFsdWU7YnJlYWs7Y2FzZSAzMDplLno9cy52YWx1ZTticmVhaztjYXNlIDQwOmUuc3RhcnRXaWR0aD1zLnZhbHVlO2JyZWFrO2Nhc2UgNDE6ZS5lbmRXaWR0aD1zLnZhbHVlO2JyZWFrO2Nhc2UgNDI6MCE9cy52YWx1ZSYmKGUuYnVsZ2U9cy52YWx1ZSk7YnJlYWs7ZGVmYXVsdDpyZXR1cm4gYS5yZXdpbmQoKSxyJiZ0LnB1c2goZSksYS5yZXdpbmQoKSx0fXM9YS5uZXh0KCl9dC5wdXNoKGUpLHI9ITEsbj0hMX1yZXR1cm4gYS5yZXdpbmQoKSx0fWNsYXNzIGh7Y29uc3RydWN0b3IoKXt0aGlzLkZvckVudGl0eU5hbWU9XCJNVEVYVFwifXBhcnNlRW50aXR5KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAzOmNhc2UgMTp0LnRleHQ/dC50ZXh0Kz1hLnZhbHVlOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5kaXJlY3Rpb25WZWN0b3I9cyhlKTticmVhaztjYXNlIDQwOnQuaGVpZ2h0PWEudmFsdWU7YnJlYWs7Y2FzZSA0MTp0LndpZHRoPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSA3MTp0LmF0dGFjaG1lbnRQb2ludD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5kcmF3aW5nRGlyZWN0aW9uPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyB5e2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiUE9JTlRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5wb3NpdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMzk6dC50aGlja25lc3M9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0LmV4dHJ1c2lvbkRpcmVjdGlvbj1zKGUpO2JyZWFrO2Nhc2UgMTAwOmJyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgZ3tjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlZFUlRFWFwifXBhcnNlRW50aXR5KGUsYSl7dmFyIHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC54PWEudmFsdWU7YnJlYWs7Y2FzZSAyMDp0Lnk9YS52YWx1ZTticmVhaztjYXNlIDMwOnQuej1hLnZhbHVlO2JyZWFrO2Nhc2UgNDA6Y2FzZSA0MTpicmVhaztjYXNlIDQyOjAhPWEudmFsdWUmJih0LmJ1bGdlPWEudmFsdWUpO2JyZWFrO2Nhc2UgNzA6dC5jdXJ2ZUZpdHRpbmdWZXJ0ZXg9MCE9KDEmYS52YWx1ZSksdC5jdXJ2ZUZpdFRhbmdlbnQ9MCE9KDImYS52YWx1ZSksdC5zcGxpbmVWZXJ0ZXg9MCE9KDgmYS52YWx1ZSksdC5zcGxpbmVDb250cm9sUG9pbnQ9MCE9KDE2JmEudmFsdWUpLHQudGhyZWVEUG9seWxpbmVWZXJ0ZXg9MCE9KDMyJmEudmFsdWUpLHQudGhyZWVEUG9seWxpbmVNZXNoPTAhPSg2NCZhLnZhbHVlKSx0LnBvbHlmYWNlTWVzaFZlcnRleD0wIT0oMTI4JmEudmFsdWUpO2JyZWFrO2Nhc2UgNTA6YnJlYWs7Y2FzZSA3MTp0LmZhY2VBPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mjp0LmZhY2VCPWEudmFsdWU7YnJlYWs7Y2FzZSA3Mzp0LmZhY2VDPWEudmFsdWU7YnJlYWs7Y2FzZSA3NDp0LmZhY2VEPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBFe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiUE9MWUxJTkVcIn1wYXJzZUVudGl0eShlLGEpe3ZhciB0PXt0eXBlOmEudmFsdWUsdmVydGljZXM6W119O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOmNhc2UgMjA6Y2FzZSAzMDpicmVhaztjYXNlIDM5OnQudGhpY2tuZXNzPWEudmFsdWU7YnJlYWs7Y2FzZSA0MDpjYXNlIDQxOmJyZWFrO2Nhc2UgNzA6dC5zaGFwZT0wIT0oMSZhLnZhbHVlKSx0LmluY2x1ZGVzQ3VydmVGaXRWZXJ0aWNlcz0wIT0oMiZhLnZhbHVlKSx0LmluY2x1ZGVzU3BsaW5lRml0VmVydGljZXM9MCE9KDQmYS52YWx1ZSksdC5pczNkUG9seWxpbmU9MCE9KDgmYS52YWx1ZSksdC5pczNkUG9seWdvbk1lc2g9MCE9KDE2JmEudmFsdWUpLHQuaXMzZFBvbHlnb25NZXNoQ2xvc2VkPTAhPSgzMiZhLnZhbHVlKSx0LmlzUG9seWZhY2VNZXNoPTAhPSg2NCZhLnZhbHVlKSx0Lmhhc0NvbnRpbnVvdXNMaW5ldHlwZVBhdHRlcm49MCE9KDEyOCZhLnZhbHVlKTticmVhaztjYXNlIDcxOmNhc2UgNzI6Y2FzZSA3MzpjYXNlIDc0OmNhc2UgNzU6YnJlYWs7Y2FzZSAyMTA6dC5leHRydXNpb25EaXJlY3Rpb249cyhlKTticmVhaztkZWZhdWx0Om8odCxhLGUpfWE9ZS5uZXh0KCl9cmV0dXJuIHQudmVydGljZXM9ZnVuY3Rpb24oZSxhKXtjb25zdCB0PW5ldyBnLHI9W107Zm9yKDshZS5pc0VPRigpOylpZigwPT09YS5jb2RlKWlmKFwiVkVSVEVYXCI9PT1hLnZhbHVlKXIucHVzaCh0LnBhcnNlRW50aXR5KGUsYSkpLGE9ZS5sYXN0UmVhZEdyb3VwO2Vsc2UgaWYoXCJTRVFFTkRcIj09PWEudmFsdWUpe3coZSxhKTticmVha31yZXR1cm4gcn0oZSxhKSx0fX1mdW5jdGlvbiB3KGUsYSl7Y29uc3QgdD17dHlwZTphLnZhbHVlfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT1hLmNvZGU7KW8odCxhLGUpLGE9ZS5uZXh0KCk7cmV0dXJuIHR9Y2xhc3MgbXtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlNPTElEXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWUscG9pbnRzOltdfTtmb3IoYT1lLm5leHQoKTshZS5pc0VPRigpJiYwIT09YS5jb2RlOyl7c3dpdGNoKGEuY29kZSl7Y2FzZSAxMDp0LnBvaW50c1swXT1zKGUpO2JyZWFrO2Nhc2UgMTE6dC5wb2ludHNbMV09cyhlKTticmVhaztjYXNlIDEyOnQucG9pbnRzWzJdPXMoZSk7YnJlYWs7Y2FzZSAxMzp0LnBvaW50c1szXT1zKGUpO2JyZWFrO2Nhc2UgMjEwOnQuZXh0cnVzaW9uRGlyZWN0aW9uPXMoZSk7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX1jbGFzcyBGe2NvbnN0cnVjdG9yKCl7dGhpcy5Gb3JFbnRpdHlOYW1lPVwiU1BMSU5FXCJ9cGFyc2VFbnRpdHkoZSxhKXtjb25zdCB0PXt0eXBlOmEudmFsdWV9O2ZvcihhPWUubmV4dCgpOyFlLmlzRU9GKCkmJjAhPT1hLmNvZGU7KXtzd2l0Y2goYS5jb2RlKXtjYXNlIDEwOnQuY29udHJvbFBvaW50c3x8KHQuY29udHJvbFBvaW50cz1bXSksdC5jb250cm9sUG9pbnRzLnB1c2gocyhlKSk7YnJlYWs7Y2FzZSAxMTp0LmZpdFBvaW50c3x8KHQuZml0UG9pbnRzPVtdKSx0LmZpdFBvaW50cy5wdXNoKHMoZSkpO2JyZWFrO2Nhc2UgMTI6dC5zdGFydFRhbmdlbnQ9cyhlKTticmVhaztjYXNlIDEzOnQuZW5kVGFuZ2VudD1zKGUpO2JyZWFrO2Nhc2UgNDA6dC5rbm90VmFsdWVzfHwodC5rbm90VmFsdWVzPVtdKSx0Lmtub3RWYWx1ZXMucHVzaChhLnZhbHVlKTticmVhaztjYXNlIDcwOjAhPSgxJmEudmFsdWUpJiYodC5jbG9zZWQ9ITApLDAhPSgyJmEudmFsdWUpJiYodC5wZXJpb2RpYz0hMCksMCE9KDQmYS52YWx1ZSkmJih0LnJhdGlvbmFsPSEwKSwwIT0oOCZhLnZhbHVlKSYmKHQucGxhbmFyPSEwKSwwIT0oMTYmYS52YWx1ZSkmJih0LnBsYW5hcj0hMCx0LmxpbmVhcj0hMCk7YnJlYWs7Y2FzZSA3MTp0LmRlZ3JlZU9mU3BsaW5lQ3VydmU9YS52YWx1ZTticmVhaztjYXNlIDcyOnQubnVtYmVyT2ZLbm90cz1hLnZhbHVlO2JyZWFrO2Nhc2UgNzM6dC5udW1iZXJPZkNvbnRyb2xQb2ludHM9YS52YWx1ZTticmVhaztjYXNlIDc0OnQubnVtYmVyT2ZGaXRQb2ludHM9YS52YWx1ZTticmVhaztjYXNlIDIxMDp0Lm5vcm1hbFZlY3Rvcj1zKGUpO2JyZWFrO2RlZmF1bHQ6byh0LGEsZSl9YT1lLm5leHQoKX1yZXR1cm4gdH19Y2xhc3MgUHtjb25zdHJ1Y3Rvcigpe3RoaXMuRm9yRW50aXR5TmFtZT1cIlRFWFRcIn1wYXJzZUVudGl0eShlLGEpe2NvbnN0IHQ9e3R5cGU6YS52YWx1ZX07Zm9yKGE9ZS5uZXh0KCk7IWUuaXNFT0YoKSYmMCE9PWEuY29kZTspe3N3aXRjaChhLmNvZGUpe2Nhc2UgMTA6dC5zdGFydFBvaW50PXMoZSk7YnJlYWs7Y2FzZSAxMTp0LmVuZFBvaW50PXMoZSk7YnJlYWs7Y2FzZSA0MDp0LnRleHRIZWlnaHQ9YS52YWx1ZTticmVhaztjYXNlIDQxOnQueFNjYWxlPWEudmFsdWU7YnJlYWs7Y2FzZSA1MDp0LnJvdGF0aW9uPWEudmFsdWU7YnJlYWs7Y2FzZSAxOnQudGV4dD1hLnZhbHVlO2JyZWFrO2Nhc2UgNzI6dC5oYWxpZ249YS52YWx1ZTticmVhaztjYXNlIDczOnQudmFsaWduPWEudmFsdWU7YnJlYWs7ZGVmYXVsdDpvKHQsYSxlKX1hPWUubmV4dCgpfXJldHVybiB0fX12YXIgTj10KDQzKSxPPXQubihOKTtPKCkuc2V0TGV2ZWwoXCJlcnJvclwiKTtjbGFzcyBUe2NvbnN0cnVjdG9yKCl7dmFyIGU7dGhpcy5fZW50aXR5SGFuZGxlcnM9e30sKGU9dGhpcykucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGMpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGkpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHUpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGQpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGIpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHApLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGspLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGgpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKHkpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKEUpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKG0pLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKEYpLGUucmVnaXN0ZXJFbnRpdHlIYW5kbGVyKFApfXBhcnNlKGUpe3JldHVyblwic3RyaW5nXCI9PXR5cGVvZiBlP3RoaXMuX3BhcnNlKGUpOihjb25zb2xlLmVycm9yKFwiQ2Fubm90IHJlYWQgZHhmIHNvdXJjZSBvZiB0eXBlIGBcIit0eXBlb2YgZSksbnVsbCl9cmVnaXN0ZXJFbnRpdHlIYW5kbGVyKGUpe2NvbnN0IGE9bmV3IGU7dGhpcy5fZW50aXR5SGFuZGxlcnNbYS5Gb3JFbnRpdHlOYW1lXT1hfXBhcnNlU3luYyhlKXtyZXR1cm4gdGhpcy5wYXJzZShlKX1wYXJzZVN0cmVhbShlKXtsZXQgYT1cIlwiO2NvbnN0IHQ9dGhpcztyZXR1cm4gbmV3IFByb21pc2UoKChyLG4pPT57ZS5vbihcImRhdGFcIiwoZT0+e2ErPWV9KSksZS5vbihcImVuZFwiLCgoKT0+e3RyeXtyKHQuX3BhcnNlKGEpKX1jYXRjaChlKXtuKGUpfX0pKSxlLm9uKFwiZXJyb3JcIiwoZT0+e24oZSl9KSl9KSl9X3BhcnNlKGEpe2NvbnN0IHQ9e307bGV0IHI9MDtjb25zdCBzPWEuc3BsaXQoL1xcclxcbnxcXHJ8XFxuL2cpLG89bmV3IGUocyk7aWYoIW8uaGFzTmV4dCgpKXRocm93IEVycm9yKFwiRW1wdHkgZmlsZVwiKTtjb25zdCBjPXRoaXM7bGV0IGw7ZnVuY3Rpb24gaSgpe2xldCBlPW51bGwsYT1udWxsO2NvbnN0IHQ9e307Zm9yKGw9by5uZXh0KCk7Oyl7aWYoTChsLDAsXCJFTkRTRUNcIikpe2UmJih0W2VdPWEpO2JyZWFrfTk9PT1sLmNvZGU/KGUmJih0W2VdPWEpLGU9bC52YWx1ZSk6MTA9PT1sLmNvZGU/YT17eDpsLnZhbHVlfToyMD09PWwuY29kZT9hLnk9bC52YWx1ZTozMD09PWwuY29kZT9hLno9bC52YWx1ZTphPWwudmFsdWUsbD1vLm5leHQoKX1yZXR1cm4gbD1vLm5leHQoKSx0fWZ1bmN0aW9uIHUoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlJiYhTChsLDAsXCJFTkRTRUNcIik7KWlmKEwobCwwLFwiQkxPQ0tcIikpe08oKS5kZWJ1ZyhcImJsb2NrIHtcIik7Y29uc3QgYT1kKCk7TygpLmRlYnVnKFwifVwiKSxoKGEpLGEubmFtZT9lW2EubmFtZV09YTpPKCkuZXJyb3IoJ2Jsb2NrIHdpdGggaGFuZGxlIFwiJythLmhhbmRsZSsnXCIgaXMgbWlzc2luZyBhIG5hbWUuJyl9ZWxzZSBTKGwpLGw9by5uZXh0KCk7cmV0dXJuIGV9ZnVuY3Rpb24gZCgpe2NvbnN0IGU9e307Zm9yKGw9by5uZXh0KCk7XCJFT0ZcIiE9PWwudmFsdWU7KXtzd2l0Y2gobC5jb2RlKXtjYXNlIDE6ZS54cmVmUGF0aD1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyOmUubmFtZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAzOmUubmFtZTI9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNTplLmhhbmRsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA4OmUubGF5ZXI9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTA6ZS5wb3NpdGlvbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA2NzplLnBhcGVyU3BhY2U9ISghbC52YWx1ZXx8MSE9bC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDcwOjAhPWwudmFsdWUmJihlLnR5cGU9bC52YWx1ZSksbD1vLm5leHQoKTticmVhaztjYXNlIDEwMDpsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOmUub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDppZihcIkVOREJMS1wiPT1sLnZhbHVlKWJyZWFrO2UuZW50aXRpZXM9ayghMCk7YnJlYWs7ZGVmYXVsdDpTKGwpLGw9by5uZXh0KCl9aWYoTChsLDAsXCJFTkRCTEtcIikpe2w9by5uZXh0KCk7YnJlYWt9fXJldHVybiBlfWZ1bmN0aW9uIHYoKXtjb25zdCBlPXt9O2ZvcihsPW8ubmV4dCgpO1wiRU9GXCIhPT1sLnZhbHVlJiYhTChsLDAsXCJFTkRTRUNcIik7KUwobCwwLFwiVEFCTEVcIik/KGw9by5uZXh0KCksZltsLnZhbHVlXT8oTygpLmRlYnVnKGwudmFsdWUrXCIgVGFibGUge1wiKSxlW2ZbbC52YWx1ZV0udGFibGVOYW1lXT1wKGwpLE8oKS5kZWJ1ZyhcIn1cIikpOk8oKS5kZWJ1ZyhcIlVuaGFuZGxlZCBUYWJsZSBcIitsLnZhbHVlKSk6bD1vLm5leHQoKTtyZXR1cm4gbD1vLm5leHQoKSxlfWNvbnN0IGI9XCJFTkRUQUJcIjtmdW5jdGlvbiBwKGUpe2NvbnN0IGE9ZltlLnZhbHVlXSx0PXt9O2xldCByPTA7Zm9yKGw9by5uZXh0KCk7IUwobCwwLGIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDU6dC5oYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOnQub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTAwOlwiQWNEYlN5bWJvbFRhYmxlXCI9PT1sLnZhbHVlfHxTKGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MDpyPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDA6bC52YWx1ZT09PWEuZHhmU3ltYm9sTmFtZT90W2EudGFibGVSZWNvcmRzUHJvcGVydHldPWEucGFyc2VUYWJsZVJlY29yZHMoKTooUyhsKSxsPW8ubmV4dCgpKTticmVhaztkZWZhdWx0OlMobCksbD1vLm5leHQoKX1jb25zdCBuPXRbYS50YWJsZVJlY29yZHNQcm9wZXJ0eV07aWYobil7bGV0IGU9bi5jb25zdHJ1Y3Rvcj09PUFycmF5P24ubGVuZ3RoOlwib2JqZWN0XCI9PXR5cGVvZiBuP09iamVjdC5rZXlzKG4pLmxlbmd0aDp2b2lkIDA7ciE9PWUmJk8oKS53YXJuKFwiUGFyc2VkIFwiK2UrXCIgXCIrYS5keGZTeW1ib2xOYW1lK1wiJ3MgYnV0IGV4cGVjdGVkIFwiK3IpfXJldHVybiBsPW8ubmV4dCgpLHR9Y29uc3QgZj17VlBPUlQ6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5Olwidmlld1BvcnRzXCIsdGFibGVOYW1lOlwidmlld1BvcnRcIixkeGZTeW1ib2xOYW1lOlwiVlBPUlRcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9W107bGV0IGE9e307Zm9yKE8oKS5kZWJ1ZyhcIlZpZXdQb3J0IHtcIiksbD1vLm5leHQoKTshTChsLDAsYik7KXN3aXRjaChsLmNvZGUpe2Nhc2UgMjphLm5hbWU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTA6YS5sb3dlckxlZnRDb3JuZXI9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTE6YS51cHBlclJpZ2h0Q29ybmVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDEyOmEuY2VudGVyPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDEzOmEuc25hcEJhc2VQb2ludD14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNDphLnNuYXBTcGFjaW5nPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDE1OmEuZ3JpZFNwYWNpbmc9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTY6YS52aWV3RGlyZWN0aW9uRnJvbVRhcmdldD14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAxNzphLnZpZXdUYXJnZXQ9eChsKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDI6YS5sZW5zTGVuZ3RoPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQzOmEuZnJvbnRDbGlwcGluZ1BsYW5lPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ0OmEuYmFja0NsaXBwaW5nUGxhbmU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDU6YS52aWV3SGVpZ2h0PWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDUwOmEuc25hcFJvdGF0aW9uQW5nbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNTE6YS52aWV3VHdpc3RBbmdsZT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3OTphLm9ydGhvZ3JhcGhpY1R5cGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMTEwOmEudWNzT3JpZ2luPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMTphLnVjc1hBeGlzPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMjphLnVjc1lBeGlzPXgobCksbD1vLm5leHQoKTticmVhaztjYXNlIDExMDphLnVjc09yaWdpbj14KGwpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAyODE6YS5yZW5kZXJNb2RlPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDI4MTphLmRlZmF1bHRMaWdodGluZ1R5cGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMjkyOmEuZGVmYXVsdExpZ2h0aW5nT249bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMzMwOmEub3duZXJIYW5kbGU9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNjM6Y2FzZSA0MjE6Y2FzZSA0MzE6YS5hbWJpZW50Q29sb3I9bC52YWx1ZSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpcIlZQT1JUXCI9PT1sLnZhbHVlJiYoTygpLmRlYnVnKFwifVwiKSxlLnB1c2goYSksTygpLmRlYnVnKFwiVmlld1BvcnQge1wiKSxhPXt9LGw9by5uZXh0KCkpO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfXJldHVybiBPKCkuZGVidWcoXCJ9XCIpLGUucHVzaChhKSxlfX0sTFRZUEU6e3RhYmxlUmVjb3Jkc1Byb3BlcnR5OlwibGluZVR5cGVzXCIsdGFibGVOYW1lOlwibGluZVR5cGVcIixkeGZTeW1ib2xOYW1lOlwiTFRZUEVcIixwYXJzZVRhYmxlUmVjb3JkczpmdW5jdGlvbigpe2NvbnN0IGU9e307bGV0IGEsdD17fSxyPTA7Zm9yKE8oKS5kZWJ1ZyhcIkxUeXBlIHtcIiksbD1vLm5leHQoKTshTChsLDAsXCJFTkRUQUJcIik7KXN3aXRjaChsLmNvZGUpe2Nhc2UgMjp0Lm5hbWU9bC52YWx1ZSxhPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDM6dC5kZXNjcmlwdGlvbj1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA3MzpyPWwudmFsdWUscj4wJiYodC5wYXR0ZXJuPVtdKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgNDA6dC5wYXR0ZXJuTGVuZ3RoPWwudmFsdWUsbD1vLm5leHQoKTticmVhaztjYXNlIDQ5OnQucGF0dGVybi5wdXNoKGwudmFsdWUpLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSAwOk8oKS5kZWJ1ZyhcIn1cIikscj4wJiZyIT09dC5wYXR0ZXJuLmxlbmd0aCYmTygpLndhcm4oXCJsZW5ndGhzIGRvIG5vdCBtYXRjaCBvbiBMVFlQRSBwYXR0ZXJuXCIpLGVbYV09dCx0PXt9LE8oKS5kZWJ1ZyhcIkxUeXBlIHtcIiksbD1vLm5leHQoKTticmVhaztkZWZhdWx0Omw9by5uZXh0KCl9cmV0dXJuIE8oKS5kZWJ1ZyhcIn1cIiksZVthXT10LGV9fSxMQVlFUjp7dGFibGVSZWNvcmRzUHJvcGVydHk6XCJsYXllcnNcIix0YWJsZU5hbWU6XCJsYXllclwiLGR4ZlN5bWJvbE5hbWU6XCJMQVlFUlwiLHBhcnNlVGFibGVSZWNvcmRzOmZ1bmN0aW9uKCl7Y29uc3QgZT17fTtsZXQgYSx0PXt9O2ZvcihPKCkuZGVidWcoXCJMYXllciB7XCIpLGw9by5uZXh0KCk7IUwobCwwLFwiRU5EVEFCXCIpOylzd2l0Y2gobC5jb2RlKXtjYXNlIDI6dC5uYW1lPWwudmFsdWUsYT1sLnZhbHVlLGw9by5uZXh0KCk7YnJlYWs7Y2FzZSA2Mjp0LnZpc2libGU9bC52YWx1ZT49MCx0LmNvbG9ySW5kZXg9TWF0aC5hYnMobC52YWx1ZSksdC5jb2xvcj0ocj10LmNvbG9ySW5kZXgsbltyXSksbD1vLm5leHQoKTticmVhaztjYXNlIDcwOnQuZnJvemVuPTAhPSgxJmwudmFsdWUpfHwwIT0oMiZsLnZhbHVlKSxsPW8ubmV4dCgpO2JyZWFrO2Nhc2UgMDpcIkxBWUVSXCI9PT1sLnZhbHVlJiYoTygpLmRlYnVnKFwifVwiKSxlW2FdPXQsTygpLmRlYnVnKFwiTGF5ZXIge1wiKSx0PXt9LGE9dm9pZCAwLGw9by5uZXh0KCkpO2JyZWFrO2RlZmF1bHQ6UyhsKSxsPW8ubmV4dCgpfXZhciByO3JldHVybiBPKCkuZGVidWcoXCJ9XCIpLGVbYV09dCxlfX19O2Z1bmN0aW9uIGsoZSl7Y29uc3QgYT1bXSx0PWU/XCJFTkRCTEtcIjpcIkVORFNFQ1wiO2ZvcihlfHwobD1vLm5leHQoKSk7OylpZigwPT09bC5jb2RlKXtpZihsLnZhbHVlPT09dClicmVhaztjb25zdCBlPWMuX2VudGl0eUhhbmRsZXJzW2wudmFsdWVdO2lmKG51bGw9PWUpe08oKS53YXJuKFwiVW5oYW5kbGVkIGVudGl0eSBcIitsLnZhbHVlKSxsPW8ubmV4dCgpO2NvbnRpbnVlfXtPKCkuZGVidWcobC52YWx1ZStcIiB7XCIpO2NvbnN0IHQ9ZS5wYXJzZUVudGl0eShvLGwpO2w9by5sYXN0UmVhZEdyb3VwLE8oKS5kZWJ1ZyhcIn1cIiksaCh0KSxhLnB1c2godCl9fWVsc2UgbD1vLm5leHQoKTtyZXR1cm5cIkVORFNFQ1wiPT10JiYobD1vLm5leHQoKSksYX1mdW5jdGlvbiB4KGUpe2NvbnN0IGE9e307bGV0IHQ9ZS5jb2RlO2lmKGEueD1lLnZhbHVlLHQrPTEwLChlPW8ubmV4dCgpKS5jb2RlIT10KXRocm93IG5ldyBFcnJvcihcIkV4cGVjdGVkIGNvZGUgZm9yIHBvaW50IHZhbHVlIHRvIGJlIFwiK3QrXCIgYnV0IGdvdCBcIitlLmNvZGUrXCIuXCIpO3JldHVybiBhLnk9ZS52YWx1ZSx0Kz0xMCwoZT1vLm5leHQoKSkuY29kZSE9dD8oby5yZXdpbmQoKSxhKTooYS56PWUudmFsdWUsYSl9ZnVuY3Rpb24gaChlKXtpZighZSl0aHJvdyBuZXcgVHlwZUVycm9yKFwiZW50aXR5IGNhbm5vdCBiZSB1bmRlZmluZWQgb3IgbnVsbFwiKTtlLmhhbmRsZXx8KGUuaGFuZGxlPXIrKyl9cmV0dXJuIGZ1bmN0aW9uKCl7Zm9yKGw9by5uZXh0KCk7IW8uaXNFT0YoKTspaWYoMD09PWwuY29kZSYmXCJTRUNUSU9OXCI9PT1sLnZhbHVlKXtpZihsPW8ubmV4dCgpLDIhPT1sLmNvZGUpe2NvbnNvbGUuZXJyb3IoXCJVbmV4cGVjdGVkIGNvZGUgJXMgYWZ0ZXIgMDpTRUNUSU9OXCIsRChsKSksbD1vLm5leHQoKTtjb250aW51ZX1cIkhFQURFUlwiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBIRUFERVJcIiksdC5oZWFkZXI9aSgpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiQkxPQ0tTXCI9PT1sLnZhbHVlPyhPKCkuZGVidWcoXCI+IEJMT0NLU1wiKSx0LmJsb2Nrcz11KCksTygpLmRlYnVnKFwiPFwiKSk6XCJFTlRJVElFU1wiPT09bC52YWx1ZT8oTygpLmRlYnVnKFwiPiBFTlRJVElFU1wiKSx0LmVudGl0aWVzPWsoITEpLE8oKS5kZWJ1ZyhcIjxcIikpOlwiVEFCTEVTXCI9PT1sLnZhbHVlPyhPKCkuZGVidWcoXCI+IFRBQkxFU1wiKSx0LnRhYmxlcz12KCksTygpLmRlYnVnKFwiPFwiKSk6XCJFT0ZcIj09PWwudmFsdWU/TygpLmRlYnVnKFwiRU9GXCIpOk8oKS53YXJuKFwiU2tpcHBpbmcgc2VjdGlvbiAnJXMnXCIsbC52YWx1ZSl9ZWxzZSBsPW8ubmV4dCgpfSgpLHR9fWZ1bmN0aW9uIEwoZSxhLHQpe3JldHVybiBlLmNvZGU9PT1hJiZlLnZhbHVlPT09dH1mdW5jdGlvbiBTKGUpe08oKS5kZWJ1ZyhcInVuaGFuZGxlZCBncm91cCBcIitEKGUpKX1mdW5jdGlvbiBEKGUpe3JldHVybiBlLmNvZGUrXCI6XCIrZS52YWx1ZX19KSgpLHIuRHhmUGFyc2VyfSkoKX0pKTsiLCAiaW1wb3J0IHsgYXBwLCBCcm93c2VyV2luZG93LCBkaWFsb2csIGlwY01haW4gfSBmcm9tIFwiZWxlY3Ryb25cIjtcbmltcG9ydCBwYXRoIGZyb20gXCJub2RlOnBhdGhcIjtcbmltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiO1xuaW1wb3J0IHsgYW5hbHl6ZURyYXdpbmcsIGxpc3RNb2RlbHMgfSBmcm9tIFwiLi96ZW5cIjtcbmltcG9ydCB7IGFuYWx5emVEeGYgfSBmcm9tIFwiLi4vc3JjL2NvcmUvZHhmXCI7XG5pbXBvcnQge1xuICBjcmVhdGVTY2hlbWEsXG4gIGdldFNldHRpbmdzLFxuICBzYXZlU2V0dGluZ3MsXG4gIGxpc3RIaXN0b3J5LFxuICBzYXZlQ2FsY3VsYXRpb24sXG4gIHVwZGF0ZUNhbGN1bGF0aW9uLFxuICBkZWxldGVDYWxjdWxhdGlvbixcbiAgdHlwZSBEYixcbn0gZnJvbSBcIi4uL3NyYy9jb3JlL3N0b3JlXCI7XG5cbmNvbnN0IGlzRGV2ID0gISFwcm9jZXNzLmVudi5WSVRFX0RFVjtcblxubGV0IGRiOiBEYiB8IG51bGwgPSBudWxsO1xubGV0IHdpbjogQnJvd3NlcldpbmRvdyB8IG51bGwgPSBudWxsO1xuXG5mdW5jdGlvbiBvcGVuRGIoKTogRGIge1xuICBpZiAoZGIpIHJldHVybiBkYjtcbiAgZGIgPSBwYXRoLmpvaW4oYXBwLmdldFBhdGgoXCJ1c2VyRGF0YVwiKSwgXCJyYXNjaGV0Lmpzb25cIik7XG4gIGNyZWF0ZVNjaGVtYShkYik7XG4gIHJldHVybiBkYjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVySXBjKCk6IHZvaWQge1xuICBpcGNNYWluLmhhbmRsZShcInNldHRpbmdzOmdldFwiLCAoKSA9PiBnZXRTZXR0aW5ncyhvcGVuRGIoKSkpO1xuICBpcGNNYWluLmhhbmRsZShcInNldHRpbmdzOnNldFwiLCAoX2UsIHMpID0+IHtcbiAgICBzYXZlU2V0dGluZ3Mob3BlbkRiKCksIHMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5Omxpc3RcIiwgKCkgPT4gbGlzdEhpc3Rvcnkob3BlbkRiKCkpKTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OnNhdmVcIiwgKF9lLCBjKSA9PiB7XG4gICAgc2F2ZUNhbGN1bGF0aW9uKG9wZW5EYigpLCBjKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiaGlzdG9yeTp1cGRhdGVcIiwgKF9lLCBjKSA9PiB7XG4gICAgdXBkYXRlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9KTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OmRlbGV0ZVwiLCAoX2UsIGlkKSA9PiB7XG4gICAgZGVsZXRlQ2FsY3VsYXRpb24ob3BlbkRiKCksIGlkKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiYWk6bW9kZWxzXCIsIGFzeW5jIChfZSwgcmF3S2V5OiBzdHJpbmcpID0+IHtcbiAgICBjb25zdCBrZXkgPSBTdHJpbmcocmF3S2V5ID8/IFwiXCIpLnRyaW0oKTtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIHsgbW9kZWxzOiBhd2FpdCBsaXN0TW9kZWxzKGtleSksIGVycm9yOiBudWxsIH07XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICByZXR1cm4geyBtb2RlbHM6IFtdLCBlcnJvcjogKGVyciBhcyBFcnJvcikubWVzc2FnZSB9O1xuICAgIH1cbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiYWk6YW5hbHl6ZVwiLCBhc3luYyAoX2UsIHBheWxvYWQ6IHsgaW1hZ2VzOiBzdHJpbmdbXSB9KSA9PiB7XG4gICAgY29uc3QgcyA9IGdldFNldHRpbmdzKG9wZW5EYigpKTtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGFuYWx5emVEcmF3aW5nKHtcbiAgICAgICAga2V5OiBzLmFwaUtleSxcbiAgICAgICAgbW9kZWw6IHMubW9kZWwsXG4gICAgICAgIGltYWdlczogcGF5bG9hZC5pbWFnZXMsXG4gICAgICB9KTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcigoZXJyIGFzIEVycm9yKS5tZXNzYWdlKTtcbiAgICB9XG4gIH0pO1xuICBpcGNNYWluLmhhbmRsZShcImR4ZjptZXRyaWNzXCIsIChfZSwgdGV4dDogc3RyaW5nKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhbmFseXplRHhmKHRleHQpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKChlcnIgYXMgRXJyb3IpLm1lc3NhZ2UpO1xuICAgIH1cbiAgfSk7XG4gIGlwY01haW4uaGFuZGxlKFwiZXhwb3J0OnBkZlwiLCBhc3luYyAoX2UsIHBheWxvYWQ6IHsgaHRtbDogc3RyaW5nOyBzdWdnZXN0ZWROYW1lOiBzdHJpbmcgfSkgPT4ge1xuICAgIGlmICghd2luKSB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MUVcdTA0M0FcdTA0M0RcdTA0M0UgXHUwNDNEXHUwNDM1IFx1MDQzRVx1MDQ0Mlx1MDQzQVx1MDQ0MFx1MDQ0Qlx1MDQ0Mlx1MDQzRVwiKTtcbiAgICBjb25zdCBzYWZlID0gcGF5bG9hZC5zdWdnZXN0ZWROYW1lLnJlcGxhY2UoL1tcXFxcLzoqP1wiPD58XS9nLCBcIiBcIikudHJpbSgpIHx8IFwiXHUwNDIwXHUwNDMwXHUwNDQxXHUwNDQ3XHUwNDUxXHUwNDQyLnBkZlwiO1xuICAgIGNvbnN0IHsgY2FuY2VsZWQsIGZpbGVQYXRoIH0gPSBhd2FpdCBkaWFsb2cuc2hvd1NhdmVEaWFsb2cod2luLCB7XG4gICAgICBkZWZhdWx0UGF0aDogcGF0aC5qb2luKGFwcC5nZXRQYXRoKFwiZG9jdW1lbnRzXCIpLCBgJHtzYWZlfS5wZGZgKSxcbiAgICAgIGZpbHRlcnM6IFt7IG5hbWU6IFwiUERGXCIsIGV4dGVuc2lvbnM6IFtcInBkZlwiXSB9XSxcbiAgICB9KTtcbiAgICBpZiAoY2FuY2VsZWQgfHwgIWZpbGVQYXRoKSByZXR1cm4geyBwYXRoOiBudWxsIH07XG4gICAgY29uc3QgcGRmV2luID0gbmV3IEJyb3dzZXJXaW5kb3coe1xuICAgICAgc2hvdzogZmFsc2UsXG4gICAgICB3ZWJQcmVmZXJlbmNlczogeyBvZmZzY3JlZW46IHRydWUgfSxcbiAgICB9KTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgcGRmV2luLmxvYWRVUkwoXG4gICAgICAgIGBkYXRhOnRleHQvaHRtbDtjaGFyc2V0PXV0Zi04LCR7ZW5jb2RlVVJJQ29tcG9uZW50KHBheWxvYWQuaHRtbCl9YCxcbiAgICAgICk7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBwZGZXaW4ud2ViQ29udGVudHMucHJpbnRUb1BERih7IHByaW50QmFja2dyb3VuZDogdHJ1ZSwgcGFnZVNpemU6IFwiQTRcIiB9KTtcbiAgICAgIGZzLndyaXRlRmlsZVN5bmMoZmlsZVBhdGgsIEJ1ZmZlci5mcm9tKHJlcykpO1xuICAgICAgcmV0dXJuIHsgcGF0aDogZmlsZVBhdGggfTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgcGRmV2luLmRlc3Ryb3koKTtcbiAgICB9XG4gIH0pO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVXaW5kb3coKSB7XG4gIHdpbiA9IG5ldyBCcm93c2VyV2luZG93KHtcbiAgICB3aWR0aDogMTI4MCxcbiAgICBoZWlnaHQ6IDgwMCxcbiAgICBtaW5XaWR0aDogMTAwMCxcbiAgICBtaW5IZWlnaHQ6IDY0MCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6IFwiIzE3MjMxRVwiLFxuICAgIGF1dG9IaWRlTWVudUJhcjogdHJ1ZSxcbiAgICB3ZWJQcmVmZXJlbmNlczoge1xuICAgICAgcHJlbG9hZDogcGF0aC5qb2luKF9fZGlybmFtZSwgXCJwcmVsb2FkLmNqc1wiKSxcbiAgICAgIGNvbnRleHRJc29sYXRpb246IHRydWUsXG4gICAgICBub2RlSW50ZWdyYXRpb246IGZhbHNlLFxuICAgIH0sXG4gIH0pO1xuXG4gIGlmIChpc0Rldikge1xuICAgIHdpbi5sb2FkVVJMKFwiaHR0cDovL2xvY2FsaG9zdDo1MTczXCIpO1xuICAgIHdpbi53ZWJDb250ZW50cy5vcGVuRGV2VG9vbHMoeyBtb2RlOiBcImRldGFjaFwiIH0pO1xuICB9IGVsc2Uge1xuICAgIHdpbi5sb2FkRmlsZShwYXRoLmpvaW4oX19kaXJuYW1lLCBcIi4uXCIsIFwiZGlzdFwiLCBcImluZGV4Lmh0bWxcIikpO1xuICB9XG59XG5cbmFwcC53aGVuUmVhZHkoKS50aGVuKCgpID0+IHtcbiAgcmVnaXN0ZXJJcGMoKTtcbiAgY3JlYXRlV2luZG93KCk7XG4gIGFwcC5vbihcImFjdGl2YXRlXCIsICgpID0+IHtcbiAgICBpZiAoQnJvd3NlcldpbmRvdy5nZXRBbGxXaW5kb3dzKCkubGVuZ3RoID09PSAwKSBjcmVhdGVXaW5kb3coKTtcbiAgfSk7XG59KTtcblxuYXBwLm9uKFwid2luZG93LWFsbC1jbG9zZWRcIiwgKCkgPT4ge1xuICBpZiAocHJvY2Vzcy5wbGF0Zm9ybSAhPT0gXCJkYXJ3aW5cIikgYXBwLnF1aXQoKTtcbn0pO1xuIiwgImltcG9ydCB0eXBlIHsgRHJhd2luZ0RhdGEgfSBmcm9tIFwiLi4vc3JjL2NvcmUvdHlwZXNcIjtcblxuY29uc3QgQkFTRV9VUkwgPSBcImh0dHBzOi8vb3BlbmNvZGUuYWkvemVuL2dvL3YxXCI7XG5jb25zdCBTRVNTSU9OX0lEID0gXCJyYXNjaGV0LWFwcFwiO1xuXG5mdW5jdGlvbiBoZWFkZXJzKGtleTogc3RyaW5nKTogUmVjb3JkPHN0cmluZywgc3RyaW5nPiB7XG4gIHJldHVybiB7XG4gICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke2tleX1gLFxuICAgIFwieC1vcGVuY29kZS1zZXNzaW9uXCI6IFNFU1NJT05fSUQsXG4gICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGNhbGw8VD4odXJsOiBzdHJpbmcsIGluaXQ6IFJlcXVlc3RJbml0LCByZXRyaWVzID0gMSk6IFByb21pc2U8VD4ge1xuICBsZXQgcmVzOiBSZXNwb25zZTtcbiAgZm9yIChsZXQgYXR0ZW1wdCA9IDA7IDsgYXR0ZW1wdCsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIHJlcyA9IGF3YWl0IGZldGNoKHVybCwgaW5pdCk7XG4gICAgICBicmVhaztcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnN0IGUgPSBlcnIgYXMgRXJyb3I7XG4gICAgICBpZiAoZS5uYW1lID09PSBcIlRpbWVvdXRFcnJvclwiIHx8IGUubmFtZSA9PT0gXCJBYm9ydEVycm9yXCIpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiXHUwNDFEXHUwNDM1IFx1MDQzNFx1MDQzRVx1MDQzNlx1MDQzNFx1MDQzMFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0QyBcdTA0M0VcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDJcdTA0MzAgXHUwNDE4XHUwNDE4IChcdTA0NDJcdTA0MzBcdTA0MzlcdTA0M0NcdTA0MzBcdTA0NDNcdTA0NDIgMiBcdTA0M0NcdTA0MzhcdTA0M0QpLiBcdTA0MUZcdTA0M0VcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0MzFcdTA0NDNcdTA0MzlcdTA0NDJcdTA0MzUgXHUwNDM1XHUwNDQ5XHUwNDUxIFx1MDQ0MFx1MDQzMFx1MDQzNy5cIik7XG4gICAgICB9XG4gICAgICBpZiAoYXR0ZW1wdCA8IHJldHJpZXMpIGNvbnRpbnVlOyAvLyBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzJcdTA0NEJcdTA0MzkgXHUwNDQxXHUwNDM1XHUwNDQyXHUwNDM1XHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQ0MVx1MDQzMVx1MDQzRVx1MDQzOSBcdTIwMTQgXHUwNDNGXHUwNDNFXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDRGXHUwNDM1XHUwNDNDXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MURcdTA0MzVcdTA0NDIgXHUwNDNGXHUwNDNFXHUwNDM0XHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzQSBcdTA0NDFcdTA0MzVcdTA0NDBcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDMgXHUwNDE4XHUwNDE4LiBcdTA0MUZcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NENcdTA0NDJcdTA0MzUgXHUwNDM4XHUwNDNEXHUwNDQyXHUwNDM1XHUwNDQwXHUwNDNEXHUwNDM1XHUwNDQyLlwiKTtcbiAgICB9XG4gIH1cbiAgaWYgKCFyZXMub2spIHtcbiAgICBsZXQgZGV0YWlsID0gXCJcIjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgYm9keSA9IGF3YWl0IHJlcy50ZXh0KCk7XG4gICAgICBkZXRhaWwgPSBib2R5LnNsaWNlKDAsIDEyMCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvKiBcdTA0NDJcdTA0MzVcdTA0M0JcdTA0M0UgXHUwNDNEXHUwNDM1XHUwNDM0XHUwNDNFXHUwNDQxXHUwNDQyXHUwNDQzXHUwNDNGXHUwNDNEXHUwNDNFICovXG4gICAgfVxuICAgIGNvbnN0IGhpbnQgPVxuICAgICAgcmVzLnN0YXR1cyA9PT0gNDAxIHx8IHJlcy5zdGF0dXMgPT09IDQwM1xuICAgICAgICA/IFwiXHUwNDFGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDRDXHUwNDQyXHUwNDM1LCBcdTA0NDdcdTA0NDJcdTA0M0UgXHUwNDNBXHUwNDNCXHUwNDRFXHUwNDQ3IFx1MDQzMlx1MDQ0MVx1MDQ0Mlx1MDQzMFx1MDQzMlx1MDQzQlx1MDQzNVx1MDQzRCBcdTA0NDZcdTA0MzVcdTA0M0JcdTA0MzhcdTA0M0FcdTA0M0VcdTA0M0MgKFx1MDQzRFx1MDQzMFx1MDQ0N1x1MDQzOFx1MDQzRFx1MDQzMFx1MDQzNVx1MDQ0Mlx1MDQ0MVx1MDQ0RiBcdTA0NDEgb2Nfc2tfKS5cIlxuICAgICAgICA6IFwiXHUwNDFGXHUwNDNFXHUwNDMyXHUwNDQyXHUwNDNFXHUwNDQwXHUwNDM4XHUwNDQyXHUwNDM1IFx1MDQzRlx1MDQzRVx1MDQzRlx1MDQ0Qlx1MDQ0Mlx1MDQzQVx1MDQ0MyBcdTA0M0ZcdTA0M0VcdTA0MzdcdTA0MzZcdTA0MzUuXCI7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBcdTA0MUVcdTA0NDhcdTA0MzhcdTA0MzFcdTA0M0FcdTA0MzAgXHUwNDQxXHUwNDM1XHUwNDQwXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDMwIFx1MDQxOFx1MDQxOCAoSFRUUCAke3Jlcy5zdGF0dXN9KS4gJHtoaW50fSAke2RldGFpbH1gLnRyaW0oKSk7XG4gIH1cbiAgcmV0dXJuIChhd2FpdCByZXMuanNvbigpKSBhcyBUO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbGlzdE1vZGVscyhrZXk6IHN0cmluZyk6IFByb21pc2U8eyBpZDogc3RyaW5nOyBuYW1lOiBzdHJpbmcgfVtdPiB7XG4gIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsPHsgZGF0YTogeyBpZDogc3RyaW5nOyBuYW1lPzogc3RyaW5nIH1bXSB9PihgJHtCQVNFX1VSTH0vbW9kZWxzYCwge1xuICAgIGhlYWRlcnM6IGhlYWRlcnMoa2V5KSxcbiAgfSk7XG4gIHJldHVybiAoZGF0YS5kYXRhID8/IFtdKS5tYXAoKG0pID0+ICh7IGlkOiBtLmlkLCBuYW1lOiBtLm5hbWUgPz8gbS5pZCB9KSk7XG59XG5cbi8qKiBcdTA0MjFcdTA0NDJcdTA0NDBcdTA0M0VcdTA0MzNcdTA0MzBcdTA0NEYgXHUwNDMyXHUwNDMwXHUwNDNCXHUwNDM4XHUwNDM0XHUwNDMwXHUwNDQ2XHUwNDM4XHUwNDRGIFx1MDQzRVx1MDQ0Mlx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQzMCBcdTA0MThcdTA0MTggXHUyMTkyIERyYXdpbmdEYXRhIHwgbnVsbCAqL1xuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlRHJhd2luZ0RhdGEocmF3OiBzdHJpbmcpOiBEcmF3aW5nRGF0YSB8IG51bGwge1xuICBjb25zdCBtYXRjaCA9IHJhdy5tYXRjaCgvXFx7W1xcc1xcU10qXFx9Lyk7XG4gIGlmICghbWF0Y2gpIHJldHVybiBudWxsO1xuICBsZXQgb2JqOiB1bmtub3duO1xuICB0cnkge1xuICAgIG9iaiA9IEpTT04ucGFyc2UobWF0Y2hbMF0pO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuICBpZiAodHlwZW9mIG9iaiAhPT0gXCJvYmplY3RcIiB8fCBvYmogPT09IG51bGwpIHJldHVybiBudWxsO1xuICBjb25zdCBvID0gb2JqIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuICBjb25zdCBiZW5kcyA9IHR5cGVvZiBvLmJlbmRzID09PSBcIm51bWJlclwiICYmIG8uYmVuZHMgPj0gMCA/IE1hdGgucm91bmQoby5iZW5kcykgOiBudWxsO1xuICBpZiAoYmVuZHMgPT09IG51bGwpIHJldHVybiBudWxsO1xuICBjb25zdCB3ZWxkczogeyBsZW5ndGhNOiBudW1iZXI7IGxlZ01tOiBudW1iZXIgfVtdID0gW107XG4gIGlmIChBcnJheS5pc0FycmF5KG8ud2VsZHMpKSB7XG4gICAgZm9yIChjb25zdCB3IG9mIG8ud2VsZHMgYXMgdW5rbm93bltdKSB7XG4gICAgICBjb25zdCByZWMgPSB3IGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgbnVsbDtcbiAgICAgIGlmIChcbiAgICAgICAgdHlwZW9mIHJlYyA9PT0gXCJvYmplY3RcIiAmJlxuICAgICAgICByZWMgIT09IG51bGwgJiZcbiAgICAgICAgdHlwZW9mIHJlYy5sZW5ndGhNID09PSBcIm51bWJlclwiICYmXG4gICAgICAgIHJlYy5sZW5ndGhNID4gMCAmJlxuICAgICAgICB0eXBlb2YgcmVjLmxlZ01tID09PSBcIm51bWJlclwiICYmXG4gICAgICAgIHJlYy5sZWdNbSA+IDBcbiAgICAgICkge1xuICAgICAgICB3ZWxkcy5wdXNoKHsgbGVuZ3RoTTogcmVjLmxlbmd0aE0gYXMgbnVtYmVyLCBsZWdNbTogcmVjLmxlZ01tIGFzIG51bWJlciB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHsgYmVuZHMsIHdlbGRzIH07XG59XG5cbmNvbnN0IFBST01QVCA9IGBcdTA0MjJcdTA0NEIgXHUyMDE0IFx1MDQzRVx1MDQzRlx1MDQ0Qlx1MDQ0Mlx1MDQzRFx1MDQ0Qlx1MDQzOSBcdTA0NDJcdTA0MzVcdTA0NDVcdTA0M0RcdTA0M0VcdTA0M0JcdTA0M0VcdTA0MzMtXHUwNDQwXHUwNDMwXHUwNDQxXHUwNDQ3XHUwNDUxXHUwNDQyXHUwNDQ3XHUwNDM4XHUwNDNBLiBcdTA0MUZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzQgXHUwNDQyXHUwNDNFXHUwNDMxXHUwNDNFXHUwNDM5IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQ1MVx1MDQzNiBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0MzggXHUwNDM4XHUwNDM3IFx1MDQzQlx1MDQzOFx1MDQ0MVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQzRVx1MDQzM1x1MDQzRSBcdTA0M0NcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzAgKFx1MDQzMlx1MDQzRVx1MDQzN1x1MDQzQ1x1MDQzRVx1MDQzNlx1MDQzRFx1MDQzRSwgXHUwNDQxXHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQ1MVx1MDQzNiBcdTA0NDEgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMyXHUwNDUxXHUwNDQwXHUwNDQyXHUwNDNBXHUwNDNFXHUwNDM5IFx1MDQzOCBcdTA0NDFcdTA0MzVcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0MzVcdTA0M0MpLiBcdTA0MURcdTA0MzBcdTA0MzlcdTA0MzRcdTA0MzggXHUwNDNEXHUwNDMwIFx1MDQzRFx1MDQ1MVx1MDQzQzpcblxuMS4gXHUwNDFCXHUwNDE4XHUwNDFEXHUwNDE4XHUwNDE4IFx1MDQxM1x1MDQxOFx1MDQxMVx1MDQxMCBcdTIwMTQgXHUwNDQxXHUwNDNBXHUwNDNFXHUwNDNCXHUwNDRDXHUwNDNBXHUwNDNFIFx1MDQ0MFx1MDQzMFx1MDQzNyBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMgXHUwNDQxXHUwNDNFXHUwNDMzXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDMwOlxuICAgXHUyMDIyIFx1MDQxRFx1MDQzMCBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzJcdTA0NTFcdTA0NDBcdTA0NDJcdTA0M0FcdTA0MzUgKFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzdcdTA0MzBcdTA0MzNcdTA0M0VcdTA0NDJcdTA0M0VcdTA0MzJcdTA0M0FcdTA0MzApIFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOCBcdTA0MzNcdTA0MzhcdTA0MzFcdTA0MzAgXHUyMDE0IFx1MDQzRlx1MDQ0MFx1MDQ0Rlx1MDQzQ1x1MDQ0Qlx1MDQzNSBcdTA0M0ZcdTA0MzBcdTA0NDBcdTA0MzBcdTA0M0JcdTA0M0JcdTA0MzVcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNCXHUwNDM4XHUwNDNEXHUwNDM4XHUwNDM4IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNyBcdTA0MzRcdTA0MzVcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NEMsIFx1MDQ0N1x1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQzRSBcdTA0NDFcdTA0M0UgXHUwNDQ4XHUwNDQyXHUwNDQwXHUwNDM4XHUwNDQ1XHUwNDNFXHUwNDMyXHUwNDNFXHUwNDM5IFx1MDQzRVx1MDQ0MVx1MDQzNVx1MDQzMlx1MDQzRVx1MDQzOS5cbiAgIFx1MjAyMiBcdTA0MTIgXHUwNDQxXHUwNDM1XHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM4L1x1MDQ0MFx1MDQzMFx1MDQzN1x1MDQ0MFx1MDQzNVx1MDQzN1x1MDQzNSBcdTA0MzhcdTA0MzdcdTA0M0VcdTA0MzNcdTA0M0RcdTA0NDNcdTA0NDJcdTA0M0VcdTA0MzkgXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDM4IFx1MDQzQVx1MDQzMFx1MDQzNlx1MDQzNFx1MDQ0Qlx1MDQzOSBcdTA0M0ZcdTA0M0VcdTA0MzJcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDIgXHUwNDNBXHUwNDNFXHUwNDNEXHUwNDQyXHUwNDQzXHUwNDQwXHUwNDMwIFx1MDQ0MSBcdTA0NDBcdTA0MzBcdTA0MzRcdTA0MzhcdTA0NDNcdTA0NDFcdTA0M0VcdTA0M0MgKFI1LDUsIFIyIFx1MDQzOCBcdTA0NDIuXHUwNDNGLikgXHUyMDE0IFx1MDQ0RFx1MDQ0Mlx1MDQzRSBcdTA0MUVcdTA0MTRcdTA0MThcdTA0MUQgXHUwNDMzXHUwNDM4XHUwNDMxLlxuICAgXHUyMDIyIFx1MDQxOFx1MDQzN1x1MDQzRVx1MDQzM1x1MDQzRFx1MDQ0M1x1MDQ0Mlx1MDQ0Qlx1MDQzOSBcdTA0MUYtIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0MjgtXHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDNEXHUwNDRCXHUwNDM5IFx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0NFx1MDQzOFx1MDQzQlx1MDQ0QyA9IDIgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDMwLiBcdTA0MjNcdTA0MzNcdTA0M0VcdTA0M0JcdTA0M0VcdTA0M0EgXHUwNDEzLVx1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzN1x1MDQzRFx1MDQ0Qlx1MDQzOSA9IDEgXHUwNDMzXHUwNDM4XHUwNDMxLlxuICAgXHUwNDIxXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDM5IFx1MDQzMFx1MDQzQVx1MDQzQVx1MDQ0M1x1MDQ0MFx1MDQzMFx1MDQ0Mlx1MDQzRFx1MDQzRSBcdTA0M0ZcdTA0M0UgXHUwNDMyXHUwNDQxXHUwNDM1XHUwNDNDIFx1MDQzMlx1MDQzOFx1MDQzNFx1MDQzMFx1MDQzQyBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0MzVcdTA0MzZcdTA0MzAuXG5cbjIuIFx1MDQyMVx1MDQxMlx1MDQxMFx1MDQyMFx1MDQxRFx1MDQyQlx1MDQxNSBcdTA0MjhcdTA0MTJcdTA0MkIgXHUyMDE0IFx1MDQzNFx1MDQzQlx1MDQ0RiBcdTA0M0FcdTA0MzBcdTA0MzZcdTA0MzRcdTA0M0VcdTA0MzNcdTA0M0UgXHUwNDQ4XHUwNDMyXHUwNDMwIFx1MDQzNFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQzMCBcdTA0MzIgXHUwNDNDXHUwNDM1XHUwNDQyXHUwNDQwXHUwNDMwXHUwNDQ1IFx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUwNDMyIFx1MDQzQ1x1MDQzQzpcbiAgIFx1MjAyMiBcdTA0MUVcdTA0MzFcdTA0M0VcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYgXHUwNDNEXHUwNDMwIFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQ0Mlx1MDQzNVx1MDQzNlx1MDQzNTogXHUwNDIyMS9cdTA0MjIzL1x1MDQyMzQgXHUwNDQxIFx1MDQzMlx1MDQ0Qlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzRVx1MDQzOSwgXHUwMEFCXHUyMTE2MVx1MDBCQiwgXHUwMEFCXHUwNDIxXHUwNDMyXHUwNDMwXHUwNDQwXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQ0OFx1MDQzMlx1MDQ0QiBcdTA0M0ZcdTA0M0UgXHUwNDEzXHUwNDFFXHUwNDIxXHUwNDIyIDE0NzcxLTc2XHUwMEJCLlxuICAgXHUyMDIyIFx1MDQxQVx1MDQzMFx1MDQ0Mlx1MDQzNVx1MDQ0MiBcdTIwMTQgXHUwNDQ2XHUwNDM4XHUwNDQ0XHUwNDQwXHUwNDMwIFx1MDQzRlx1MDQzRVx1MDQ0MVx1MDQzQlx1MDQzNSBcdTAwQUJcdTA0MUFcdTAwQkIgKFx1MDQxQTMsIFx1MDQxQTQsIFx1MDQxQTUpIFx1MDQzOFx1MDQzQlx1MDQzOCBcdTA0NDJcdTA0MzVcdTA0M0FcdTA0NDFcdTA0NDJcdTA0M0VcdTA0M0MgXHUwMEFCXHUwNDNBXHUwNDMwXHUwNDQyXHUwNDM1XHUwNDQyIDRcdTAwQkIuIFx1MDQxNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0M0FcdTA0MzBcdTA0NDJcdTA0MzVcdTA0NDIgXHUwNDNEXHUwNDM4XHUwNDMzXHUwNDM0XHUwNDM1IFx1MDQzRFx1MDQzNSBcdTA0NDNcdTA0M0FcdTA0MzBcdTA0MzdcdTA0MzBcdTA0M0QgXHUyMDE0IFx1MDQzRlx1MDQ0MFx1MDQzOFx1MDQzQ1x1MDQzOCA0LlxuICAgXHUyMDIyIFx1MDQxNFx1MDQzQlx1MDQzOFx1MDQzRFx1MDQ0MyBcdTA0NDhcdTA0MzJcdTA0MzAgXHUwNDMxXHUwNDM1XHUwNDQwXHUwNDM4IFx1MDQzOFx1MDQzNyBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0NcdTA0MzVcdTA0NDBcdTA0M0VcdTA0MzIgXHUwNDM4XHUwNDNCXHUwNDM4IFx1MDQzRlx1MDQzRSBcdTA0MzRcdTA0M0JcdTA0MzhcdTA0M0RcdTA0MzUgXHUwNDNBXHUwNDQwXHUwNDNFXHUwNDNDXHUwNDNBXHUwNDM4LlxuXG5cdTA0MUVcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDJcdTA0NEMgXHUwNDIxXHUwNDIyXHUwNDIwXHUwNDFFXHUwNDEzXHUwNDFFIFx1MDQzRVx1MDQzNFx1MDQzRFx1MDQzOFx1MDQzQyBKU09OLVx1MDQzRVx1MDQzMVx1MDQ0QVx1MDQzNVx1MDQzQVx1MDQ0Mlx1MDQzRVx1MDQzQyBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDNGXHUwNDNFXHUwNDRGXHUwNDQxXHUwNDNEXHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM5Olxue1wiYmVuZHNcIjogPFx1MDQ0N1x1MDQzOFx1MDQ0MVx1MDQzQlx1MDQzRT4sIFwid2VsZHNcIjogW3tcImxlbmd0aE1cIjogPFx1MDQzQ1x1MDQzNVx1MDQ0Mlx1MDQ0MFx1MDQ0Qj4sIFwibGVnTW1cIjogPFx1MDQzQ1x1MDQzQz59XX1cblx1MDQxNFx1MDQ0MFx1MDQzRVx1MDQzMVx1MDQzRFx1MDQ0Qlx1MDQzNSBcdTA0MzdcdTA0M0RcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0RcdTA0MzhcdTA0NEYgXHUyMDE0IFx1MDQ0N1x1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzNyBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0NDMuIFx1MDQxNVx1MDQ0MVx1MDQzQlx1MDQzOCBcdTA0NDhcdTA0MzJcdTA0M0VcdTA0MzIgXHUwNDNEXHUwNDM1XHUwNDQyIFx1MjAxNCBcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0M0VcdTA0MzkgXHUwNDQxXHUwNDNGXHUwNDM4XHUwNDQxXHUwNDNFXHUwNDNBOyBcdTA0MzVcdTA0NDFcdTA0M0JcdTA0MzggXHUwNDM0XHUwNDM1XHUwNDQyXHUwNDMwXHUwNDNCXHUwNDRDIFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0MVx1MDQzQVx1MDQzMFx1MDQ0RiBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDNFXHUwNDMyIFx1MjAxNCBiZW5kczogMC5gO1xuXG5mdW5jdGlvbiBjaGF0Qm9keShtb2RlbDogc3RyaW5nLCBpbWFnZXM6IHN0cmluZ1tdLCByZXRyeU5vdGU6IHN0cmluZykge1xuICByZXR1cm4ge1xuICAgIG1vZGVsLFxuICAgIHRlbXBlcmF0dXJlOiAwLFxuICAgIG1lc3NhZ2VzOiBbXG4gICAgICB7XG4gICAgICAgIHJvbGU6IFwidXNlclwiLFxuICAgICAgICBjb250ZW50OiBbXG4gICAgICAgICAgeyB0eXBlOiBcInRleHRcIiwgdGV4dDogUFJPTVBUICsgcmV0cnlOb3RlIH0sXG4gICAgICAgICAgLi4uaW1hZ2VzLm1hcCgodXJsKSA9PiAoeyB0eXBlOiBcImltYWdlX3VybFwiLCBpbWFnZV91cmw6IHsgdXJsIH0gfSkpLFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICBdLFxuICB9O1xufVxuXG5pbnRlcmZhY2UgQW5hbHl6ZUFyZ3Mge1xuICBrZXk6IHN0cmluZztcbiAgbW9kZWw6IHN0cmluZztcbiAgLyoqIGRhdGE6VVJMIFx1MDQzOFx1MDQzN1x1MDQzRVx1MDQzMVx1MDQ0MFx1MDQzMFx1MDQzNlx1MDQzNVx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NDYgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDM1XHUwNDM2XHUwNDMwIChQTkcvSlBFRyksIFx1MDQzM1x1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzMlx1MDQ0Qlx1MDQzNSBcdTA0MzIgXHUwNDQwXHUwNDM1XHUwNDNEXHUwNDM0XHUwNDM1XHUwNDQwXHUwNDM1XHUwNDQwXHUwNDM1IFx1MDQzOFx1MDQzNyBQREYgKi9cbiAgaW1hZ2VzOiBzdHJpbmdbXTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGFuYWx5emVEcmF3aW5nKGFyZ3M6IEFuYWx5emVBcmdzKTogUHJvbWlzZTxEcmF3aW5nRGF0YT4ge1xuICBjb25zdCB7IGtleSwgbW9kZWwsIGltYWdlcyB9ID0gYXJncztcbiAgY29uc3QgYXNrID0gKHJldHJ5Tm90ZSA9IFwiXCIpID0+XG4gICAgY2FsbDx7IGNob2ljZXM6IHsgbWVzc2FnZTogeyBjb250ZW50OiBzdHJpbmcgfSB9W10gfT4oYCR7QkFTRV9VUkx9L2NoYXQvY29tcGxldGlvbnNgLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgaGVhZGVyczogaGVhZGVycyhrZXkpLFxuICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoY2hhdEJvZHkobW9kZWwsIGltYWdlcywgcmV0cnlOb3RlKSksXG4gICAgICBzaWduYWw6IEFib3J0U2lnbmFsLnRpbWVvdXQoMTIwXzAwMCksXG4gICAgfSk7XG5cbiAgY29uc3QgcmVhZCA9IChkYXRhOiB7IGNob2ljZXM6IHsgbWVzc2FnZTogeyBjb250ZW50OiBzdHJpbmcgfSB9W10gfSkgPT4ge1xuICAgIGNvbnN0IHJhdyA9IGRhdGEuY2hvaWNlcz8uWzBdPy5tZXNzYWdlPy5jb250ZW50ID8/IFwiXCI7XG4gICAgcmV0dXJuIHBhcnNlRHJhd2luZ0RhdGEocmF3KTtcbiAgfTtcblxuICBsZXQgcGFyc2VkID0gcmVhZChhd2FpdCBhc2soKSk7XG4gIC8vIFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQ0MVx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQ0MSBcdTA0M0ZcdTA0NDBcdTA0MzggXHUwNDNGXHUwNDQzXHUwNDQxXHUwNDQyXHUwNDNFXHUwNDNDIFx1MDQ0MFx1MDQzNVx1MDQzN1x1MDQ0M1x1MDQzQlx1MDQ0Q1x1MDQ0Mlx1MDQzMFx1MDQ0Mlx1MDQzNTogXHUwNDNDXHUwNDNFXHUwNDM0XHUwNDM1XHUwNDNCXHUwNDRDIFx1MDQzQ1x1MDQzRVx1MDQzM1x1MDQzQlx1MDQzMCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0ZcdTA0NDNcdTA0NDFcdTA0NDJcdTA0MzhcdTA0NDJcdTA0NEMgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDRCL1x1MDQ0OFx1MDQzMlx1MDQ0QlxuICBpZiAocGFyc2VkICYmIHBhcnNlZC5iZW5kcyA9PT0gMCAmJiBwYXJzZWQud2VsZHMubGVuZ3RoID09PSAwKSB7XG4gICAgcGFyc2VkID0gcmVhZChhd2FpdCBhc2soXCJcXG5cXG5cdTA0MTJcdTA0MURcdTA0MThcdTA0MUNcdTA0MTBcdTA0MURcdTA0MThcdTA0MTU6IFx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQzNVx1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzMlx1MDQzNVx1MDQ0MFx1MDQ0QyBcdTA0NDdcdTA0MzVcdTA0NDBcdTA0NDJcdTA0NTFcdTA0MzYgXHUwNDM1XHUwNDQ5XHUwNDUxIFx1MDQ0MFx1MDQzMFx1MDQzNy4gXHUwNDFGXHUwNDNCXHUwNDNFXHUwNDQxXHUwNDNBXHUwNDMwXHUwNDRGIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0QyBcdTA0MzFcdTA0MzVcdTA0MzcgXHUwNDM1XHUwNDM0XHUwNDM4XHUwNDNEXHUwNDNFXHUwNDMzXHUwNDNFIFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMCBcdTA0MzggXHUwNDMxXHUwNDM1XHUwNDM3IFx1MDQ0OFx1MDQzMlx1MDQzRVx1MDQzMiBcdTIwMTQgXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNBXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDRDLiBcdTA0MThcdTA0NDlcdTA0MzggXHUwNDNCXHUwNDM4XHUwNDNEXHUwNDM4XHUwNDM4IFx1MDQzM1x1MDQzOFx1MDQzMVx1MDQzMCBcdTA0M0RcdTA0MzAgXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDMyXHUwNDUxXHUwNDQwXHUwNDQyXHUwNDNBXHUwNDM1IFx1MDQzOCBcdTA0MzIgXHUwNDQxXHUwNDM1XHUwNDQ3XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDM4LlwiKSk7XG4gIH1cbiAgaWYgKCFwYXJzZWQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJcdTA0MThcdTA0MTggXHUwNDNEXHUwNDM1IFx1MDQ0MVx1MDQzQ1x1MDQzRVx1MDQzMyBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0M0VcdTA0MzFcdTA0NDBcdTA0MzBcdTA0NDJcdTA0NEMgXHUwNDQ3XHUwNDM1XHUwNDQwXHUwNDQyXHUwNDUxXHUwNDM2LiBcdTA0MTJcdTA0MzJcdTA0MzVcdTA0MzRcdTA0MzhcdTA0NDJcdTA0MzUgXHUwNDMzXHUwNDM4XHUwNDMxXHUwNDRCIFx1MDQzOCBcdTA0NDhcdTA0MzJcdTA0NEIgXHUwNDMyXHUwNDQwXHUwNDQzXHUwNDQ3XHUwNDNEXHUwNDQzXHUwNDRFLlwiKTtcbiAgfVxuICByZXR1cm4gcGFyc2VkO1xufVxuIiwgImltcG9ydCBEeGZQYXJzZXIgZnJvbSBcImR4Zi1wYXJzZXJcIjtcbmltcG9ydCB0eXBlIHsgRHhmR2VvbWV0cnkgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG5pbnRlcmZhY2UgU2VnIHtcbiAgeDE6IG51bWJlcjtcbiAgeTE6IG51bWJlcjtcbiAgeDI6IG51bWJlcjtcbiAgeTI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENpcmNsZSB7XG4gIGN4OiBudW1iZXI7XG4gIGN5OiBudW1iZXI7XG4gIHI6IG51bWJlcjtcbn1cblxuY29uc3QgRVBTID0gMWUtNjtcblxuZnVuY3Rpb24gdW5pdHNTY2FsZShoZWFkZXI6IFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5kZWZpbmVkKTogbnVtYmVyIHtcbiAgY29uc3QgdiA9IGhlYWRlcj8uW1wiJElOU1VOSVRTXCJdIGFzIG51bWJlciB8IHVuZGVmaW5lZDtcbiAgLy8gMC80L1x1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgXHUyMDE0IFx1MDQzQ1x1MDQzQzsgMSBcdTIwMTQgXHUwNDM0XHUwNDRFXHUwNDM5XHUwNDNDLCAyIFx1MjAxNCBcdTA0NDRcdTA0NDNcdTA0NDIsIDUgXHUyMDE0IFx1MDQ0MVx1MDQzQywgNiBcdTIwMTQgXHUwNDNDXG4gIHN3aXRjaCAodikge1xuICAgIGNhc2UgMTpcbiAgICAgIHJldHVybiAyNS40O1xuICAgIGNhc2UgMjpcbiAgICAgIHJldHVybiAzMDQuODtcbiAgICBjYXNlIDU6XG4gICAgICByZXR1cm4gMTA7XG4gICAgY2FzZSA2OlxuICAgICAgcmV0dXJuIDEwMDA7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiAxO1xuICB9XG59XG5cbi8qKiBcdTA0MTdcdTA0MzBcdTA0M0NcdTA0NEJcdTA0M0FcdTA0MzBcdTA0MzVcdTA0NDIgXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDM1XHUwNDM3XHUwNDNBXHUwNDM4IFx1MDQzMiBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0NDJcdTA0NDNcdTA0NDBcdTA0NEIgXHUwNDM4IFx1MDQ0MVx1MDQ0N1x1MDQzOFx1MDQ0Mlx1MDQzMFx1MDQzNVx1MDQ0MiBcdTA0M0ZcdTA0M0JcdTA0M0VcdTA0NDlcdTA0MzBcdTA0MzRcdTA0NEMgXHUwNDNBXHUwNDMwXHUwNDM2XHUwNDM0XHUwNDNFXHUwNDMzXHUwNDNFIChcdTA0NDRcdTA0M0VcdTA0NDBcdTA0M0NcdTA0NDNcdTA0M0JcdTA0MzAgXHUwNDQ4XHUwNDNEXHUwNDQzXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGKS4gKi9cbmZ1bmN0aW9uIGNoYWluTG9vcHMoc2VnczogU2VnW10pOiB7IGFyZWE6IG51bWJlcjsgcGVyaW1ldGVyOiBudW1iZXI7IHc6IG51bWJlcjsgaDogbnVtYmVyIH1bXSB7XG4gIGNvbnN0IHJlbWFpbmluZyA9IFsuLi5zZWdzXTtcbiAgY29uc3QgbG9vcHM6IHsgYXJlYTogbnVtYmVyOyBwZXJpbWV0ZXI6IG51bWJlcjsgdzogbnVtYmVyOyBoOiBudW1iZXIgfVtdID0gW107XG5cbiAgd2hpbGUgKHJlbWFpbmluZy5sZW5ndGggPiAwKSB7XG4gICAgY29uc3QgbG9vcDogU2VnW10gPSBbcmVtYWluaW5nLnBvcCgpIV07XG4gICAgbGV0IGNsb3NlZCA9IGZhbHNlO1xuICAgIHdoaWxlICghY2xvc2VkICYmIHJlbWFpbmluZy5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCB0YWlsID0gbG9vcFtsb29wLmxlbmd0aCAtIDFdLngyO1xuICAgICAgY29uc3QgdGFpbFkgPSBsb29wW2xvb3AubGVuZ3RoIC0gMV0ueTI7XG4gICAgICBsZXQgaWR4ID0gcmVtYWluaW5nLmZpbmRJbmRleChcbiAgICAgICAgKHMpID0+XG4gICAgICAgICAgKE1hdGguYWJzKHMueDEgLSB0YWlsKSA8IEVQUyAmJiBNYXRoLmFicyhzLnkxIC0gdGFpbFkpIDwgRVBTKSB8fFxuICAgICAgICAgIChNYXRoLmFicyhzLngyIC0gdGFpbCkgPCBFUFMgJiYgTWF0aC5hYnMocy55MiAtIHRhaWxZKSA8IEVQUyksXG4gICAgICApO1xuICAgICAgaWYgKGlkeCA9PT0gLTEpIGJyZWFrO1xuICAgICAgY29uc3Qgc2VnID0gcmVtYWluaW5nLnNwbGljZShpZHgsIDEpWzBdO1xuICAgICAgaWYgKE1hdGguYWJzKHNlZy54MiAtIHRhaWwpIDwgRVBTICYmIE1hdGguYWJzKHNlZy55MiAtIHRhaWxZKSA8IEVQUykge1xuICAgICAgICBsb29wLnB1c2goeyB4MTogc2VnLngyLCB5MTogc2VnLnkyLCB4Mjogc2VnLngxLCB5Mjogc2VnLnkxIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbG9vcC5wdXNoKHNlZyk7XG4gICAgICB9XG4gICAgICBjb25zdCBoZWFkID0gbG9vcFswXS54MTtcbiAgICAgIGNvbnN0IGhlYWRZID0gbG9vcFswXS55MTtcbiAgICAgIGNvbnN0IGxhc3QgPSBsb29wW2xvb3AubGVuZ3RoIC0gMV07XG4gICAgICBpZiAoTWF0aC5hYnMobGFzdC54MiAtIGhlYWQpIDwgRVBTICYmIE1hdGguYWJzKGxhc3QueTIgLSBoZWFkWSkgPCBFUFMpIGNsb3NlZCA9IHRydWU7XG4gICAgfVxuICAgIGlmICghY2xvc2VkKSBjb250aW51ZTsgLy8gXHUwNDNEXHUwNDM1XHUwNDM3XHUwNDMwXHUwNDNDXHUwNDNBXHUwNDNEXHUwNDQzXHUwNDQyXHUwNDRCXHUwNDM1IFx1MDQzRlx1MDQ0M1x1MDQ0Mlx1MDQzOCBcdTA0M0RcdTA0MzUgXHUwNDNFXHUwNDMxXHUwNDQwXHUwNDMwXHUwNDM3XHUwNDQzXHUwNDRFXHUwNDQyIFx1MDQzNFx1MDQzNVx1MDQ0Mlx1MDQzMFx1MDQzQlx1MDQ0Q1xuXG4gICAgbGV0IGFyZWEgPSAwO1xuICAgIGxldCBwZXJpbWV0ZXIgPSAwO1xuICAgIGxldCBtaW5YID0gSW5maW5pdHk7XG4gICAgbGV0IG1pblkgPSBJbmZpbml0eTtcbiAgICBsZXQgbWF4WCA9IC1JbmZpbml0eTtcbiAgICBsZXQgbWF4WSA9IC1JbmZpbml0eTtcbiAgICBmb3IgKGNvbnN0IHMgb2YgbG9vcCkge1xuICAgICAgYXJlYSArPSBzLngxICogcy55MiAtIHMueDIgKiBzLnkxO1xuICAgICAgcGVyaW1ldGVyICs9IE1hdGguaHlwb3Qocy54MiAtIHMueDEsIHMueTIgLSBzLnkxKTtcbiAgICAgIG1pblggPSBNYXRoLm1pbihtaW5YLCBzLngxLCBzLngyKTtcbiAgICAgIG1pblkgPSBNYXRoLm1pbihtaW5ZLCBzLnkxLCBzLnkyKTtcbiAgICAgIG1heFggPSBNYXRoLm1heChtYXhYLCBzLngxLCBzLngyKTtcbiAgICAgIG1heFkgPSBNYXRoLm1heChtYXhZLCBzLnkxLCBzLnkyKTtcbiAgICB9XG4gICAgbG9vcHMucHVzaCh7IGFyZWE6IE1hdGguYWJzKGFyZWEpIC8gMiwgcGVyaW1ldGVyLCB3OiBtYXhYIC0gbWluWCwgaDogbWF4WSAtIG1pblkgfSk7XG4gIH1cbiAgcmV0dXJuIGxvb3BzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYW5hbHl6ZUR4Zih0ZXh0OiBzdHJpbmcpOiBEeGZHZW9tZXRyeSB7XG4gIGNvbnN0IHBhcnNlciA9IG5ldyBEeGZQYXJzZXIoKTtcbiAgbGV0IHBhcnNlZDogeyBlbnRpdGllcz86IHVua25vd25bXTsgaGVhZGVyPzogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfTtcbiAgdHJ5IHtcbiAgICBwYXJzZWQgPSBwYXJzZXIucGFyc2VTeW5jKHRleHQpIGFzIHR5cGVvZiBwYXJzZWQ7XG4gIH0gY2F0Y2gge1xuICAgIHRocm93IG5ldyBFcnJvcihcIlx1MDQxRFx1MDQzNSBcdTA0NDNcdTA0MzRcdTA0MzBcdTA0M0JcdTA0M0VcdTA0NDFcdTA0NEMgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQ3XHUwNDM4XHUwNDQyXHUwNDMwXHUwNDQyXHUwNDRDIERYRi1cdTA0NDRcdTA0MzBcdTA0MzlcdTA0M0JcIik7XG4gIH1cbiAgY29uc3Qgc2NhbGUgPSB1bml0c1NjYWxlKHBhcnNlZD8uaGVhZGVyKTtcblxuICBjb25zdCBzZWdzOiBTZWdbXSA9IFtdO1xuICBjb25zdCBjaXJjbGVzOiBDaXJjbGVbXSA9IFtdO1xuICBjb25zdCBwcmV2aWV3U2VnczogbnVtYmVyW11bXSA9IFtdO1xuICBjb25zdCBhcmNQaWVjZXM6IHsgY3g6IG51bWJlcjsgY3k6IG51bWJlcjsgcjogbnVtYmVyOyBzd2VlcDogbnVtYmVyOyBjaG9yZFN0YXJ0OiBudW1iZXI7IGNob3JkRW5kOiBudW1iZXIgfVtdID0gW107XG4gIGxldCBtaW5YID0gSW5maW5pdHk7XG4gIGxldCBtaW5ZID0gSW5maW5pdHk7XG4gIGxldCBtYXhYID0gLUluZmluaXR5O1xuICBsZXQgbWF4WSA9IC1JbmZpbml0eTtcbiAgbGV0IGN1dE0gPSAwO1xuXG4gIGNvbnN0IHRyYWNrID0gKHg6IG51bWJlciwgeTogbnVtYmVyKSA9PiB7XG4gICAgaWYgKHggPCBtaW5YKSBtaW5YID0geDtcbiAgICBpZiAoeSA8IG1pblkpIG1pblkgPSB5O1xuICAgIGlmICh4ID4gbWF4WCkgbWF4WCA9IHg7XG4gICAgaWYgKHkgPiBtYXhZKSBtYXhZID0geTtcbiAgfTtcblxuICBmb3IgKGNvbnN0IGUgb2YgKHBhcnNlZD8uZW50aXRpZXMgPz8gW10pIGFzIFJlY29yZDxzdHJpbmcsIG5ldmVyPltdKSB7XG4gICAgY29uc3QgdHlwZSA9IGUudHlwZSBhcyBzdHJpbmc7XG4gICAgaWYgKHR5cGUgPT09IFwiTElORVwiKSB7XG4gICAgICBjb25zdCB2ID0gZSBhcyB1bmtub3duIGFzIHsgdmVydGljZXM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfVtdIH07XG4gICAgICBjb25zdCBbYSwgYl0gPSB2LnZlcnRpY2VzID8/IFtdO1xuICAgICAgaWYgKCFhIHx8ICFiKSBjb250aW51ZTtcbiAgICAgIHNlZ3MucHVzaCh7IHgxOiBhLnggKiBzY2FsZSwgeTE6IGEueSAqIHNjYWxlLCB4MjogYi54ICogc2NhbGUsIHkyOiBiLnkgKiBzY2FsZSB9KTtcbiAgICAgIHRyYWNrKGEueCAqIHNjYWxlLCBhLnkgKiBzY2FsZSk7XG4gICAgICB0cmFjayhiLnggKiBzY2FsZSwgYi55ICogc2NhbGUpO1xuICAgICAgcHJldmlld1NlZ3MucHVzaChbYS54ICogc2NhbGUsIGEueSAqIHNjYWxlLCBiLnggKiBzY2FsZSwgYi55ICogc2NhbGVdKTtcbiAgICAgIGN1dE0gKz0gTWF0aC5oeXBvdCgoYi54IC0gYS54KSAqIHNjYWxlLCAoYi55IC0gYS55KSAqIHNjYWxlKSAvIDEwMDA7XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkNJUkNMRVwiKSB7XG4gICAgICBjb25zdCBjID0gZSBhcyB1bmtub3duIGFzIHsgY2VudGVyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07IHJhZGl1czogbnVtYmVyIH07XG4gICAgICBpZiAoIWM/LmNlbnRlciB8fCBjLnJhZGl1cyA9PSBudWxsKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHIgPSBjLnJhZGl1cyAqIHNjYWxlO1xuICAgICAgY2lyY2xlcy5wdXNoKHsgY3g6IGMuY2VudGVyLnggKiBzY2FsZSwgY3k6IGMuY2VudGVyLnkgKiBzY2FsZSwgciB9KTtcbiAgICAgIHRyYWNrKGMuY2VudGVyLnggKiBzY2FsZSAtIHIsIGMuY2VudGVyLnkgKiBzY2FsZSAtIHIpO1xuICAgICAgdHJhY2soYy5jZW50ZXIueCAqIHNjYWxlICsgciwgYy5jZW50ZXIueSAqIHNjYWxlICsgcik7XG4gICAgICBjdXRNICs9ICgyICogTWF0aC5QSSAqIHIpIC8gMTAwMDtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiTFdQT0xZTElORVwiIHx8IHR5cGUgPT09IFwiUE9MWUxJTkVcIikge1xuICAgICAgY29uc3QgdiA9IGUgYXMgdW5rbm93biBhcyB7IHZlcnRpY2VzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH1bXTsgc2hhcGU/OiBib29sZWFuOyBjbG9zZWQ/OiBib29sZWFuIH07XG4gICAgICBjb25zdCBwdHMgPSAodi52ZXJ0aWNlcyA/PyBbXSkubWFwKChwKSA9PiAoeyB4OiBwLnggKiBzY2FsZSwgeTogcC55ICogc2NhbGUgfSkpO1xuICAgICAgaWYgKHB0cy5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGNsb3NlZEZsYWcgPSB0eXBlID09PSBcIkxXUE9MWUxJTkVcIiA/IEJvb2xlYW4odi5zaGFwZSkgOiBCb29sZWFuKHYuY2xvc2VkKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGEgPSBwdHNbaV07XG4gICAgICAgIGNvbnN0IGlzQ2xvc2luZyA9IGkgPT09IHB0cy5sZW5ndGggLSAxO1xuICAgICAgICBpZiAoaXNDbG9zaW5nICYmICFjbG9zZWRGbGFnKSBicmVhaztcbiAgICAgICAgY29uc3QgYiA9IHB0c1soaSArIDEpICUgcHRzLmxlbmd0aF07XG4gICAgICAgIHNlZ3MucHVzaCh7IHgxOiBhLngsIHkxOiBhLnksIHgyOiBiLngsIHkyOiBiLnkgfSk7XG4gICAgICAgIHByZXZpZXdTZWdzLnB1c2goW2EueCwgYS55LCBiLngsIGIueV0pO1xuICAgICAgICB0cmFjayhhLngsIGEueSk7XG4gICAgICAgIHRyYWNrKGIueCwgYi55KTtcbiAgICAgICAgY3V0TSArPSBNYXRoLmh5cG90KGIueCAtIGEueCwgYi55IC0gYS55KSAvIDEwMDA7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIkFSQ1wiKSB7XG4gICAgICBjb25zdCBjID0gZSBhcyB1bmtub3duIGFzIHtcbiAgICAgICAgY2VudGVyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07XG4gICAgICAgIHJhZGl1czogbnVtYmVyO1xuICAgICAgICBzdGFydEFuZ2xlPzogbnVtYmVyO1xuICAgICAgICBlbmRBbmdsZT86IG51bWJlcjtcbiAgICAgICAgYW5nbGVMZW5ndGg/OiBudW1iZXI7XG4gICAgICB9O1xuICAgICAgaWYgKCFjPy5jZW50ZXIgfHwgYy5yYWRpdXMgPT0gbnVsbCkgY29udGludWU7XG4gICAgICBjb25zdCByID0gYy5yYWRpdXMgKiBzY2FsZTtcbiAgICAgIGNvbnN0IGN4ID0gYy5jZW50ZXIueCAqIHNjYWxlO1xuICAgICAgY29uc3QgY3kgPSBjLmNlbnRlci55ICogc2NhbGU7XG4gICAgICBjb25zdCBhMCA9IGMuc3RhcnRBbmdsZSA/PyAwO1xuICAgICAgY29uc3Qgc3dlZXAgPVxuICAgICAgICBjLmFuZ2xlTGVuZ3RoICE9IG51bGwgJiYgYy5hbmdsZUxlbmd0aCA+IDBcbiAgICAgICAgICA/IGMuYW5nbGVMZW5ndGhcbiAgICAgICAgICA6IChjLmVuZEFuZ2xlID8/IDApIC0gYTAgKyAoKGMuZW5kQW5nbGUgPz8gMCkgPD0gYTAgPyAyICogTWF0aC5QSSA6IDApO1xuICAgICAgY3V0TSArPSAociAqIHN3ZWVwKSAvIDEwMDA7XG4gICAgICAvLyBcdTA0MzRcdTA0NDNcdTA0MzNcdTA0MzAgXHUwNDMwXHUwNDNGXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDNBXHUwNDQxXHUwNDM4XHUwNDNDXHUwNDM4XHUwNDQwXHUwNDQzXHUwNDM1XHUwNDQyXHUwNDQxXHUwNDRGIFx1MDQ0NVx1MDQzRVx1MDQ0MFx1MDQzNFx1MDQzMFx1MDQzQ1x1MDQzOCBcdTIwMTQgXHUwNDM0XHUwNDNCXHUwNDRGIFx1MDQzRlx1MDQzQlx1MDQzRVx1MDQ0OVx1MDQzMFx1MDQzNFx1MDQzOCwgXHUwNDM3XHUwNDMwXHUwNDNDXHUwNDRCXHUwNDNBXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQzMCBcdTA0MzggXHUwNDNGXHUwNDQwXHUwNDM1XHUwNDM0XHUwNDNGXHUwNDQwXHUwNDNFXHUwNDQxXHUwNDNDXHUwNDNFXHUwNDQyXHUwNDQwXHUwNDMwXG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDYsIE1hdGguY2VpbCgoc3dlZXAgLyAoMiAqIE1hdGguUEkpKSAqIDMyKSk7XG4gICAgICBjb25zdCBjaG9yZFN0YXJ0ID0gc2Vncy5sZW5ndGg7XG4gICAgICBsZXQgcHJldiA9IHsgeDogY3ggKyByICogTWF0aC5jb3MoYTApLCB5OiBjeSArIHIgKiBNYXRoLnNpbihhMCkgfTtcbiAgICAgIHRyYWNrKHByZXYueCwgcHJldi55KTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDw9IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgY29uc3QgYW5nID0gYTAgKyAoc3dlZXAgKiBpKSAvIHN0ZXBzO1xuICAgICAgICBjb25zdCBwdCA9IHsgeDogY3ggKyByICogTWF0aC5jb3MoYW5nKSwgeTogY3kgKyByICogTWF0aC5zaW4oYW5nKSB9O1xuICAgICAgICBzZWdzLnB1c2goeyB4MTogcHJldi54LCB5MTogcHJldi55LCB4MjogcHQueCwgeTI6IHB0LnkgfSk7XG4gICAgICAgIHByZXZpZXdTZWdzLnB1c2goW3ByZXYueCwgcHJldi55LCBwdC54LCBwdC55XSk7XG4gICAgICAgIHRyYWNrKHB0LngsIHB0LnkpO1xuICAgICAgICBwcmV2ID0gcHQ7XG4gICAgICB9XG4gICAgICBhcmNQaWVjZXMucHVzaCh7IGN4LCBjeSwgciwgc3dlZXAsIGNob3JkU3RhcnQsIGNob3JkRW5kOiBzZWdzLmxlbmd0aCB9KTtcbiAgICB9IGVsc2UgaWYgKHR5cGUgPT09IFwiRUxMSVBTRVwiKSB7XG4gICAgICBjb25zdCBjID0gZSBhcyB1bmtub3duIGFzIHtcbiAgICAgICAgY2VudGVyOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07XG4gICAgICAgIG1ham9yQXhpc0VuZFBvaW50OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH07XG4gICAgICAgIGF4aXNSYXRpbz86IG51bWJlcjtcbiAgICAgICAgc3RhcnRBbmdsZURlZ3JlZXM/OiBudW1iZXI7XG4gICAgICAgIGVuZEFuZ2xlRGVncmVlcz86IG51bWJlcjtcbiAgICAgIH07XG4gICAgICBpZiAoIWM/LmNlbnRlciB8fCAhYy5tYWpvckF4aXNFbmRQb2ludCkgY29udGludWU7XG4gICAgICBjb25zdCByeCA9IE1hdGguaHlwb3QoYy5tYWpvckF4aXNFbmRQb2ludC54LCBjLm1ham9yQXhpc0VuZFBvaW50LnkpICogc2NhbGU7XG4gICAgICBjb25zdCByeSA9IHJ4ICogKGMuYXhpc1JhdGlvID8/IDEpO1xuICAgICAgY29uc3Qgcm90ID0gTWF0aC5hdGFuMihjLm1ham9yQXhpc0VuZFBvaW50LnksIGMubWFqb3JBeGlzRW5kUG9pbnQueCk7XG4gICAgICBjb25zdCBhMCA9IGMuc3RhcnRBbmdsZURlZ3JlZXMgPz8gMDtcbiAgICAgIGNvbnN0IGExID0gYy5lbmRBbmdsZURlZ3JlZXMgPz8gMiAqIE1hdGguUEk7XG4gICAgICBsZXQgcHJldjogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8PSA0ODsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHQgPSBhMCArICgoYTEgLSBhMCkgKiBpKSAvIDQ4O1xuICAgICAgICBjb25zdCBleCA9IHJ4ICogTWF0aC5jb3ModCk7XG4gICAgICAgIGNvbnN0IGV5ID0gcnkgKiBNYXRoLnNpbih0KTtcbiAgICAgICAgY29uc3QgcHQgPSB7XG4gICAgICAgICAgeDogYy5jZW50ZXIueCAqIHNjYWxlICsgZXggKiBNYXRoLmNvcyhyb3QpIC0gZXkgKiBNYXRoLnNpbihyb3QpLFxuICAgICAgICAgIHk6IGMuY2VudGVyLnkgKiBzY2FsZSArIGV4ICogTWF0aC5zaW4ocm90KSArIGV5ICogTWF0aC5jb3Mocm90KSxcbiAgICAgICAgfTtcbiAgICAgICAgdHJhY2socHQueCwgcHQueSk7XG4gICAgICAgIGlmIChwcmV2KSB7XG4gICAgICAgICAgc2Vncy5wdXNoKHsgeDE6IHByZXYueCwgeTE6IHByZXYueSwgeDI6IHB0LngsIHkyOiBwdC55IH0pO1xuICAgICAgICAgIHByZXZpZXdTZWdzLnB1c2goW3ByZXYueCwgcHJldi55LCBwdC54LCBwdC55XSk7XG4gICAgICAgICAgY3V0TSArPSBNYXRoLmh5cG90KHB0LnggLSBwcmV2LngsIHB0LnkgLSBwcmV2LnkpIC8gMTAwMDtcbiAgICAgICAgfVxuICAgICAgICBwcmV2ID0gcHQ7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0eXBlID09PSBcIlNQTElORVwiKSB7XG4gICAgICAvLyBcdTA0MzBcdTA0M0ZcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0M0FcdTA0NDFcdTA0MzhcdTA0M0NcdTA0MzBcdTA0NDZcdTA0MzhcdTA0NEYgXHUwNDNGXHUwNDNFIFx1MDQzRVx1MDQzRlx1MDQzRVx1MDQ0MFx1MDQzRFx1MDQ0Qlx1MDQzQyBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0FcdTA0MzBcdTA0M0MgXHUyMDE0IFx1MDQzMVx1MDQzQlx1MDQzOFx1MDQzN1x1MDQzQVx1MDQzRSBcdTA0M0EgXHUwNDQwXHUwNDM1XHUwNDMwXHUwNDNCXHUwNDRDXHUwNDNEXHUwNDNFXHUwNDNDXHUwNDQzIFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MFx1MDQ0MyBcdTA0NDBcdTA0MzVcdTA0MzdcdTA0MzBcbiAgICAgIGNvbnN0IHYgPSBlIGFzIHVua25vd24gYXMgeyBjb250cm9sUG9pbnRzOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH1bXTsgY2xvc2VkPzogYm9vbGVhbiB9O1xuICAgICAgY29uc3QgcHRzID0gKHYuY29udHJvbFBvaW50cyA/PyBbXSkubWFwKChwKSA9PiAoeyB4OiBwLnggKiBzY2FsZSwgeTogcC55ICogc2NhbGUgfSkpO1xuICAgICAgaWYgKHB0cy5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIGlmICh2LmNsb3NlZCAmJiBwdHMubGVuZ3RoID4gMikgcHRzLnB1c2gocHRzWzBdKTtcbiAgICAgIGxldCBwcmV2OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgICAgIGZvciAoY29uc3QgcHQgb2YgcHRzKSB7XG4gICAgICAgIHRyYWNrKHB0LngsIHB0LnkpO1xuICAgICAgICBpZiAocHJldikge1xuICAgICAgICAgIHNlZ3MucHVzaCh7IHgxOiBwcmV2LngsIHkxOiBwcmV2LnksIHgyOiBwdC54LCB5MjogcHQueSB9KTtcbiAgICAgICAgICBwcmV2aWV3U2Vncy5wdXNoKFtwcmV2LngsIHByZXYueSwgcHQueCwgcHQueV0pO1xuICAgICAgICAgIGN1dE0gKz0gTWF0aC5oeXBvdChwdC54IC0gcHJldi54LCBwdC55IC0gcHJldi55KSAvIDEwMDA7XG4gICAgICAgIH1cbiAgICAgICAgcHJldiA9IHB0O1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIFx1MDQxNFx1MDQ0M1x1MDQzM1x1MDQzOCwgXHUwNDMyIFx1MDQ0MVx1MDQ0M1x1MDQzQ1x1MDQzQ1x1MDQzNSBcdTA0NDFcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0MzJcdTA0M0JcdTA0NEZcdTA0NEVcdTA0NDlcdTA0MzhcdTA0MzUgXHUwNDNGXHUwNDNFXHUwNDNCXHUwNDNEXHUwNDQzXHUwNDRFIFx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQ0QyAoXHUwNDNFXHUwNDM0XHUwNDNEXHUwNDNFIFx1MDQzOCBcdTA0NDJcdTA0M0UgXHUwNDM2XHUwNDM1IFx1MDQzQ1x1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQzRSkgXHUyMDE0IFx1MDQ0RFx1MDQ0Mlx1MDQzRSBcdTA0M0VcdTA0NDJcdTA0MzJcdTA0MzVcdTA0NDBcdTA0NDFcdTA0NDJcdTA0MzhcdTA0MzUsXG4gIC8vIFx1MDQzRFx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0MVx1MDQzRVx1MDQzMlx1MDQzMFx1MDQzRFx1MDQzRFx1MDQzRVx1MDQzNSBcdTA0M0ZcdTA0M0VcdTA0M0JcdTA0NDNcdTA0M0VcdTA0M0FcdTA0NDBcdTA0NDNcdTA0MzZcdTA0M0RcdTA0M0VcdTA0NDFcdTA0NDJcdTA0NEZcdTA0M0NcdTA0Mzg6IFx1MDQ0M1x1MDQzMVx1MDQzOFx1MDQ0MFx1MDQzMFx1MDQzNVx1MDQzQyBcdTA0MzhcdTA0NDUgXHUwNDQ1XHUwNDNFXHUwNDQwXHUwNDM0XHUwNDRCIFx1MDQzOCBcdTA0NDBcdTA0MzVcdTA0MzNcdTA0MzhcdTA0NDFcdTA0NDJcdTA0NDBcdTA0MzhcdTA0NDBcdTA0NDNcdTA0MzVcdTA0M0MgXHUwNDNBXHUwNDMwXHUwNDNBIENJUkNMRVxuICBjb25zdCBncm91cHMgPSBuZXcgTWFwPHN0cmluZywgdHlwZW9mIGFyY1BpZWNlcz4oKTtcbiAgZm9yIChjb25zdCBhIG9mIGFyY1BpZWNlcykge1xuICAgIGNvbnN0IGtleSA9IGAke2EuY3gudG9GaXhlZCgxKX18JHthLmN5LnRvRml4ZWQoMSl9fCR7YS5yLnRvRml4ZWQoMSl9YDtcbiAgICBjb25zdCBhcnIgPSBncm91cHMuZ2V0KGtleSkgPz8gW107XG4gICAgYXJyLnB1c2goYSk7XG4gICAgZ3JvdXBzLnNldChrZXksIGFycik7XG4gIH1cbiAgY29uc3QgcmVtb3ZlSWR4ID0gbmV3IFNldDxudW1iZXI+KCk7XG4gIGNvbnN0IGRyb3BQcmV2aWV3ID0gbmV3IFNldDxudW1iZXI+KCk7XG4gIGZvciAoY29uc3QgWywgYXJyXSBvZiBncm91cHMpIHtcbiAgICBjb25zdCBzd2VlcCA9IGFyci5yZWR1Y2UoKHMsIGEpID0+IHMgKyBNYXRoLmFicyhhLnN3ZWVwKSwgMCk7XG4gICAgaWYgKHN3ZWVwID49IDIgKiBNYXRoLlBJIC0gMC4wNSkge1xuICAgICAgY29uc3QgeyBjeCwgY3ksIHIgfSA9IGFyclswXTtcbiAgICAgIGNpcmNsZXMucHVzaCh7IGN4LCBjeSwgciB9KTtcbiAgICAgIGZvciAoY29uc3QgYSBvZiBhcnIpIHtcbiAgICAgICAgZm9yIChsZXQgaSA9IGEuY2hvcmRTdGFydDsgaSA8IGEuY2hvcmRFbmQ7IGkrKykge1xuICAgICAgICAgIHJlbW92ZUlkeC5hZGQoaSk7XG4gICAgICAgICAgZHJvcFByZXZpZXcuYWRkKGkpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG4gIGlmIChyZW1vdmVJZHguc2l6ZSkge1xuICAgIGZvciAobGV0IGkgPSBzZWdzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBpZiAocmVtb3ZlSWR4LmhhcyhpKSkge1xuICAgICAgICBzZWdzLnNwbGljZShpLCAxKTtcbiAgICAgICAgcHJldmlld1NlZ3Muc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGxvb3BzID0gY2hhaW5Mb29wcyhzZWdzKTtcbiAgY29uc3QgdyA9IG1heFggPiBtaW5YID8gbWF4WCAtIG1pblggOiAwO1xuICBjb25zdCBoID0gbWF4WSA+IG1pblkgPyBtYXhZIC0gbWluWSA6IDA7XG5cbiAgLy8gXHUwNDEyXHUwNDNEXHUwNDM1XHUwNDQ4XHUwNDNEXHUwNDM4XHUwNDM5IFx1MDQzQVx1MDQzRVx1MDQzRFx1MDQ0Mlx1MDQ0M1x1MDQ0MCBcdTIwMTQgXHUwNDNGXHUwNDM1XHUwNDQyXHUwNDNCXHUwNDRGIFx1MDQ0MSBcdTA0M0RcdTA0MzBcdTA0MzhcdTA0MzFcdTA0M0VcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzVcdTA0MzkgXHUwNDNGXHUwNDNCXHUwNDNFXHUwNDQ5XHUwNDMwXHUwNDM0XHUwNDRDXHUwNDRFOyBcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0JcdTA0NENcdTA0M0RcdTA0NEJcdTA0MzUgXHUwNDNGXHUwNDM1XHUwNDQyXHUwNDNCXHUwNDM4IFx1MjAxNCBcdTA0MzJcdTA0NDBcdTA0MzVcdTA0MzdcdTA0M0FcdTA0MzgvXHUwNDNGXHUwNDMwXHUwNDM3XHUwNDRCXG4gIGxldCBvdXRlckFyZWEgPSAwO1xuICBsZXQgaG9sZXNBcmVhID0gMDtcbiAgY29uc3QgY3V0b3V0czogeyBhcmVhTTI6IG51bWJlcjsgd01tOiBudW1iZXI7IGhNbTogbnVtYmVyIH1bXSA9IFtdO1xuICBjb25zdCBvdXRlcklkeCA9IGxvb3BzLnJlZHVjZSgobWksIGwsIGkpID0+IChsLmFyZWEgPiBsb29wc1ttaV0uYXJlYSA/IGkgOiBtaSksIDApO1xuICBsb29wcy5mb3JFYWNoKChsLCBpKSA9PiB7XG4gICAgaWYgKGkgPT09IG91dGVySWR4KSB7XG4gICAgICBvdXRlckFyZWEgPSBsLmFyZWE7XG4gICAgfSBlbHNlIHtcbiAgICAgIGhvbGVzQXJlYSArPSBsLmFyZWE7XG4gICAgICBjdXRvdXRzLnB1c2goeyBhcmVhTTI6IHJvdW5kOShsLmFyZWEgLyAxZTYpLCB3TW06IHJvdW5kMShsLncpLCBoTW06IHJvdW5kMShsLmgpIH0pO1xuICAgIH1cbiAgfSk7XG4gIGNvbnN0IGhvbGVMaW1pdCA9IE1hdGgubWluKHcsIGgpIC8gMiB8fCBJbmZpbml0eTtcbiAgY29uc3QgaG9sZXNCeUQgPSBuZXcgTWFwPG51bWJlciwgbnVtYmVyPigpO1xuICBmb3IgKGNvbnN0IGMgb2YgY2lyY2xlcykge1xuICAgIGN1dE0gKz0gMDsgLy8gXHUwNDM0XHUwNDNCXHUwNDM4XHUwNDNEXHUwNDMwIFx1MDQzRVx1MDQzQVx1MDQ0MFx1MDQ0M1x1MDQzNlx1MDQzRFx1MDQzRVx1MDQ0MVx1MDQ0Mlx1MDQzOCBcdTA0NDNcdTA0MzZcdTA0MzUgXHUwNDQzXHUwNDQ3XHUwNDQyXHUwNDM1XHUwNDNEXHUwNDMwIFx1MDQzRlx1MDQ0MFx1MDQzOCBcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzFcdTA0M0VcdTA0NDBcdTA0MzUgXHUwNDQxXHUwNDQzXHUwNDQ5XHUwNDNEXHUwNDNFXHUwNDQxXHUwNDQyXHUwNDM1XHUwNDM5XG4gICAgaWYgKGMuciAqIDIgPCBob2xlTGltaXQpIHtcbiAgICAgIGhvbGVzQXJlYSArPSBNYXRoLlBJICogYy5yICoqIDI7XG4gICAgICBjb25zdCBkID0gcm91bmQxKGMuciAqIDIpO1xuICAgICAgaG9sZXNCeUQuc2V0KGQsIChob2xlc0J5RC5nZXQoZCkgPz8gMCkgKyAxKTtcbiAgICB9XG4gIH1cbiAgY29uc3QgaG9sZXMgPSBbLi4uaG9sZXNCeUQuZW50cmllcygpXS5tYXAoKFtkLCBuXSkgPT4gKHsgZCwgbiB9KSk7XG5cbiAgcmV0dXJuIHtcbiAgICBjdXRMZW5ndGhNOiByb3VuZDQoY3V0TSksXG4gICAgaG9sZXMsXG4gICAgYXJlYU0yOiByb3VuZDkob3V0ZXJBcmVhIC8gMWU2KSxcbiAgICBob2xlc0FyZWFNMjogcm91bmQ5KGhvbGVzQXJlYSAvIDFlNiksXG4gICAgYm91bmRzTW06IHsgdzogcm91bmQxKHcpLCBoOiByb3VuZDEoaCkgfSxcbiAgICBjb250b3VyczogbG9vcHMubGVuZ3RoICsgY2lyY2xlcy5sZW5ndGgsXG4gICAgcHJldmlldzoge1xuICAgICAgc2VnczogcHJldmlld1NlZ3MsXG4gICAgICBjaXJjbGVzOiBjaXJjbGVzLm1hcCgoYykgPT4gW2MuY3gsIGMuY3ksIGMucl0pLFxuICAgIH0sXG4gICAgY3V0b3V0cyxcbiAgfTtcbn1cblxuY29uc3Qgcm91bmQ0ID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMTAwMDApIC8gMTAwMDA7XG5jb25zdCByb3VuZDkgPSAoeDogbnVtYmVyKSA9PiBNYXRoLnJvdW5kKHggKiAxZTkpIC8gMWU5O1xuY29uc3Qgcm91bmQxID0gKHg6IG51bWJlcikgPT4gTWF0aC5yb3VuZCh4ICogMTApIC8gMTA7XG4iLCAiaW1wb3J0IGZzIGZyb20gXCJub2RlOmZzXCI7XG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCI7XG5pbXBvcnQgdHlwZSB7IE1hdGVyaWFsLCBUYXJpZmZzIH0gZnJvbSBcIi4vdHlwZXNcIjtcbmltcG9ydCB7IGRlZmF1bHRUYXJpZmZzLCBkZWZhdWx0TWF0ZXJpYWxzLCBkZWZhdWx0U2hlZXQgfSBmcm9tIFwiLi9kZWZhdWx0c1wiO1xuXG4vKiogXHUwNDI1XHUwNDQwXHUwNDMwXHUwNDNEXHUwNDM4XHUwNDNCXHUwNDM4XHUwNDQ5XHUwNDM1IFx1MjAxNCBKU09OLVx1MDQ0NFx1MDQzMFx1MDQzOVx1MDQzQiBcdTA0MzIgdXNlckRhdGEgKFx1MDQzMVx1MDQzNVx1MDQzNyBcdTA0M0RcdTA0MzBcdTA0NDJcdTA0MzhcdTA0MzJcdTA0M0RcdTA0NEJcdTA0NDUgXHUwNDNDXHUwNDNFXHUwNDM0XHUwNDQzXHUwNDNCXHUwNDM1XHUwNDM5LCBcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDlcdTA0MzUgXHUwNDQxXHUwNDMxXHUwNDNFXHUwNDQwXHUwNDNBXHUwNDMwIC5leGUpICovXG5leHBvcnQgdHlwZSBEYiA9IHN0cmluZztcblxuZXhwb3J0IGludGVyZmFjZSBTZXR0aW5ncyB7XG4gIGFwaUtleTogc3RyaW5nO1xuICBtb2RlbDogc3RyaW5nO1xuICB0YXJpZmZzOiBUYXJpZmZzO1xuICBtYXRlcmlhbHM6IE1hdGVyaWFsW107XG4gIC8qKiBcdTA0NDFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyIFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUgKi9cbiAgc2hlZXQ6IHsgdzogbnVtYmVyOyBoOiBudW1iZXI7IGtlcmY6IG51bWJlciB9O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIENhbGN1bGF0aW9uIHtcbiAgaWQ6IHN0cmluZztcbiAgdGl0bGU6IHN0cmluZztcbiAgc3RhdHVzOiBcImRyYWZ0XCIgfCBcInJlYWR5XCI7XG4gIGNyZWF0ZWRBdDogc3RyaW5nO1xuICB0b3RhbDogbnVtYmVyO1xuICBxdHk6IG51bWJlcjtcbiAgcGF5bG9hZDogc3RyaW5nO1xufVxuXG5pbnRlcmZhY2UgU3RvcmUge1xuICBzZXR0aW5ncz86IFNldHRpbmdzO1xuICBoaXN0b3J5OiBDYWxjdWxhdGlvbltdO1xufVxuXG5mdW5jdGlvbiBsb2FkKGZpbGU6IERiKTogU3RvcmUge1xuICB0cnkge1xuICAgIHJldHVybiB7IGhpc3Rvcnk6IFtdLCAuLi4oSlNPTi5wYXJzZShmcy5yZWFkRmlsZVN5bmMoZmlsZSwgXCJ1dGY4XCIpKSBhcyBPbWl0PFN0b3JlLCBcImhpc3RvcnlcIj4gJiBQYXJ0aWFsPFN0b3JlPikgfTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHsgaGlzdG9yeTogW10gfTtcbiAgfVxufVxuXG5mdW5jdGlvbiBwZXJzaXN0KGZpbGU6IERiLCBzdG9yZTogU3RvcmUpOiB2b2lkIHtcbiAgZnMubWtkaXJTeW5jKHBhdGguZGlybmFtZShmaWxlKSwgeyByZWN1cnNpdmU6IHRydWUgfSk7XG4gIGZzLndyaXRlRmlsZVN5bmMoZmlsZSwgSlNPTi5zdHJpbmdpZnkoc3RvcmUsIG51bGwsIDEpLCBcInV0ZjhcIik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVTY2hlbWEoZGI6IERiKTogdm9pZCB7XG4gIHBlcnNpc3QoZGIsIGxvYWQoZGIpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFNldHRpbmdzKGRiOiBEYik6IFNldHRpbmdzIHtcbiAgY29uc3QgcyA9XG4gICAgbG9hZChkYikuc2V0dGluZ3MgPz8ge1xuICAgICAgYXBpS2V5OiBcIlwiLFxuICAgICAgbW9kZWw6IFwic3VicS1zYXZhbnQtMS40LWZyZWVcIixcbiAgICAgIHRhcmlmZnM6IGRlZmF1bHRUYXJpZmZzKCksXG4gICAgICBtYXRlcmlhbHM6IGRlZmF1bHRNYXRlcmlhbHMoKSxcbiAgICAgIHNoZWV0OiBkZWZhdWx0U2hlZXQoKSxcbiAgICB9O1xuICByZXR1cm4geyAuLi5zLCBzaGVldDogcy5zaGVldCA/PyBkZWZhdWx0U2hlZXQoKSB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZVNldHRpbmdzKGRiOiBEYiwgczogU2V0dGluZ3MpOiB2b2lkIHtcbiAgY29uc3Qgc3RvcmUgPSBsb2FkKGRiKTtcbiAgc3RvcmUuc2V0dGluZ3MgPSBzO1xuICBwZXJzaXN0KGRiLCBzdG9yZSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBsaXN0SGlzdG9yeShkYjogRGIpOiBDYWxjdWxhdGlvbltdIHtcbiAgcmV0dXJuIGxvYWQoZGIpLmhpc3Rvcnk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYXZlQ2FsY3VsYXRpb24oZGI6IERiLCBjOiBDYWxjdWxhdGlvbik6IHZvaWQge1xuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xuICBzdG9yZS5oaXN0b3J5LnB1c2goYyk7XG4gIHBlcnNpc3QoZGIsIHN0b3JlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHVwZGF0ZUNhbGN1bGF0aW9uKGRiOiBEYiwgYzogQ2FsY3VsYXRpb24pOiB2b2lkIHtcbiAgY29uc3Qgc3RvcmUgPSBsb2FkKGRiKTtcbiAgc3RvcmUuaGlzdG9yeSA9IHN0b3JlLmhpc3RvcnkubWFwKCh4KSA9PiAoeC5pZCA9PT0gYy5pZCA/IGMgOiB4KSk7XG4gIHBlcnNpc3QoZGIsIHN0b3JlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRlbGV0ZUNhbGN1bGF0aW9uKGRiOiBEYiwgaWQ6IHN0cmluZyk6IHZvaWQge1xuICBjb25zdCBzdG9yZSA9IGxvYWQoZGIpO1xuICBzdG9yZS5oaXN0b3J5ID0gc3RvcmUuaGlzdG9yeS5maWx0ZXIoKHgpID0+IHguaWQgIT09IGlkKTtcbiAgcGVyc2lzdChkYiwgc3RvcmUpO1xufVxuIiwgImltcG9ydCB0eXBlIHsgTWF0ZXJpYWwsIFRhcmlmZnMgfSBmcm9tIFwiLi90eXBlc1wiO1xuXG4vKiogXHUwNDE0XHUwNDM1XHUwNDQ0XHUwNDNFXHUwNDNCXHUwNDQyXHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQ0Mlx1MDQzMFx1MDQ0MFx1MDQzOFx1MDQ0NFx1MDQ0QiBcdTIwMTQgXHUwNDQwXHUwNDRCXHUwNDNEXHUwNDNFXHUwNDQ3XHUwNDNEXHUwNDRCXHUwNDM1IFx1MDQzRVx1MDQ0MFx1MDQzOFx1MDQzNVx1MDQzRFx1MDQ0Mlx1MDQzOFx1MDQ0MFx1MDQ0QiAoXHUwNDM0XHUwNDM1XHUwNDNBXHUwNDMwXHUwNDMxXHUwNDQwXHUwNDRDIDIwMjYpLCBcdTA0NDBcdTA0MzVcdTA0MzRcdTA0MzBcdTA0M0FcdTA0NDJcdTA0MzhcdTA0NDBcdTA0NDNcdTA0NEVcdTA0NDJcdTA0NDFcdTA0NEYgXHUwNDMyIFx1MDQzRFx1MDQzMFx1MDQ0MVx1MDQ0Mlx1MDQ0MFx1MDQzRVx1MDQzOVx1MDQzQVx1MDQzMFx1MDQ0NSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlZmF1bHRUYXJpZmZzKCk6IFRhcmlmZnMge1xuICByZXR1cm4ge1xuICAgIHdhc3RlUmF0ZTogMC4xNSxcbiAgICBjdXRQZXJNZXRlcjogMzUsXG4gICAgYmVuZEVhY2g6IDQwLFxuICAgIHdlbGRQZXJNZXRlcjogODAwLFxuICAgIHppbmNQZXJUb246IDM2MDAwLFxuICAgIG1hcmt1cFBjdDogMCxcbiAgICBwaWVyY2VFYWNoOiAxMCxcbiAgICBjdXRUaGlja25lc3NLOiBbXG4gICAgICB7IG1heE1tOiAyLCBrOiAwLjggfSxcbiAgICAgIHsgbWF4TW06IDYsIGs6IDEuMCB9LFxuICAgICAgeyBtYXhNbTogMTIsIGs6IDEuNCB9LFxuICAgICAgeyBtYXhNbTogSW5maW5pdHksIGs6IDIuMCB9LFxuICAgIF0sXG4gICAgd2VsZExlZ0s6IFtcbiAgICAgIHsgbGVnTW06IDMsIGs6IDAuOCB9LFxuICAgICAgeyBsZWdNbTogNCwgazogMS4wIH0sXG4gICAgICB7IGxlZ01tOiA1LCBrOiAxLjMgfSxcbiAgICAgIHsgbGVnTW06IEluZmluaXR5LCBrOiAxLjcgfSxcbiAgICBdLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGVmYXVsdE1hdGVyaWFscygpOiBNYXRlcmlhbFtdIHtcbiAgcmV0dXJuIFtcbiAgICB7XG4gICAgICBpZDogXCJzdDNcIixcbiAgICAgIG5hbWU6IFwiXHUwNDIxXHUwNDQyMyAoXHUwNDQ3XHUwNDUxXHUwNDQwXHUwNDNEXHUwNDMwXHUwNDRGKVwiLFxuICAgICAgZGVuc2l0eTogNzg1MCxcbiAgICAgIHByaWNlUGVyVG9uOiA3NTAwMCxcbiAgICAgIHByaWNlVGllcnM6IFtcbiAgICAgICAgeyBtYXhNbTogMiwgcHJpY2VQZXJUb246IDgwMDAwIH0sXG4gICAgICAgIHsgbWF4TW06IDQsIHByaWNlUGVyVG9uOiA3NTAwMCB9LFxuICAgICAgICB7IG1heE1tOiA4LCBwcmljZVBlclRvbjogNzIwMDAgfSxcbiAgICAgICAgeyBtYXhNbTogSW5maW5pdHksIHByaWNlUGVyVG9uOiA3MDAwMCB9LFxuICAgICAgXSxcbiAgICAgIG5vWmluYzogZmFsc2UsXG4gICAgfSxcbiAgICB7IGlkOiBcIjA5ZzJzXCIsIG5hbWU6IFwiMDlcdTA0MTMyXHUwNDIxIChcdTA0M0RcdTA0MzhcdTA0MzdcdTA0M0FcdTA0M0VcdTA0M0JcdTA0MzVcdTA0MzNcdTA0MzhcdTA0NDBcdTA0M0VcdTA0MzJcdTA0MzBcdTA0M0RcdTA0M0RcdTA0MzBcdTA0NEYpXCIsIGRlbnNpdHk6IDc4NTAsIHByaWNlUGVyVG9uOiA4MjAwMCwgbm9aaW5jOiBmYWxzZSB9LFxuICAgIHsgaWQ6IFwiaW5veFwiLCBuYW1lOiBcIlx1MDQxRFx1MDQzNVx1MDQ0MFx1MDQzNlx1MDQzMFx1MDQzMlx1MDQzNVx1MDQzOVx1MDQzQVx1MDQzMCBBSVNJIDMwNFwiLCBkZW5zaXR5OiA3OTAwLCBwcmljZVBlclRvbjogMjYwMDAwLCBub1ppbmM6IHRydWUgfSxcbiAgICB7IGlkOiBcImFsdVwiLCBuYW1lOiBcIlx1MDQxMFx1MDQzQlx1MDQ0RVx1MDQzQ1x1MDQzOFx1MDQzRFx1MDQzOFx1MDQzOSBcdTA0MTBcdTA0MUNcdTA0MzNcIiwgZGVuc2l0eTogMjcwMCwgcHJpY2VQZXJUb246IDMyMDAwMCwgbm9aaW5jOiB0cnVlIH0sXG4gIF07XG59XG5cbi8qKiBcdTA0MjFcdTA0NDJcdTA0MzBcdTA0M0RcdTA0MzRcdTA0MzBcdTA0NDBcdTA0NDJcdTA0M0RcdTA0NEJcdTA0MzkgXHUwNDNCXHUwNDM4XHUwNDQxXHUwNDQyIFx1MDQzRlx1MDQzRSBcdTA0NDNcdTA0M0NcdTA0M0VcdTA0M0JcdTA0NDdcdTA0MzBcdTA0M0RcdTA0MzhcdTA0NEUsIFx1MDQzQ1x1MDQzQyAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlZmF1bHRTaGVldCgpIHtcbiAgcmV0dXJuIHsgdzogMTI1MCwgaDogMjUwMCwga2VyZjogMyB9O1xufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUEsK0NBQUFBLFVBQUFDLFNBQUE7QUFBQSxNQUFDLFNBQVMsR0FBRSxHQUFFO0FBQUMsa0JBQVUsT0FBT0QsWUFBUyxZQUFVLE9BQU9DLFVBQU9BLFFBQU8sVUFBUSxFQUFFLElBQUUsY0FBWSxPQUFPLFVBQVEsT0FBTyxNQUFJLE9BQU8sQ0FBQyxHQUFFLENBQUMsSUFBRSxZQUFVLE9BQU9ELFdBQVFBLFNBQVEsWUFBVSxFQUFFLElBQUUsRUFBRSxZQUFVLEVBQUU7QUFBQSxJQUFDLEdBQUUsZUFBYSxPQUFPLE9BQUssT0FBS0EsV0FBTSxXQUFVO0FBQUMsY0FBTyxNQUFJO0FBQUMsWUFBSSxJQUFFLEVBQUMsSUFBRyxTQUFTRSxJQUFFQyxJQUFFQyxJQUFFO0FBQUMsY0FBSUMsSUFBRTtBQUFFLFlBQUMsU0FBUyxHQUFFLEdBQUU7QUFBQztBQUFhLHdCQUFVLElBQUUsY0FBWSxRQUFPQSxLQUFFLFdBQVU7QUFBQyxrQkFBSUgsS0FBRSxXQUFVO0FBQUEsY0FBQyxHQUFFQyxLQUFFLGFBQVlDLEtBQUUsT0FBTyxXQUFTRCxNQUFHLE9BQU8sT0FBTyxjQUFZQSxNQUFHLGtCQUFrQixLQUFLLE9BQU8sVUFBVSxTQUFTLEdBQUVFLEtBQUUsQ0FBQyxTQUFRLFNBQVEsUUFBTyxRQUFPLE9BQU87QUFBRSx1QkFBU0MsR0FBRUosSUFBRUMsSUFBRTtBQUFDLG9CQUFJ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QyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJQyxLQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSSxTQUFTQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJQyxLQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSSxTQUFTQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJQyxLQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSSxTQUFTQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJQyxLQUFFRCxNQUFHLE9BQUtBLE1BQUcsTUFBSSxTQUFTQyxFQUFDLElBQUVELE1BQUcsT0FBS0EsTUFBRyxNQUFJLFdBQVdDLEVBQUMsSUFBRUQsTUFBRyxPQUFLQSxNQUFHLE9BQUssUUFBTUEsTUFBR0EsTUFBRyxPQUFLQSxNQUFHLE9BQUtDLEtBQUVELE1BQUcsUUFBTUEsTUFBRyxPQUFLLFdBQVdDLEVBQUMsSUFBRUQsTUFBRyxRQUFNQSxNQUFHLE9BQUssU0FBU0MsRUFBQyxLQUFHLFFBQVEsSUFBSSx3REFBdUQsRUFBQyxNQUFLRCxJQUFFLE9BQU1DLEdBQUMsQ0FBQyxHQUFFQTtBQUFBLFVBQUU7QUFBQyxnQkFBTSxJQUFFLENBQUMsR0FBRSxVQUFTLFVBQVMsT0FBTSxPQUFNLEtBQUksVUFBUyxVQUFTLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsU0FBUSxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE9BQU0sU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE1BQUssU0FBUSxPQUFNLFNBQVEsT0FBTSxTQUFRLE1BQUssU0FBUSxNQUFLLFNBQVEsTUFBSyxTQUFRLEtBQUksU0FBUSxLQUFJLFNBQVEsS0FBSSxTQUFRLEtBQUksU0FBUSxJQUFHLFNBQVEsU0FBUSxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsU0FBUSxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxVQUFTLFVBQVMsVUFBUyxVQUFTLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFVBQVMsVUFBUyxVQUFTLFVBQVMsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsVUFBUyxVQUFTLFVBQVMsVUFBUyxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FBUSxTQUFRLFNBQVEsU0FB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UUFDWCxnQ0FBZ0MsbUJBQW1CLFFBQVEsSUFBSSxDQUFDO0FBQUEsTUFDbEU7QUFDQSxZQUFNLE1BQU0sTUFBTSxPQUFPLFlBQVksV0FBVyxFQUFFLGlCQUFpQixNQUFNLFVBQVUsS0FBSyxDQUFDO0FBQ3pGLHNCQUFBQyxRQUFHLGNBQWMsVUFBVSxPQUFPLEtBQUssR0FBRyxDQUFDO0FBQzNDLGFBQU8sRUFBRSxNQUFNLFNBQVM7QUFBQSxJQUMxQixVQUFFO0FBQ0EsYUFBTyxRQUFRO0FBQUEsSUFDakI7QUFBQSxFQUNGLENBQUM7QUFDSDtBQUVBLFNBQVMsZUFBZTtBQUN0QixRQUFNLElBQUksOEJBQWM7QUFBQSxJQUN0QixPQUFPO0FBQUEsSUFDUCxRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixXQUFXO0FBQUEsSUFDWCxpQkFBaUI7QUFBQSxJQUNqQixpQkFBaUI7QUFBQSxJQUNqQixnQkFBZ0I7QUFBQSxNQUNkLFNBQVMsa0JBQUFELFFBQUssS0FBSyxXQUFXLGFBQWE7QUFBQSxNQUMzQyxrQkFBa0I7QUFBQSxNQUNsQixpQkFBaUI7QUFBQSxJQUNuQjtBQUFBLEVBQ0YsQ0FBQztBQUVELE1BQUksT0FBTztBQUNULFFBQUksUUFBUSx1QkFBdUI7QUFDbkMsUUFBSSxZQUFZLGFBQWEsRUFBRSxNQUFNLFNBQVMsQ0FBQztBQUFBLEVBQ2pELE9BQU87QUFDTCxRQUFJLFNBQVMsa0JBQUFBLFFBQUssS0FBSyxXQUFXLE1BQU0sUUFBUSxZQUFZLENBQUM7QUFBQSxFQUMvRDtBQUNGO0FBRUEsb0JBQUksVUFBVSxFQUFFLEtBQUssTUFBTTtBQUN6QixjQUFZO0FBQ1osZUFBYTtBQUNiLHNCQUFJLEdBQUcsWUFBWSxNQUFNO0FBQ3ZCLFFBQUksOEJBQWMsY0FBYyxFQUFFLFdBQVcsRUFBRyxjQUFhO0FBQUEsRUFDL0QsQ0FBQztBQUNILENBQUM7QUFFRCxvQkFBSSxHQUFHLHFCQUFxQixNQUFNO0FBQ2hDLE1BQUksUUFBUSxhQUFhLFNBQVUscUJBQUksS0FBSztBQUM5QyxDQUFDOyIsCiAgIm5hbWVzIjogWyJleHBvcnRzIiwgIm1vZHVsZSIsICJlIiwgImEiLCAidCIsICJyIiwgIm4iLCAicyIsICJvIiwgImwiLCAidSIsICJkIiwgImMiLCAiaSIsICJoIiwgIngiLCAiayIsICJ2IiwgImYiLCAicCIsICJiIiwgImltcG9ydF9ub2RlX3BhdGgiLCAiaW1wb3J0X25vZGVfZnMiLCAiRHhmUGFyc2VyIiwgImZzIiwgInBhdGgiLCAiZGIiLCAicGF0aCIsICJmcyJdCn0K
