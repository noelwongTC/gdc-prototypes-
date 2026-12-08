(() => {
  var bu = Object.create;
  var W1 = Object.defineProperty;
  var wu = Object.getOwnPropertyDescriptor;
  var xu = Object.getOwnPropertyNames;
  var Fu = Object.getPrototypeOf,
    Su = Object.prototype.hasOwnProperty;
  var ta = (e, t) => () => (
    t || e((t = { exports: {} }).exports, t),
    t.exports
  );
  var Du = (e, t, a, r) => {
    if ((t && typeof t == "object") || typeof t == "function")
      for (let i of xu(t))
        !Su.call(e, i) &&
          i !== a &&
          W1(e, i, {
            get: () => t[i],
            enumerable: !(r = wu(t, i)) || r.enumerable,
          });
    return e;
  };
  var oi = (e, t, a) => (
    (a = e != null ? bu(Fu(e)) : {}),
    Du(
      t || !e || !e.__esModule
        ? W1(a, "default", { value: e, enumerable: !0 })
        : a,
      e,
    )
  );
  var eo = ta((_) => {
    "use strict";
    var pr = Symbol.for("react.element"),
      Tu = Symbol.for("react.portal"),
      Lu = Symbol.for("react.fragment"),
      Pu = Symbol.for("react.strict_mode"),
      Nu = Symbol.for("react.profiler"),
      Au = Symbol.for("react.provider"),
      Bu = Symbol.for("react.context"),
      Mu = Symbol.for("react.forward_ref"),
      Ou = Symbol.for("react.suspense"),
      Eu = Symbol.for("react.memo"),
      Iu = Symbol.for("react.lazy"),
      V1 = Symbol.iterator;
    function _u(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (V1 && e[V1]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var j1 = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      Z1 = Object.assign,
      $1 = {};
    function Fa(e, t, a) {
      ((this.props = e),
        (this.context = t),
        (this.refs = $1),
        (this.updater = a || j1));
    }
    Fa.prototype.isReactComponent = {};
    Fa.prototype.setState = function (e, t) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, e, t, "setState");
    };
    Fa.prototype.forceUpdate = function (e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function Y1() {}
    Y1.prototype = Fa.prototype;
    function qs(e, t, a) {
      ((this.props = e),
        (this.context = t),
        (this.refs = $1),
        (this.updater = a || j1));
    }
    var Js = (qs.prototype = new Y1());
    Js.constructor = qs;
    Z1(Js, Fa.prototype);
    Js.isPureReactComponent = !0;
    var K1 = Array.isArray,
      q1 = Object.prototype.hasOwnProperty,
      Qs = { current: null },
      J1 = { key: !0, ref: !0, __self: !0, __source: !0 };
    function Q1(e, t, a) {
      var r,
        i = {},
        s = null,
        n = null;
      if (t != null)
        for (r in (t.ref !== void 0 && (n = t.ref),
        t.key !== void 0 && (s = "" + t.key),
        t))
          q1.call(t, r) && !J1.hasOwnProperty(r) && (i[r] = t[r]);
      var o = arguments.length - 2;
      if (o === 1) i.children = a;
      else if (1 < o) {
        for (var p = Array(o), u = 0; u < o; u++) p[u] = arguments[u + 2];
        i.children = p;
      }
      if (e && e.defaultProps)
        for (r in ((o = e.defaultProps), o)) i[r] === void 0 && (i[r] = o[r]);
      return {
        $$typeof: pr,
        type: e,
        key: s,
        ref: n,
        props: i,
        _owner: Qs.current,
      };
    }
    function Gu(e, t) {
      return {
        $$typeof: pr,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner,
      };
    }
    function Xs(e) {
      return typeof e == "object" && e !== null && e.$$typeof === pr;
    }
    function Hu(e) {
      var t = { "=": "=0", ":": "=2" };
      return (
        "$" +
        e.replace(/[=:]/g, function (a) {
          return t[a];
        })
      );
    }
    var U1 = /\/+/g;
    function Ys(e, t) {
      return typeof e == "object" && e !== null && e.key != null
        ? Hu("" + e.key)
        : t.toString(36);
    }
    function ci(e, t, a, r, i) {
      var s = typeof e;
      (s === "undefined" || s === "boolean") && (e = null);
      var n = !1;
      if (e === null) n = !0;
      else
        switch (s) {
          case "string":
          case "number":
            n = !0;
            break;
          case "object":
            switch (e.$$typeof) {
              case pr:
              case Tu:
                n = !0;
            }
        }
      if (n)
        return (
          (n = e),
          (i = i(n)),
          (e = r === "" ? "." + Ys(n, 0) : r),
          K1(i)
            ? ((a = ""),
              e != null && (a = e.replace(U1, "$&/") + "/"),
              ci(i, t, a, "", function (u) {
                return u;
              }))
            : i != null &&
              (Xs(i) &&
                (i = Gu(
                  i,
                  a +
                    (!i.key || (n && n.key === i.key)
                      ? ""
                      : ("" + i.key).replace(U1, "$&/") + "/") +
                    e,
                )),
              t.push(i)),
          1
        );
      if (((n = 0), (r = r === "" ? "." : r + ":"), K1(e)))
        for (var o = 0; o < e.length; o++) {
          s = e[o];
          var p = r + Ys(s, o);
          n += ci(s, t, a, p, i);
        }
      else if (((p = _u(e)), typeof p == "function"))
        for (e = p.call(e), o = 0; !(s = e.next()).done; )
          ((s = s.value), (p = r + Ys(s, o++)), (n += ci(s, t, a, p, i)));
      else if (s === "object")
        throw (
          (t = String(e)),
          Error(
            "Objects are not valid as a React child (found: " +
              (t === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : t) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      return n;
    }
    function pi(e, t, a) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        ci(e, r, "", "", function (s) {
          return t.call(a, s, i++);
        }),
        r
      );
    }
    function zu(e) {
      if (e._status === -1) {
        var t = e._result;
        ((t = t()),
          t.then(
            function (a) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 1), (e._result = a));
            },
            function (a) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 2), (e._result = a));
            },
          ),
          e._status === -1 && ((e._status = 0), (e._result = t)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var Se = { current: null },
      ui = { transition: null },
      Wu = {
        ReactCurrentDispatcher: Se,
        ReactCurrentBatchConfig: ui,
        ReactCurrentOwner: Qs,
      };
    function X1() {
      throw Error("act(...) is not supported in production builds of React.");
    }
    _.Children = {
      map: pi,
      forEach: function (e, t, a) {
        pi(
          e,
          function () {
            t.apply(this, arguments);
          },
          a,
        );
      },
      count: function (e) {
        var t = 0;
        return (
          pi(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          pi(e, function (t) {
            return t;
          }) || []
        );
      },
      only: function (e) {
        if (!Xs(e))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return e;
      },
    };
    _.Component = Fa;
    _.Fragment = Lu;
    _.Profiler = Nu;
    _.PureComponent = qs;
    _.StrictMode = Pu;
    _.Suspense = Ou;
    _.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Wu;
    _.act = X1;
    _.cloneElement = function (e, t, a) {
      if (e == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            e +
            ".",
        );
      var r = Z1({}, e.props),
        i = e.key,
        s = e.ref,
        n = e._owner;
      if (t != null) {
        if (
          (t.ref !== void 0 && ((s = t.ref), (n = Qs.current)),
          t.key !== void 0 && (i = "" + t.key),
          e.type && e.type.defaultProps)
        )
          var o = e.type.defaultProps;
        for (p in t)
          q1.call(t, p) &&
            !J1.hasOwnProperty(p) &&
            (r[p] = t[p] === void 0 && o !== void 0 ? o[p] : t[p]);
      }
      var p = arguments.length - 2;
      if (p === 1) r.children = a;
      else if (1 < p) {
        o = Array(p);
        for (var u = 0; u < p; u++) o[u] = arguments[u + 2];
        r.children = o;
      }
      return {
        $$typeof: pr,
        type: e.type,
        key: i,
        ref: s,
        props: r,
        _owner: n,
      };
    };
    _.createContext = function (e) {
      return (
        (e = {
          $$typeof: Bu,
          _currentValue: e,
          _currentValue2: e,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (e.Provider = { $$typeof: Au, _context: e }),
        (e.Consumer = e)
      );
    };
    _.createElement = Q1;
    _.createFactory = function (e) {
      var t = Q1.bind(null, e);
      return ((t.type = e), t);
    };
    _.createRef = function () {
      return { current: null };
    };
    _.forwardRef = function (e) {
      return { $$typeof: Mu, render: e };
    };
    _.isValidElement = Xs;
    _.lazy = function (e) {
      return { $$typeof: Iu, _payload: { _status: -1, _result: e }, _init: zu };
    };
    _.memo = function (e, t) {
      return { $$typeof: Eu, type: e, compare: t === void 0 ? null : t };
    };
    _.startTransition = function (e) {
      var t = ui.transition;
      ui.transition = {};
      try {
        e();
      } finally {
        ui.transition = t;
      }
    };
    _.unstable_act = X1;
    _.useCallback = function (e, t) {
      return Se.current.useCallback(e, t);
    };
    _.useContext = function (e) {
      return Se.current.useContext(e);
    };
    _.useDebugValue = function () {};
    _.useDeferredValue = function (e) {
      return Se.current.useDeferredValue(e);
    };
    _.useEffect = function (e, t) {
      return Se.current.useEffect(e, t);
    };
    _.useId = function () {
      return Se.current.useId();
    };
    _.useImperativeHandle = function (e, t, a) {
      return Se.current.useImperativeHandle(e, t, a);
    };
    _.useInsertionEffect = function (e, t) {
      return Se.current.useInsertionEffect(e, t);
    };
    _.useLayoutEffect = function (e, t) {
      return Se.current.useLayoutEffect(e, t);
    };
    _.useMemo = function (e, t) {
      return Se.current.useMemo(e, t);
    };
    _.useReducer = function (e, t, a) {
      return Se.current.useReducer(e, t, a);
    };
    _.useRef = function (e) {
      return Se.current.useRef(e);
    };
    _.useState = function (e) {
      return Se.current.useState(e);
    };
    _.useSyncExternalStore = function (e, t, a) {
      return Se.current.useSyncExternalStore(e, t, a);
    };
    _.useTransition = function () {
      return Se.current.useTransition();
    };
    _.version = "18.3.1";
  });
  var cr = ta((N3, to) => {
    "use strict";
    to.exports = eo();
  });
  var uo = ta((Z) => {
    "use strict";
    function rn(e, t) {
      var a = e.length;
      e.push(t);
      e: for (; 0 < a; ) {
        var r = (a - 1) >>> 1,
          i = e[r];
        if (0 < di(i, t)) ((e[r] = t), (e[a] = i), (a = r));
        else break e;
      }
    }
    function tt(e) {
      return e.length === 0 ? null : e[0];
    }
    function mi(e) {
      if (e.length === 0) return null;
      var t = e[0],
        a = e.pop();
      if (a !== t) {
        e[0] = a;
        e: for (var r = 0, i = e.length, s = i >>> 1; r < s; ) {
          var n = 2 * (r + 1) - 1,
            o = e[n],
            p = n + 1,
            u = e[p];
          if (0 > di(o, a))
            p < i && 0 > di(u, o)
              ? ((e[r] = u), (e[p] = a), (r = p))
              : ((e[r] = o), (e[n] = a), (r = n));
          else if (p < i && 0 > di(u, a)) ((e[r] = u), (e[p] = a), (r = p));
          else break e;
        }
      }
      return t;
    }
    function di(e, t) {
      var a = e.sortIndex - t.sortIndex;
      return a !== 0 ? a : e.id - t.id;
    }
    typeof performance == "object" && typeof performance.now == "function"
      ? ((ao = performance),
        (Z.unstable_now = function () {
          return ao.now();
        }))
      : ((en = Date),
        (ro = en.now()),
        (Z.unstable_now = function () {
          return en.now() - ro;
        }));
    var ao,
      en,
      ro,
      ct = [],
      At = [],
      Vu = 1,
      Ue = null,
      Re = 3,
      hi = !1,
      aa = !1,
      dr = !1,
      no = typeof setTimeout == "function" ? setTimeout : null,
      lo = typeof clearTimeout == "function" ? clearTimeout : null,
      io = typeof setImmediate != "undefined" ? setImmediate : null;
    typeof navigator != "undefined" &&
      navigator.scheduling !== void 0 &&
      navigator.scheduling.isInputPending !== void 0 &&
      navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function sn(e) {
      for (var t = tt(At); t !== null; ) {
        if (t.callback === null) mi(At);
        else if (t.startTime <= e)
          (mi(At), (t.sortIndex = t.expirationTime), rn(ct, t));
        else break;
        t = tt(At);
      }
    }
    function nn(e) {
      if (((dr = !1), sn(e), !aa))
        if (tt(ct) !== null) ((aa = !0), on(ln));
        else {
          var t = tt(At);
          t !== null && pn(nn, t.startTime - e);
        }
    }
    function ln(e, t) {
      ((aa = !1), dr && ((dr = !1), lo(fr), (fr = -1)), (hi = !0));
      var a = Re;
      try {
        for (
          sn(t), Ue = tt(ct);
          Ue !== null && (!(Ue.expirationTime > t) || (e && !co()));
        ) {
          var r = Ue.callback;
          if (typeof r == "function") {
            ((Ue.callback = null), (Re = Ue.priorityLevel));
            var i = r(Ue.expirationTime <= t);
            ((t = Z.unstable_now()),
              typeof i == "function"
                ? (Ue.callback = i)
                : Ue === tt(ct) && mi(ct),
              sn(t));
          } else mi(ct);
          Ue = tt(ct);
        }
        if (Ue !== null) var s = !0;
        else {
          var n = tt(At);
          (n !== null && pn(nn, n.startTime - t), (s = !1));
        }
        return s;
      } finally {
        ((Ue = null), (Re = a), (hi = !1));
      }
    }
    var yi = !1,
      fi = null,
      fr = -1,
      oo = 5,
      po = -1;
    function co() {
      return !(Z.unstable_now() - po < oo);
    }
    function tn() {
      if (fi !== null) {
        var e = Z.unstable_now();
        po = e;
        var t = !0;
        try {
          t = fi(!0, e);
        } finally {
          t ? ur() : ((yi = !1), (fi = null));
        }
      } else yi = !1;
    }
    var ur;
    typeof io == "function"
      ? (ur = function () {
          io(tn);
        })
      : typeof MessageChannel != "undefined"
        ? ((an = new MessageChannel()),
          (so = an.port2),
          (an.port1.onmessage = tn),
          (ur = function () {
            so.postMessage(null);
          }))
        : (ur = function () {
            no(tn, 0);
          });
    var an, so;
    function on(e) {
      ((fi = e), yi || ((yi = !0), ur()));
    }
    function pn(e, t) {
      fr = no(function () {
        e(Z.unstable_now());
      }, t);
    }
    Z.unstable_IdlePriority = 5;
    Z.unstable_ImmediatePriority = 1;
    Z.unstable_LowPriority = 4;
    Z.unstable_NormalPriority = 3;
    Z.unstable_Profiling = null;
    Z.unstable_UserBlockingPriority = 2;
    Z.unstable_cancelCallback = function (e) {
      e.callback = null;
    };
    Z.unstable_continueExecution = function () {
      aa || hi || ((aa = !0), on(ln));
    };
    Z.unstable_forceFrameRate = function (e) {
      0 > e || 125 < e
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (oo = 0 < e ? Math.floor(1e3 / e) : 5);
    };
    Z.unstable_getCurrentPriorityLevel = function () {
      return Re;
    };
    Z.unstable_getFirstCallbackNode = function () {
      return tt(ct);
    };
    Z.unstable_next = function (e) {
      switch (Re) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = Re;
      }
      var a = Re;
      Re = t;
      try {
        return e();
      } finally {
        Re = a;
      }
    };
    Z.unstable_pauseExecution = function () {};
    Z.unstable_requestPaint = function () {};
    Z.unstable_runWithPriority = function (e, t) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3;
      }
      var a = Re;
      Re = e;
      try {
        return t();
      } finally {
        Re = a;
      }
    };
    Z.unstable_scheduleCallback = function (e, t, a) {
      var r = Z.unstable_now();
      switch (
        (typeof a == "object" && a !== null
          ? ((a = a.delay), (a = typeof a == "number" && 0 < a ? r + a : r))
          : (a = r),
        e)
      ) {
        case 1:
          var i = -1;
          break;
        case 2:
          i = 250;
          break;
        case 5:
          i = 1073741823;
          break;
        case 4:
          i = 1e4;
          break;
        default:
          i = 5e3;
      }
      return (
        (i = a + i),
        (e = {
          id: Vu++,
          callback: t,
          priorityLevel: e,
          startTime: a,
          expirationTime: i,
          sortIndex: -1,
        }),
        a > r
          ? ((e.sortIndex = a),
            rn(At, e),
            tt(ct) === null &&
              e === tt(At) &&
              (dr ? (lo(fr), (fr = -1)) : (dr = !0), pn(nn, a - r)))
          : ((e.sortIndex = i), rn(ct, e), aa || hi || ((aa = !0), on(ln))),
        e
      );
    };
    Z.unstable_shouldYield = co;
    Z.unstable_wrapCallback = function (e) {
      var t = Re;
      return function () {
        var a = Re;
        Re = t;
        try {
          return e.apply(this, arguments);
        } finally {
          Re = a;
        }
      };
    };
  });
  var mo = ta((B3, fo) => {
    "use strict";
    fo.exports = uo();
  });
  var Cc = ta((Ve) => {
    "use strict";
    var Ku = cr(),
      ze = mo();
    function D(e) {
      for (
        var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
          a = 1;
        a < arguments.length;
        a++
      )
        t += "&args[]=" + encodeURIComponent(arguments[a]);
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    var k0 = new Set(),
      Or = {};
    function ha(e, t) {
      (ja(e, t), ja(e + "Capture", t));
    }
    function ja(e, t) {
      for (Or[e] = t, e = 0; e < t.length; e++) k0.add(t[e]);
    }
    var St = !(
        typeof window == "undefined" ||
        typeof window.document == "undefined" ||
        typeof window.document.createElement == "undefined"
      ),
      An = Object.prototype.hasOwnProperty,
      Uu =
        /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
      ho = {},
      yo = {};
    function ju(e) {
      return An.call(yo, e)
        ? !0
        : An.call(ho, e)
          ? !1
          : Uu.test(e)
            ? (yo[e] = !0)
            : ((ho[e] = !0), !1);
    }
    function Zu(e, t, a, r) {
      if (a !== null && a.type === 0) return !1;
      switch (typeof t) {
        case "function":
        case "symbol":
          return !0;
        case "boolean":
          return r
            ? !1
            : a !== null
              ? !a.acceptsBooleans
              : ((e = e.toLowerCase().slice(0, 5)),
                e !== "data-" && e !== "aria-");
        default:
          return !1;
      }
    }
    function $u(e, t, a, r) {
      if (t === null || typeof t == "undefined" || Zu(e, t, a, r)) return !0;
      if (r) return !1;
      if (a !== null)
        switch (a.type) {
          case 3:
            return !t;
          case 4:
            return t === !1;
          case 5:
            return isNaN(t);
          case 6:
            return isNaN(t) || 1 > t;
        }
      return !1;
    }
    function Le(e, t, a, r, i, s, n) {
      ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
        (this.attributeName = r),
        (this.attributeNamespace = i),
        (this.mustUseProperty = a),
        (this.propertyName = e),
        (this.type = t),
        (this.sanitizeURL = s),
        (this.removeEmptyString = n));
    }
    var ye = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
      .split(" ")
      .forEach(function (e) {
        ye[e] = new Le(e, 0, !1, e, null, !1, !1);
      });
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      ye[t] = new Le(t, 1, !1, e[1], null, !1, !1);
    });
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        ye[e] = new Le(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    );
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      ye[e] = new Le(e, 2, !1, e, null, !1, !1);
    });
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        ye[e] = new Le(e, 3, !1, e.toLowerCase(), null, !1, !1);
      });
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      ye[e] = new Le(e, 3, !0, e, null, !1, !1);
    });
    ["capture", "download"].forEach(function (e) {
      ye[e] = new Le(e, 4, !1, e, null, !1, !1);
    });
    ["cols", "rows", "size", "span"].forEach(function (e) {
      ye[e] = new Le(e, 6, !1, e, null, !1, !1);
    });
    ["rowSpan", "start"].forEach(function (e) {
      ye[e] = new Le(e, 5, !1, e.toLowerCase(), null, !1, !1);
    });
    var xl = /[\-:]([a-z])/g;
    function Fl(e) {
      return e[1].toUpperCase();
    }
    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(xl, Fl);
        ye[t] = new Le(t, 1, !1, e, null, !1, !1);
      });
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(xl, Fl);
        ye[t] = new Le(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      });
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(xl, Fl);
      ye[t] = new Le(
        t,
        1,
        !1,
        e,
        "http://www.w3.org/XML/1998/namespace",
        !1,
        !1,
      );
    });
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      ye[e] = new Le(e, 1, !1, e.toLowerCase(), null, !1, !1);
    });
    ye.xlinkHref = new Le(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    );
    ["src", "href", "action", "formAction"].forEach(function (e) {
      ye[e] = new Le(e, 1, !1, e.toLowerCase(), null, !0, !0);
    });
    function Sl(e, t, a, r) {
      var i = ye.hasOwnProperty(t) ? ye[t] : null;
      (i !== null
        ? i.type !== 0
        : r ||
          !(2 < t.length) ||
          (t[0] !== "o" && t[0] !== "O") ||
          (t[1] !== "n" && t[1] !== "N")) &&
        ($u(t, a, i, r) && (a = null),
        r || i === null
          ? ju(t) &&
            (a === null ? e.removeAttribute(t) : e.setAttribute(t, "" + a))
          : i.mustUseProperty
            ? (e[i.propertyName] = a === null ? (i.type === 3 ? !1 : "") : a)
            : ((t = i.attributeName),
              (r = i.attributeNamespace),
              a === null
                ? e.removeAttribute(t)
                : ((i = i.type),
                  (a = i === 3 || (i === 4 && a === !0) ? "" : "" + a),
                  r ? e.setAttributeNS(r, t, a) : e.setAttribute(t, a))));
    }
    var Pt = Ku.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
      gi = Symbol.for("react.element"),
      Ta = Symbol.for("react.portal"),
      La = Symbol.for("react.fragment"),
      Dl = Symbol.for("react.strict_mode"),
      Bn = Symbol.for("react.profiler"),
      b0 = Symbol.for("react.provider"),
      w0 = Symbol.for("react.context"),
      Tl = Symbol.for("react.forward_ref"),
      Mn = Symbol.for("react.suspense"),
      On = Symbol.for("react.suspense_list"),
      Ll = Symbol.for("react.memo"),
      Mt = Symbol.for("react.lazy");
    Symbol.for("react.scope");
    Symbol.for("react.debug_trace_mode");
    var x0 = Symbol.for("react.offscreen");
    Symbol.for("react.legacy_hidden");
    Symbol.for("react.cache");
    Symbol.for("react.tracing_marker");
    var go = Symbol.iterator;
    function mr(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (go && e[go]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var te = Object.assign,
      cn;
    function br(e) {
      if (cn === void 0)
        try {
          throw Error();
        } catch (a) {
          var t = a.stack.trim().match(/\n( *(at )?)/);
          cn = (t && t[1]) || "";
        }
      return (
        `
` +
        cn +
        e
      );
    }
    var un = !1;
    function dn(e, t) {
      if (!e || un) return "";
      un = !0;
      var a = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        if (t)
          if (
            ((t = function () {
              throw Error();
            }),
            Object.defineProperty(t.prototype, "props", {
              set: function () {
                throw Error();
              },
            }),
            typeof Reflect == "object" && Reflect.construct)
          ) {
            try {
              Reflect.construct(t, []);
            } catch (u) {
              var r = u;
            }
            Reflect.construct(e, [], t);
          } else {
            try {
              t.call();
            } catch (u) {
              r = u;
            }
            e.call(t.prototype);
          }
        else {
          try {
            throw Error();
          } catch (u) {
            r = u;
          }
          e();
        }
      } catch (u) {
        if (u && r && typeof u.stack == "string") {
          for (
            var i = u.stack.split(`
`),
              s = r.stack.split(`
`),
              n = i.length - 1,
              o = s.length - 1;
            1 <= n && 0 <= o && i[n] !== s[o];
          )
            o--;
          for (; 1 <= n && 0 <= o; n--, o--)
            if (i[n] !== s[o]) {
              if (n !== 1 || o !== 1)
                do
                  if ((n--, o--, 0 > o || i[n] !== s[o])) {
                    var p =
                      `
` + i[n].replace(" at new ", " at ");
                    return (
                      e.displayName &&
                        p.includes("<anonymous>") &&
                        (p = p.replace("<anonymous>", e.displayName)),
                      p
                    );
                  }
                while (1 <= n && 0 <= o);
              break;
            }
        }
      } finally {
        ((un = !1), (Error.prepareStackTrace = a));
      }
      return (e = e ? e.displayName || e.name : "") ? br(e) : "";
    }
    function Yu(e) {
      switch (e.tag) {
        case 5:
          return br(e.type);
        case 16:
          return br("Lazy");
        case 13:
          return br("Suspense");
        case 19:
          return br("SuspenseList");
        case 0:
        case 2:
        case 15:
          return ((e = dn(e.type, !1)), e);
        case 11:
          return ((e = dn(e.type.render, !1)), e);
        case 1:
          return ((e = dn(e.type, !0)), e);
        default:
          return "";
      }
    }
    function En(e) {
      if (e == null) return null;
      if (typeof e == "function") return e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case La:
          return "Fragment";
        case Ta:
          return "Portal";
        case Bn:
          return "Profiler";
        case Dl:
          return "StrictMode";
        case Mn:
          return "Suspense";
        case On:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case w0:
            return (e.displayName || "Context") + ".Consumer";
          case b0:
            return (e._context.displayName || "Context") + ".Provider";
          case Tl:
            var t = e.render;
            return (
              (e = e.displayName),
              e ||
                ((e = t.displayName || t.name || ""),
                (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
              e
            );
          case Ll:
            return (
              (t = e.displayName || null),
              t !== null ? t : En(e.type) || "Memo"
            );
          case Mt:
            ((t = e._payload), (e = e._init));
            try {
              return En(e(t));
            } catch {}
        }
      return null;
    }
    function qu(e) {
      var t = e.type;
      switch (e.tag) {
        case 24:
          return "Cache";
        case 9:
          return (t.displayName || "Context") + ".Consumer";
        case 10:
          return (t._context.displayName || "Context") + ".Provider";
        case 18:
          return "DehydratedFragment";
        case 11:
          return (
            (e = t.render),
            (e = e.displayName || e.name || ""),
            t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
          );
        case 7:
          return "Fragment";
        case 5:
          return t;
        case 4:
          return "Portal";
        case 3:
          return "Root";
        case 6:
          return "Text";
        case 16:
          return En(t);
        case 8:
          return t === Dl ? "StrictMode" : "Mode";
        case 22:
          return "Offscreen";
        case 12:
          return "Profiler";
        case 21:
          return "Scope";
        case 13:
          return "Suspense";
        case 19:
          return "SuspenseList";
        case 25:
          return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
          if (typeof t == "function") return t.displayName || t.name || null;
          if (typeof t == "string") return t;
      }
      return null;
    }
    function $t(e) {
      switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return "";
      }
    }
    function F0(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === "input" &&
        (t === "checkbox" || t === "radio")
      );
    }
    function Ju(e) {
      var t = F0(e) ? "checked" : "value",
        a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        r = "" + e[t];
      if (
        !e.hasOwnProperty(t) &&
        typeof a != "undefined" &&
        typeof a.get == "function" &&
        typeof a.set == "function"
      ) {
        var i = a.get,
          s = a.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (n) {
              ((r = "" + n), s.call(this, n));
            },
          }),
          Object.defineProperty(e, t, { enumerable: a.enumerable }),
          {
            getValue: function () {
              return r;
            },
            setValue: function (n) {
              r = "" + n;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function Ci(e) {
      e._valueTracker || (e._valueTracker = Ju(e));
    }
    function S0(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var a = t.getValue(),
        r = "";
      return (
        e && (r = F0(e) ? (e.checked ? "true" : "false") : e.value),
        (e = r),
        e !== a ? (t.setValue(e), !0) : !1
      );
    }
    function ji(e) {
      if (
        ((e = e || (typeof document != "undefined" ? document : void 0)),
        typeof e == "undefined")
      )
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function In(e, t) {
      var a = t.checked;
      return te({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: a != null ? a : e._wrapperState.initialChecked,
      });
    }
    function Co(e, t) {
      var a = t.defaultValue == null ? "" : t.defaultValue,
        r = t.checked != null ? t.checked : t.defaultChecked;
      ((a = $t(t.value != null ? t.value : a)),
        (e._wrapperState = {
          initialChecked: r,
          initialValue: a,
          controlled:
            t.type === "checkbox" || t.type === "radio"
              ? t.checked != null
              : t.value != null,
        }));
    }
    function D0(e, t) {
      ((t = t.checked), t != null && Sl(e, "checked", t, !1));
    }
    function _n(e, t) {
      D0(e, t);
      var a = $t(t.value),
        r = t.type;
      if (a != null)
        r === "number"
          ? ((a === 0 && e.value === "") || e.value != a) && (e.value = "" + a)
          : e.value !== "" + a && (e.value = "" + a);
      else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return;
      }
      (t.hasOwnProperty("value")
        ? Gn(e, t.type, a)
        : t.hasOwnProperty("defaultValue") && Gn(e, t.type, $t(t.defaultValue)),
        t.checked == null &&
          t.defaultChecked != null &&
          (e.defaultChecked = !!t.defaultChecked));
    }
    function vo(e, t, a) {
      if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (
          !(
            (r !== "submit" && r !== "reset") ||
            (t.value !== void 0 && t.value !== null)
          )
        )
          return;
        ((t = "" + e._wrapperState.initialValue),
          a || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((a = e.name),
        a !== "" && (e.name = ""),
        (e.defaultChecked = !!e._wrapperState.initialChecked),
        a !== "" && (e.name = a));
    }
    function Gn(e, t, a) {
      (t !== "number" || ji(e.ownerDocument) !== e) &&
        (a == null
          ? (e.defaultValue = "" + e._wrapperState.initialValue)
          : e.defaultValue !== "" + a && (e.defaultValue = "" + a));
    }
    var wr = Array.isArray;
    function Ha(e, t, a, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < a.length; i++) t["$" + a[i]] = !0;
        for (a = 0; a < e.length; a++)
          ((i = t.hasOwnProperty("$" + e[a].value)),
            e[a].selected !== i && (e[a].selected = i),
            i && r && (e[a].defaultSelected = !0));
      } else {
        for (a = "" + $t(a), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === a) {
            ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function Hn(e, t) {
      if (t.dangerouslySetInnerHTML != null) throw Error(D(91));
      return te({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue,
      });
    }
    function Ro(e, t) {
      var a = t.value;
      if (a == null) {
        if (((a = t.children), (t = t.defaultValue), a != null)) {
          if (t != null) throw Error(D(92));
          if (wr(a)) {
            if (1 < a.length) throw Error(D(93));
            a = a[0];
          }
          t = a;
        }
        (t == null && (t = ""), (a = t));
      }
      e._wrapperState = { initialValue: $t(a) };
    }
    function T0(e, t) {
      var a = $t(t.value),
        r = $t(t.defaultValue);
      (a != null &&
        ((a = "" + a),
        a !== e.value && (e.value = a),
        t.defaultValue == null && e.defaultValue !== a && (e.defaultValue = a)),
        r != null && (e.defaultValue = "" + r));
    }
    function ko(e) {
      var t = e.textContent;
      t === e._wrapperState.initialValue &&
        t !== "" &&
        t !== null &&
        (e.value = t);
    }
    function L0(e) {
      switch (e) {
        case "svg":
          return "http://www.w3.org/2000/svg";
        case "math":
          return "http://www.w3.org/1998/Math/MathML";
        default:
          return "http://www.w3.org/1999/xhtml";
      }
    }
    function zn(e, t) {
      return e == null || e === "http://www.w3.org/1999/xhtml"
        ? L0(t)
        : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
          ? "http://www.w3.org/1999/xhtml"
          : e;
    }
    var vi,
      P0 = (function (e) {
        return typeof MSApp != "undefined" && MSApp.execUnsafeLocalFunction
          ? function (t, a, r, i) {
              MSApp.execUnsafeLocalFunction(function () {
                return e(t, a, r, i);
              });
            }
          : e;
      })(function (e, t) {
        if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
          e.innerHTML = t;
        else {
          for (
            vi = vi || document.createElement("div"),
              vi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
              t = vi.firstChild;
            e.firstChild;
          )
            e.removeChild(e.firstChild);
          for (; t.firstChild; ) e.appendChild(t.firstChild);
        }
      });
    function Er(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === 3) {
          a.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var Sr = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0,
      },
      Qu = ["Webkit", "ms", "Moz", "O"];
    Object.keys(Sr).forEach(function (e) {
      Qu.forEach(function (t) {
        ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Sr[t] = Sr[e]));
      });
    });
    function N0(e, t, a) {
      return t == null || typeof t == "boolean" || t === ""
        ? ""
        : a ||
            typeof t != "number" ||
            t === 0 ||
            (Sr.hasOwnProperty(e) && Sr[e])
          ? ("" + t).trim()
          : t + "px";
    }
    function A0(e, t) {
      e = e.style;
      for (var a in t)
        if (t.hasOwnProperty(a)) {
          var r = a.indexOf("--") === 0,
            i = N0(a, t[a], r);
          (a === "float" && (a = "cssFloat"),
            r ? e.setProperty(a, i) : (e[a] = i));
        }
    }
    var Xu = te(
      { menuitem: !0 },
      {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        keygen: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0,
      },
    );
    function Wn(e, t) {
      if (t) {
        if (Xu[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
          throw Error(D(137, e));
        if (t.dangerouslySetInnerHTML != null) {
          if (t.children != null) throw Error(D(60));
          if (
            typeof t.dangerouslySetInnerHTML != "object" ||
            !("__html" in t.dangerouslySetInnerHTML)
          )
            throw Error(D(61));
        }
        if (t.style != null && typeof t.style != "object") throw Error(D(62));
      }
    }
    function Vn(e, t) {
      if (e.indexOf("-") === -1) return typeof t.is == "string";
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var Kn = null;
    function Pl(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var Un = null,
      za = null,
      Wa = null;
    function bo(e) {
      if ((e = ei(e))) {
        if (typeof Un != "function") throw Error(D(280));
        var t = e.stateNode;
        t && ((t = Rs(t)), Un(e.stateNode, e.type, t));
      }
    }
    function B0(e) {
      za ? (Wa ? Wa.push(e) : (Wa = [e])) : (za = e);
    }
    function M0() {
      if (za) {
        var e = za,
          t = Wa;
        if (((Wa = za = null), bo(e), t))
          for (e = 0; e < t.length; e++) bo(t[e]);
      }
    }
    function O0(e, t) {
      return e(t);
    }
    function E0() {}
    var fn = !1;
    function I0(e, t, a) {
      if (fn) return e(t, a);
      fn = !0;
      try {
        return O0(e, t, a);
      } finally {
        ((fn = !1), (za !== null || Wa !== null) && (E0(), M0()));
      }
    }
    function Ir(e, t) {
      var a = e.stateNode;
      if (a === null) return null;
      var r = Rs(a);
      if (r === null) return null;
      a = r[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((r = !r.disabled) ||
            ((e = e.type),
            (r = !(
              e === "button" ||
              e === "input" ||
              e === "select" ||
              e === "textarea"
            ))),
            (e = !r));
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (a && typeof a != "function") throw Error(D(231, t, typeof a));
      return a;
    }
    var jn = !1;
    if (St)
      try {
        ((Sa = {}),
          Object.defineProperty(Sa, "passive", {
            get: function () {
              jn = !0;
            },
          }),
          window.addEventListener("test", Sa, Sa),
          window.removeEventListener("test", Sa, Sa));
      } catch {
        jn = !1;
      }
    var Sa;
    function e2(e, t, a, r, i, s, n, o, p) {
      var u = Array.prototype.slice.call(arguments, 3);
      try {
        t.apply(a, u);
      } catch (f) {
        this.onError(f);
      }
    }
    var Dr = !1,
      Zi = null,
      $i = !1,
      Zn = null,
      t2 = {
        onError: function (e) {
          ((Dr = !0), (Zi = e));
        },
      };
    function a2(e, t, a, r, i, s, n, o, p) {
      ((Dr = !1), (Zi = null), e2.apply(t2, arguments));
    }
    function r2(e, t, a, r, i, s, n, o, p) {
      if ((a2.apply(this, arguments), Dr)) {
        if (Dr) {
          var u = Zi;
          ((Dr = !1), (Zi = null));
        } else throw Error(D(198));
        $i || (($i = !0), (Zn = u));
      }
    }
    function ya(e) {
      var t = e,
        a = e;
      if (e.alternate) for (; t.return; ) t = t.return;
      else {
        e = t;
        do ((t = e), t.flags & 4098 && (a = t.return), (e = t.return));
        while (e);
      }
      return t.tag === 3 ? a : null;
    }
    function _0(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function wo(e) {
      if (ya(e) !== e) throw Error(D(188));
    }
    function i2(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = ya(e)), t === null)) throw Error(D(188));
        return t !== e ? null : e;
      }
      for (var a = e, r = t; ; ) {
        var i = a.return;
        if (i === null) break;
        var s = i.alternate;
        if (s === null) {
          if (((r = i.return), r !== null)) {
            a = r;
            continue;
          }
          break;
        }
        if (i.child === s.child) {
          for (s = i.child; s; ) {
            if (s === a) return (wo(i), e);
            if (s === r) return (wo(i), t);
            s = s.sibling;
          }
          throw Error(D(188));
        }
        if (a.return !== r.return) ((a = i), (r = s));
        else {
          for (var n = !1, o = i.child; o; ) {
            if (o === a) {
              ((n = !0), (a = i), (r = s));
              break;
            }
            if (o === r) {
              ((n = !0), (r = i), (a = s));
              break;
            }
            o = o.sibling;
          }
          if (!n) {
            for (o = s.child; o; ) {
              if (o === a) {
                ((n = !0), (a = s), (r = i));
                break;
              }
              if (o === r) {
                ((n = !0), (r = s), (a = i));
                break;
              }
              o = o.sibling;
            }
            if (!n) throw Error(D(189));
          }
        }
        if (a.alternate !== r) throw Error(D(190));
      }
      if (a.tag !== 3) throw Error(D(188));
      return a.stateNode.current === a ? e : t;
    }
    function G0(e) {
      return ((e = i2(e)), e !== null ? H0(e) : null);
    }
    function H0(e) {
      if (e.tag === 5 || e.tag === 6) return e;
      for (e = e.child; e !== null; ) {
        var t = H0(e);
        if (t !== null) return t;
        e = e.sibling;
      }
      return null;
    }
    var z0 = ze.unstable_scheduleCallback,
      xo = ze.unstable_cancelCallback,
      s2 = ze.unstable_shouldYield,
      n2 = ze.unstable_requestPaint,
      re = ze.unstable_now,
      l2 = ze.unstable_getCurrentPriorityLevel,
      Nl = ze.unstable_ImmediatePriority,
      W0 = ze.unstable_UserBlockingPriority,
      Yi = ze.unstable_NormalPriority,
      o2 = ze.unstable_LowPriority,
      V0 = ze.unstable_IdlePriority,
      ys = null,
      mt = null;
    function p2(e) {
      if (mt && typeof mt.onCommitFiberRoot == "function")
        try {
          mt.onCommitFiberRoot(ys, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
    }
    var nt = Math.clz32 ? Math.clz32 : d2,
      c2 = Math.log,
      u2 = Math.LN2;
    function d2(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((c2(e) / u2) | 0)) | 0);
    }
    var Ri = 64,
      ki = 4194304;
    function xr(e) {
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          return e & 130023424;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 1073741824;
        default:
          return e;
      }
    }
    function qi(e, t) {
      var a = e.pendingLanes;
      if (a === 0) return 0;
      var r = 0,
        i = e.suspendedLanes,
        s = e.pingedLanes,
        n = a & 268435455;
      if (n !== 0) {
        var o = n & ~i;
        o !== 0 ? (r = xr(o)) : ((s &= n), s !== 0 && (r = xr(s)));
      } else ((n = a & ~i), n !== 0 ? (r = xr(n)) : s !== 0 && (r = xr(s)));
      if (r === 0) return 0;
      if (
        t !== 0 &&
        t !== r &&
        !(t & i) &&
        ((i = r & -r),
        (s = t & -t),
        i >= s || (i === 16 && (s & 4194240) !== 0))
      )
        return t;
      if ((r & 4 && (r |= a & 16), (t = e.entangledLanes), t !== 0))
        for (e = e.entanglements, t &= r; 0 < t; )
          ((a = 31 - nt(t)), (i = 1 << a), (r |= e[a]), (t &= ~i));
      return r;
    }
    function f2(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
          return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function m2(e, t) {
      for (
        var a = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          s = e.pendingLanes;
        0 < s;
      ) {
        var n = 31 - nt(s),
          o = 1 << n,
          p = i[n];
        (p === -1
          ? (!(o & a) || o & r) && (i[n] = f2(o, t))
          : p <= t && (e.expiredLanes |= o),
          (s &= ~o));
      }
    }
    function $n(e) {
      return (
        (e = e.pendingLanes & -1073741825),
        e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
      );
    }
    function K0() {
      var e = Ri;
      return ((Ri <<= 1), !(Ri & 4194240) && (Ri = 64), e);
    }
    function mn(e) {
      for (var t = [], a = 0; 31 > a; a++) t.push(e);
      return t;
    }
    function Qr(e, t, a) {
      ((e.pendingLanes |= t),
        t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
        (e = e.eventTimes),
        (t = 31 - nt(t)),
        (e[t] = a));
    }
    function h2(e, t) {
      var a = e.pendingLanes & ~t;
      ((e.pendingLanes = t),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.expiredLanes &= t),
        (e.mutableReadLanes &= t),
        (e.entangledLanes &= t),
        (t = e.entanglements));
      var r = e.eventTimes;
      for (e = e.expirationTimes; 0 < a; ) {
        var i = 31 - nt(a),
          s = 1 << i;
        ((t[i] = 0), (r[i] = -1), (e[i] = -1), (a &= ~s));
      }
    }
    function Al(e, t) {
      var a = (e.entangledLanes |= t);
      for (e = e.entanglements; a; ) {
        var r = 31 - nt(a),
          i = 1 << r;
        ((i & t) | (e[r] & t) && (e[r] |= t), (a &= ~i));
      }
    }
    var U = 0;
    function U0(e) {
      return (
        (e &= -e),
        1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
      );
    }
    var j0,
      Bl,
      Z0,
      $0,
      Y0,
      Yn = !1,
      bi = [],
      Ht = null,
      zt = null,
      Wt = null,
      _r = new Map(),
      Gr = new Map(),
      Et = [],
      y2 =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
          " ",
        );
    function Fo(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Ht = null;
          break;
        case "dragenter":
        case "dragleave":
          zt = null;
          break;
        case "mouseover":
        case "mouseout":
          Wt = null;
          break;
        case "pointerover":
        case "pointerout":
          _r.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Gr.delete(t.pointerId);
      }
    }
    function hr(e, t, a, r, i, s) {
      return e === null || e.nativeEvent !== s
        ? ((e = {
            blockedOn: t,
            domEventName: a,
            eventSystemFlags: r,
            nativeEvent: s,
            targetContainers: [i],
          }),
          t !== null && ((t = ei(t)), t !== null && Bl(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function g2(e, t, a, r, i) {
      switch (t) {
        case "focusin":
          return ((Ht = hr(Ht, e, t, a, r, i)), !0);
        case "dragenter":
          return ((zt = hr(zt, e, t, a, r, i)), !0);
        case "mouseover":
          return ((Wt = hr(Wt, e, t, a, r, i)), !0);
        case "pointerover":
          var s = i.pointerId;
          return (_r.set(s, hr(_r.get(s) || null, e, t, a, r, i)), !0);
        case "gotpointercapture":
          return (
            (s = i.pointerId),
            Gr.set(s, hr(Gr.get(s) || null, e, t, a, r, i)),
            !0
          );
      }
      return !1;
    }
    function q0(e) {
      var t = sa(e.target);
      if (t !== null) {
        var a = ya(t);
        if (a !== null) {
          if (((t = a.tag), t === 13)) {
            if (((t = _0(a)), t !== null)) {
              ((e.blockedOn = t),
                Y0(e.priority, function () {
                  Z0(a);
                }));
              return;
            }
          } else if (
            t === 3 &&
            a.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Ei(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var a = qn(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (a === null) {
          a = e.nativeEvent;
          var r = new a.constructor(a.type, a);
          ((Kn = r), a.target.dispatchEvent(r), (Kn = null));
        } else return ((t = ei(a)), t !== null && Bl(t), (e.blockedOn = a), !1);
        t.shift();
      }
      return !0;
    }
    function So(e, t, a) {
      Ei(e) && a.delete(t);
    }
    function C2() {
      ((Yn = !1),
        Ht !== null && Ei(Ht) && (Ht = null),
        zt !== null && Ei(zt) && (zt = null),
        Wt !== null && Ei(Wt) && (Wt = null),
        _r.forEach(So),
        Gr.forEach(So));
    }
    function yr(e, t) {
      e.blockedOn === t &&
        ((e.blockedOn = null),
        Yn ||
          ((Yn = !0),
          ze.unstable_scheduleCallback(ze.unstable_NormalPriority, C2)));
    }
    function Hr(e) {
      function t(i) {
        return yr(i, e);
      }
      if (0 < bi.length) {
        yr(bi[0], e);
        for (var a = 1; a < bi.length; a++) {
          var r = bi[a];
          r.blockedOn === e && (r.blockedOn = null);
        }
      }
      for (
        Ht !== null && yr(Ht, e),
          zt !== null && yr(zt, e),
          Wt !== null && yr(Wt, e),
          _r.forEach(t),
          Gr.forEach(t),
          a = 0;
        a < Et.length;
        a++
      )
        ((r = Et[a]), r.blockedOn === e && (r.blockedOn = null));
      for (; 0 < Et.length && ((a = Et[0]), a.blockedOn === null); )
        (q0(a), a.blockedOn === null && Et.shift());
    }
    var Va = Pt.ReactCurrentBatchConfig,
      Ji = !0;
    function v2(e, t, a, r) {
      var i = U,
        s = Va.transition;
      Va.transition = null;
      try {
        ((U = 1), Ml(e, t, a, r));
      } finally {
        ((U = i), (Va.transition = s));
      }
    }
    function R2(e, t, a, r) {
      var i = U,
        s = Va.transition;
      Va.transition = null;
      try {
        ((U = 4), Ml(e, t, a, r));
      } finally {
        ((U = i), (Va.transition = s));
      }
    }
    function Ml(e, t, a, r) {
      if (Ji) {
        var i = qn(e, t, a, r);
        if (i === null) (kn(e, t, r, Qi, a), Fo(e, r));
        else if (g2(i, e, t, a, r)) r.stopPropagation();
        else if ((Fo(e, r), t & 4 && -1 < y2.indexOf(e))) {
          for (; i !== null; ) {
            var s = ei(i);
            if (
              (s !== null && j0(s),
              (s = qn(e, t, a, r)),
              s === null && kn(e, t, r, Qi, a),
              s === i)
            )
              break;
            i = s;
          }
          i !== null && r.stopPropagation();
        } else kn(e, t, r, null, a);
      }
    }
    var Qi = null;
    function qn(e, t, a, r) {
      if (((Qi = null), (e = Pl(r)), (e = sa(e)), e !== null))
        if (((t = ya(e)), t === null)) e = null;
        else if (((a = t.tag), a === 13)) {
          if (((e = _0(t)), e !== null)) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      return ((Qi = e), null);
    }
    function J0(e) {
      switch (e) {
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 1;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 4;
        case "message":
          switch (l2()) {
            case Nl:
              return 1;
            case W0:
              return 4;
            case Yi:
            case o2:
              return 16;
            case V0:
              return 536870912;
            default:
              return 16;
          }
        default:
          return 16;
      }
    }
    var _t = null,
      Ol = null,
      Ii = null;
    function Q0() {
      if (Ii) return Ii;
      var e,
        t = Ol,
        a = t.length,
        r,
        i = "value" in _t ? _t.value : _t.textContent,
        s = i.length;
      for (e = 0; e < a && t[e] === i[e]; e++);
      var n = a - e;
      for (r = 1; r <= n && t[a - r] === i[s - r]; r++);
      return (Ii = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function _i(e) {
      var t = e.keyCode;
      return (
        "charCode" in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function wi() {
      return !0;
    }
    function Do() {
      return !1;
    }
    function We(e) {
      function t(a, r, i, s, n) {
        ((this._reactName = a),
          (this._targetInst = i),
          (this.type = r),
          (this.nativeEvent = s),
          (this.target = n),
          (this.currentTarget = null));
        for (var o in e)
          e.hasOwnProperty(o) && ((a = e[o]), (this[o] = a ? a(s) : s[o]));
        return (
          (this.isDefaultPrevented = (
            s.defaultPrevented != null
              ? s.defaultPrevented
              : s.returnValue === !1
          )
            ? wi
            : Do),
          (this.isPropagationStopped = Do),
          this
        );
      }
      return (
        te(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var a = this.nativeEvent;
            a &&
              (a.preventDefault
                ? a.preventDefault()
                : typeof a.returnValue != "unknown" && (a.returnValue = !1),
              (this.isDefaultPrevented = wi));
          },
          stopPropagation: function () {
            var a = this.nativeEvent;
            a &&
              (a.stopPropagation
                ? a.stopPropagation()
                : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
              (this.isPropagationStopped = wi));
          },
          persist: function () {},
          isPersistent: wi,
        }),
        t
      );
    }
    var Xa = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      El = We(Xa),
      Xr = te({}, Xa, { view: 0, detail: 0 }),
      k2 = We(Xr),
      hn,
      yn,
      gr,
      gs = te({}, Xr, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Il,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return "movementX" in e
            ? e.movementX
            : (e !== gr &&
                (gr && e.type === "mousemove"
                  ? ((hn = e.screenX - gr.screenX),
                    (yn = e.screenY - gr.screenY))
                  : (yn = hn = 0),
                (gr = e)),
              hn);
        },
        movementY: function (e) {
          return "movementY" in e ? e.movementY : yn;
        },
      }),
      To = We(gs),
      b2 = te({}, gs, { dataTransfer: 0 }),
      w2 = We(b2),
      x2 = te({}, Xr, { relatedTarget: 0 }),
      gn = We(x2),
      F2 = te({}, Xa, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      S2 = We(F2),
      D2 = te({}, Xa, {
        clipboardData: function (e) {
          return "clipboardData" in e ? e.clipboardData : window.clipboardData;
        },
      }),
      T2 = We(D2),
      L2 = te({}, Xa, { data: 0 }),
      Lo = We(L2),
      P2 = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      N2 = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      A2 = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function B2(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = A2[e])
          ? !!t[e]
          : !1;
    }
    function Il() {
      return B2;
    }
    var M2 = te({}, Xr, {
        key: function (e) {
          if (e.key) {
            var t = P2[e.key] || e.key;
            if (t !== "Unidentified") return t;
          }
          return e.type === "keypress"
            ? ((e = _i(e)), e === 13 ? "Enter" : String.fromCharCode(e))
            : e.type === "keydown" || e.type === "keyup"
              ? N2[e.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Il,
        charCode: function (e) {
          return e.type === "keypress" ? _i(e) : 0;
        },
        keyCode: function (e) {
          return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
        },
        which: function (e) {
          return e.type === "keypress"
            ? _i(e)
            : e.type === "keydown" || e.type === "keyup"
              ? e.keyCode
              : 0;
        },
      }),
      O2 = We(M2),
      E2 = te({}, gs, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      Po = We(E2),
      I2 = te({}, Xr, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Il,
      }),
      _2 = We(I2),
      G2 = te({}, Xa, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      H2 = We(G2),
      z2 = te({}, gs, {
        deltaX: function (e) {
          return "deltaX" in e
            ? e.deltaX
            : "wheelDeltaX" in e
              ? -e.wheelDeltaX
              : 0;
        },
        deltaY: function (e) {
          return "deltaY" in e
            ? e.deltaY
            : "wheelDeltaY" in e
              ? -e.wheelDeltaY
              : "wheelDelta" in e
                ? -e.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      W2 = We(z2),
      V2 = [9, 13, 27, 32],
      _l = St && "CompositionEvent" in window,
      Tr = null;
    St && "documentMode" in document && (Tr = document.documentMode);
    var K2 = St && "TextEvent" in window && !Tr,
      X0 = St && (!_l || (Tr && 8 < Tr && 11 >= Tr)),
      No = " ",
      Ao = !1;
    function ep(e, t) {
      switch (e) {
        case "keyup":
          return V2.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function tp(e) {
      return (
        (e = e.detail),
        typeof e == "object" && "data" in e ? e.data : null
      );
    }
    var Pa = !1;
    function U2(e, t) {
      switch (e) {
        case "compositionend":
          return tp(t);
        case "keypress":
          return t.which !== 32 ? null : ((Ao = !0), No);
        case "textInput":
          return ((e = t.data), e === No && Ao ? null : e);
        default:
          return null;
      }
    }
    function j2(e, t) {
      if (Pa)
        return e === "compositionend" || (!_l && ep(e, t))
          ? ((e = Q0()), (Ii = Ol = _t = null), (Pa = !1), e)
          : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return X0 && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var Z2 = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function Bo(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!Z2[e.type] : t === "textarea";
    }
    function ap(e, t, a, r) {
      (B0(r),
        (t = Xi(t, "onChange")),
        0 < t.length &&
          ((a = new El("onChange", "change", null, a, r)),
          e.push({ event: a, listeners: t })));
    }
    var Lr = null,
      zr = null;
    function $2(e) {
      fp(e, 0);
    }
    function Cs(e) {
      var t = Ba(e);
      if (S0(t)) return e;
    }
    function Y2(e, t) {
      if (e === "change") return t;
    }
    var rp = !1;
    St &&
      (St
        ? ((Fi = "oninput" in document),
          Fi ||
            ((Cn = document.createElement("div")),
            Cn.setAttribute("oninput", "return;"),
            (Fi = typeof Cn.oninput == "function")),
          (xi = Fi))
        : (xi = !1),
      (rp = xi && (!document.documentMode || 9 < document.documentMode)));
    var xi, Fi, Cn;
    function Mo() {
      Lr && (Lr.detachEvent("onpropertychange", ip), (zr = Lr = null));
    }
    function ip(e) {
      if (e.propertyName === "value" && Cs(zr)) {
        var t = [];
        (ap(t, zr, e, Pl(e)), I0($2, t));
      }
    }
    function q2(e, t, a) {
      e === "focusin"
        ? (Mo(), (Lr = t), (zr = a), Lr.attachEvent("onpropertychange", ip))
        : e === "focusout" && Mo();
    }
    function J2(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Cs(zr);
    }
    function Q2(e, t) {
      if (e === "click") return Cs(t);
    }
    function X2(e, t) {
      if (e === "input" || e === "change") return Cs(t);
    }
    function ed(e, t) {
      return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
    }
    var ot = typeof Object.is == "function" ? Object.is : ed;
    function Wr(e, t) {
      if (ot(e, t)) return !0;
      if (
        typeof e != "object" ||
        e === null ||
        typeof t != "object" ||
        t === null
      )
        return !1;
      var a = Object.keys(e),
        r = Object.keys(t);
      if (a.length !== r.length) return !1;
      for (r = 0; r < a.length; r++) {
        var i = a[r];
        if (!An.call(t, i) || !ot(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Oo(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function Eo(e, t) {
      var a = Oo(e);
      e = 0;
      for (var r; a; ) {
        if (a.nodeType === 3) {
          if (((r = e + a.textContent.length), e <= t && r >= t))
            return { node: a, offset: t - e };
          e = r;
        }
        e: {
          for (; a; ) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break e;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = Oo(a);
      }
    }
    function sp(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? sp(e, t.parentNode)
              : "contains" in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function np() {
      for (var e = window, t = ji(); t instanceof e.HTMLIFrameElement; ) {
        try {
          var a = typeof t.contentWindow.location.href == "string";
        } catch {
          a = !1;
        }
        if (a) e = t.contentWindow;
        else break;
        t = ji(e.document);
      }
      return t;
    }
    function Gl(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === "input" &&
          (e.type === "text" ||
            e.type === "search" ||
            e.type === "tel" ||
            e.type === "url" ||
            e.type === "password")) ||
          t === "textarea" ||
          e.contentEditable === "true")
      );
    }
    function td(e) {
      var t = np(),
        a = e.focusedElem,
        r = e.selectionRange;
      if (
        t !== a &&
        a &&
        a.ownerDocument &&
        sp(a.ownerDocument.documentElement, a)
      ) {
        if (r !== null && Gl(a)) {
          if (
            ((t = r.start),
            (e = r.end),
            e === void 0 && (e = t),
            "selectionStart" in a)
          )
            ((a.selectionStart = t),
              (a.selectionEnd = Math.min(e, a.value.length)));
          else if (
            ((e =
              ((t = a.ownerDocument || document) && t.defaultView) || window),
            e.getSelection)
          ) {
            e = e.getSelection();
            var i = a.textContent.length,
              s = Math.min(r.start, i);
            ((r = r.end === void 0 ? s : Math.min(r.end, i)),
              !e.extend && s > r && ((i = r), (r = s), (s = i)),
              (i = Eo(a, s)));
            var n = Eo(a, r);
            i &&
              n &&
              (e.rangeCount !== 1 ||
                e.anchorNode !== i.node ||
                e.anchorOffset !== i.offset ||
                e.focusNode !== n.node ||
                e.focusOffset !== n.offset) &&
              ((t = t.createRange()),
              t.setStart(i.node, i.offset),
              e.removeAllRanges(),
              s > r
                ? (e.addRange(t), e.extend(n.node, n.offset))
                : (t.setEnd(n.node, n.offset), e.addRange(t)));
          }
        }
        for (t = [], e = a; (e = e.parentNode); )
          e.nodeType === 1 &&
            t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
        for (
          typeof a.focus == "function" && a.focus(), a = 0;
          a < t.length;
          a++
        )
          ((e = t[a]),
            (e.element.scrollLeft = e.left),
            (e.element.scrollTop = e.top));
      }
    }
    var ad = St && "documentMode" in document && 11 >= document.documentMode,
      Na = null,
      Jn = null,
      Pr = null,
      Qn = !1;
    function Io(e, t, a) {
      var r =
        a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      Qn ||
        Na == null ||
        Na !== ji(r) ||
        ((r = Na),
        "selectionStart" in r && Gl(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (Pr && Wr(Pr, r)) ||
          ((Pr = r),
          (r = Xi(Jn, "onSelect")),
          0 < r.length &&
            ((t = new El("onSelect", "select", null, t, a)),
            e.push({ event: t, listeners: r }),
            (t.target = Na))));
    }
    function Si(e, t) {
      var a = {};
      return (
        (a[e.toLowerCase()] = t.toLowerCase()),
        (a["Webkit" + e] = "webkit" + t),
        (a["Moz" + e] = "moz" + t),
        a
      );
    }
    var Aa = {
        animationend: Si("Animation", "AnimationEnd"),
        animationiteration: Si("Animation", "AnimationIteration"),
        animationstart: Si("Animation", "AnimationStart"),
        transitionend: Si("Transition", "TransitionEnd"),
      },
      vn = {},
      lp = {};
    St &&
      ((lp = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Aa.animationend.animation,
        delete Aa.animationiteration.animation,
        delete Aa.animationstart.animation),
      "TransitionEvent" in window || delete Aa.transitionend.transition);
    function vs(e) {
      if (vn[e]) return vn[e];
      if (!Aa[e]) return e;
      var t = Aa[e],
        a;
      for (a in t) if (t.hasOwnProperty(a) && a in lp) return (vn[e] = t[a]);
      return e;
    }
    var op = vs("animationend"),
      pp = vs("animationiteration"),
      cp = vs("animationstart"),
      up = vs("transitionend"),
      dp = new Map(),
      _o =
        "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    function qt(e, t) {
      (dp.set(e, t), ha(t, [e]));
    }
    for (Di = 0; Di < _o.length; Di++)
      ((Ti = _o[Di]),
        (Go = Ti.toLowerCase()),
        (Ho = Ti[0].toUpperCase() + Ti.slice(1)),
        qt(Go, "on" + Ho));
    var Ti, Go, Ho, Di;
    qt(op, "onAnimationEnd");
    qt(pp, "onAnimationIteration");
    qt(cp, "onAnimationStart");
    qt("dblclick", "onDoubleClick");
    qt("focusin", "onFocus");
    qt("focusout", "onBlur");
    qt(up, "onTransitionEnd");
    ja("onMouseEnter", ["mouseout", "mouseover"]);
    ja("onMouseLeave", ["mouseout", "mouseover"]);
    ja("onPointerEnter", ["pointerout", "pointerover"]);
    ja("onPointerLeave", ["pointerout", "pointerover"]);
    ha(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    ha(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    ha("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    ha(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    ha(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    ha(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var Fr =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      rd = new Set(
        "cancel close invalid load scroll toggle".split(" ").concat(Fr),
      );
    function zo(e, t, a) {
      var r = e.type || "unknown-event";
      ((e.currentTarget = a), r2(r, t, void 0, e), (e.currentTarget = null));
    }
    function fp(e, t) {
      t = (t & 4) !== 0;
      for (var a = 0; a < e.length; a++) {
        var r = e[a],
          i = r.event;
        r = r.listeners;
        e: {
          var s = void 0;
          if (t)
            for (var n = r.length - 1; 0 <= n; n--) {
              var o = r[n],
                p = o.instance,
                u = o.currentTarget;
              if (((o = o.listener), p !== s && i.isPropagationStopped()))
                break e;
              (zo(i, o, u), (s = p));
            }
          else
            for (n = 0; n < r.length; n++) {
              if (
                ((o = r[n]),
                (p = o.instance),
                (u = o.currentTarget),
                (o = o.listener),
                p !== s && i.isPropagationStopped())
              )
                break e;
              (zo(i, o, u), (s = p));
            }
        }
      }
      if ($i) throw ((e = Zn), ($i = !1), (Zn = null), e);
    }
    function q(e, t) {
      var a = t[rl];
      a === void 0 && (a = t[rl] = new Set());
      var r = e + "__bubble";
      a.has(r) || (mp(t, e, 2, !1), a.add(r));
    }
    function Rn(e, t, a) {
      var r = 0;
      (t && (r |= 4), mp(a, e, r, t));
    }
    var Li = "_reactListening" + Math.random().toString(36).slice(2);
    function Vr(e) {
      if (!e[Li]) {
        ((e[Li] = !0),
          k0.forEach(function (a) {
            a !== "selectionchange" &&
              (rd.has(a) || Rn(a, !1, e), Rn(a, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Li] || ((t[Li] = !0), Rn("selectionchange", !1, t));
      }
    }
    function mp(e, t, a, r) {
      switch (J0(t)) {
        case 1:
          var i = v2;
          break;
        case 4:
          i = R2;
          break;
        default:
          i = Ml;
      }
      ((a = i.bind(null, t, a, e)),
        (i = void 0),
        !jn ||
          (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
          (i = !0),
        r
          ? i !== void 0
            ? e.addEventListener(t, a, { capture: !0, passive: i })
            : e.addEventListener(t, a, !0)
          : i !== void 0
            ? e.addEventListener(t, a, { passive: i })
            : e.addEventListener(t, a, !1));
    }
    function kn(e, t, a, r, i) {
      var s = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        e: for (;;) {
          if (r === null) return;
          var n = r.tag;
          if (n === 3 || n === 4) {
            var o = r.stateNode.containerInfo;
            if (o === i || (o.nodeType === 8 && o.parentNode === i)) break;
            if (n === 4)
              for (n = r.return; n !== null; ) {
                var p = n.tag;
                if (
                  (p === 3 || p === 4) &&
                  ((p = n.stateNode.containerInfo),
                  p === i || (p.nodeType === 8 && p.parentNode === i))
                )
                  return;
                n = n.return;
              }
            for (; o !== null; ) {
              if (((n = sa(o)), n === null)) return;
              if (((p = n.tag), p === 5 || p === 6)) {
                r = s = n;
                continue e;
              }
              o = o.parentNode;
            }
          }
          r = r.return;
        }
      I0(function () {
        var u = s,
          f = Pl(a),
          m = [];
        e: {
          var g = dp.get(e);
          if (g !== void 0) {
            var C = El,
              b = e;
            switch (e) {
              case "keypress":
                if (_i(a) === 0) break e;
              case "keydown":
              case "keyup":
                C = O2;
                break;
              case "focusin":
                ((b = "focus"), (C = gn));
                break;
              case "focusout":
                ((b = "blur"), (C = gn));
                break;
              case "beforeblur":
              case "afterblur":
                C = gn;
                break;
              case "click":
                if (a.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                C = To;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                C = w2;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                C = _2;
                break;
              case op:
              case pp:
              case cp:
                C = S2;
                break;
              case up:
                C = H2;
                break;
              case "scroll":
                C = k2;
                break;
              case "wheel":
                C = W2;
                break;
              case "copy":
              case "cut":
              case "paste":
                C = T2;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                C = Po;
            }
            var w = (t & 4) !== 0,
              T = !w && e === "scroll",
              h = w ? (g !== null ? g + "Capture" : null) : g;
            w = [];
            for (var d = u, y; d !== null; ) {
              y = d;
              var v = y.stateNode;
              if (
                (y.tag === 5 &&
                  v !== null &&
                  ((y = v),
                  h !== null &&
                    ((v = Ir(d, h)), v != null && w.push(Kr(d, v, y)))),
                T)
              )
                break;
              d = d.return;
            }
            0 < w.length &&
              ((g = new C(g, b, null, a, f)),
              m.push({ event: g, listeners: w }));
          }
        }
        if (!(t & 7)) {
          e: {
            if (
              ((g = e === "mouseover" || e === "pointerover"),
              (C = e === "mouseout" || e === "pointerout"),
              g &&
                a !== Kn &&
                (b = a.relatedTarget || a.fromElement) &&
                (sa(b) || b[Dt]))
            )
              break e;
            if (
              (C || g) &&
              ((g =
                f.window === f
                  ? f
                  : (g = f.ownerDocument)
                    ? g.defaultView || g.parentWindow
                    : window),
              C
                ? ((b = a.relatedTarget || a.toElement),
                  (C = u),
                  (b = b ? sa(b) : null),
                  b !== null &&
                    ((T = ya(b)), b !== T || (b.tag !== 5 && b.tag !== 6)) &&
                    (b = null))
                : ((C = null), (b = u)),
              C !== b)
            ) {
              if (
                ((w = To),
                (v = "onMouseLeave"),
                (h = "onMouseEnter"),
                (d = "mouse"),
                (e === "pointerout" || e === "pointerover") &&
                  ((w = Po),
                  (v = "onPointerLeave"),
                  (h = "onPointerEnter"),
                  (d = "pointer")),
                (T = C == null ? g : Ba(C)),
                (y = b == null ? g : Ba(b)),
                (g = new w(v, d + "leave", C, a, f)),
                (g.target = T),
                (g.relatedTarget = y),
                (v = null),
                sa(f) === u &&
                  ((w = new w(h, d + "enter", b, a, f)),
                  (w.target = y),
                  (w.relatedTarget = T),
                  (v = w)),
                (T = v),
                C && b)
              )
                t: {
                  for (w = C, h = b, d = 0, y = w; y; y = Da(y)) d++;
                  for (y = 0, v = h; v; v = Da(v)) y++;
                  for (; 0 < d - y; ) ((w = Da(w)), d--);
                  for (; 0 < y - d; ) ((h = Da(h)), y--);
                  for (; d--; ) {
                    if (w === h || (h !== null && w === h.alternate)) break t;
                    ((w = Da(w)), (h = Da(h)));
                  }
                  w = null;
                }
              else w = null;
              (C !== null && Wo(m, g, C, w, !1),
                b !== null && T !== null && Wo(m, T, b, w, !0));
            }
          }
          e: {
            if (
              ((g = u ? Ba(u) : window),
              (C = g.nodeName && g.nodeName.toLowerCase()),
              C === "select" || (C === "input" && g.type === "file"))
            )
              var F = Y2;
            else if (Bo(g))
              if (rp) F = X2;
              else {
                F = J2;
                var k = q2;
              }
            else
              (C = g.nodeName) &&
                C.toLowerCase() === "input" &&
                (g.type === "checkbox" || g.type === "radio") &&
                (F = Q2);
            if (F && (F = F(e, u))) {
              ap(m, F, a, f);
              break e;
            }
            (k && k(e, g, u),
              e === "focusout" &&
                (k = g._wrapperState) &&
                k.controlled &&
                g.type === "number" &&
                Gn(g, "number", g.value));
          }
          switch (((k = u ? Ba(u) : window), e)) {
            case "focusin":
              (Bo(k) || k.contentEditable === "true") &&
                ((Na = k), (Jn = u), (Pr = null));
              break;
            case "focusout":
              Pr = Jn = Na = null;
              break;
            case "mousedown":
              Qn = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((Qn = !1), Io(m, a, f));
              break;
            case "selectionchange":
              if (ad) break;
            case "keydown":
            case "keyup":
              Io(m, a, f);
          }
          var R;
          if (_l)
            e: {
              switch (e) {
                case "compositionstart":
                  var x = "onCompositionStart";
                  break e;
                case "compositionend":
                  x = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  x = "onCompositionUpdate";
                  break e;
              }
              x = void 0;
            }
          else
            Pa
              ? ep(e, a) && (x = "onCompositionEnd")
              : e === "keydown" &&
                a.keyCode === 229 &&
                (x = "onCompositionStart");
          (x &&
            (X0 &&
              a.locale !== "ko" &&
              (Pa || x !== "onCompositionStart"
                ? x === "onCompositionEnd" && Pa && (R = Q0())
                : ((_t = f),
                  (Ol = "value" in _t ? _t.value : _t.textContent),
                  (Pa = !0))),
            (k = Xi(u, x)),
            0 < k.length &&
              ((x = new Lo(x, e, null, a, f)),
              m.push({ event: x, listeners: k }),
              R ? (x.data = R) : ((R = tp(a)), R !== null && (x.data = R)))),
            (R = K2 ? U2(e, a) : j2(e, a)) &&
              ((u = Xi(u, "onBeforeInput")),
              0 < u.length &&
                ((f = new Lo("onBeforeInput", "beforeinput", null, a, f)),
                m.push({ event: f, listeners: u }),
                (f.data = R))));
        }
        fp(m, t);
      });
    }
    function Kr(e, t, a) {
      return { instance: e, listener: t, currentTarget: a };
    }
    function Xi(e, t) {
      for (var a = t + "Capture", r = []; e !== null; ) {
        var i = e,
          s = i.stateNode;
        (i.tag === 5 &&
          s !== null &&
          ((i = s),
          (s = Ir(e, a)),
          s != null && r.unshift(Kr(e, s, i)),
          (s = Ir(e, t)),
          s != null && r.push(Kr(e, s, i))),
          (e = e.return));
      }
      return r;
    }
    function Da(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5);
      return e || null;
    }
    function Wo(e, t, a, r, i) {
      for (var s = t._reactName, n = []; a !== null && a !== r; ) {
        var o = a,
          p = o.alternate,
          u = o.stateNode;
        if (p !== null && p === r) break;
        (o.tag === 5 &&
          u !== null &&
          ((o = u),
          i
            ? ((p = Ir(a, s)), p != null && n.unshift(Kr(a, p, o)))
            : i || ((p = Ir(a, s)), p != null && n.push(Kr(a, p, o)))),
          (a = a.return));
      }
      n.length !== 0 && e.push({ event: t, listeners: n });
    }
    var id = /\r\n?/g,
      sd = /\u0000|\uFFFD/g;
    function Vo(e) {
      return (typeof e == "string" ? e : "" + e)
        .replace(
          id,
          `
`,
        )
        .replace(sd, "");
    }
    function Pi(e, t, a) {
      if (((t = Vo(t)), Vo(e) !== t && a)) throw Error(D(425));
    }
    function es() {}
    var Xn = null,
      el = null;
    function tl(e, t) {
      return (
        e === "textarea" ||
        e === "noscript" ||
        typeof t.children == "string" ||
        typeof t.children == "number" ||
        (typeof t.dangerouslySetInnerHTML == "object" &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var al = typeof setTimeout == "function" ? setTimeout : void 0,
      nd = typeof clearTimeout == "function" ? clearTimeout : void 0,
      Ko = typeof Promise == "function" ? Promise : void 0,
      ld =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof Ko != "undefined"
            ? function (e) {
                return Ko.resolve(null).then(e).catch(od);
              }
            : al;
    function od(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function bn(e, t) {
      var a = t,
        r = 0;
      do {
        var i = a.nextSibling;
        if ((e.removeChild(a), i && i.nodeType === 8))
          if (((a = i.data), a === "/$")) {
            if (r === 0) {
              (e.removeChild(i), Hr(t));
              return;
            }
            r--;
          } else (a !== "$" && a !== "$?" && a !== "$!") || r++;
        a = i;
      } while (a);
      Hr(t);
    }
    function Vt(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
          if (t === "/$") return null;
        }
      }
      return e;
    }
    function Uo(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (a === "$" || a === "$!" || a === "$?") {
            if (t === 0) return e;
            t--;
          } else a === "/$" && t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    var er = Math.random().toString(36).slice(2),
      ft = "__reactFiber$" + er,
      Ur = "__reactProps$" + er,
      Dt = "__reactContainer$" + er,
      rl = "__reactEvents$" + er,
      pd = "__reactListeners$" + er,
      cd = "__reactHandles$" + er;
    function sa(e) {
      var t = e[ft];
      if (t) return t;
      for (var a = e.parentNode; a; ) {
        if ((t = a[Dt] || a[ft])) {
          if (
            ((a = t.alternate),
            t.child !== null || (a !== null && a.child !== null))
          )
            for (e = Uo(e); e !== null; ) {
              if ((a = e[ft])) return a;
              e = Uo(e);
            }
          return t;
        }
        ((e = a), (a = e.parentNode));
      }
      return null;
    }
    function ei(e) {
      return (
        (e = e[ft] || e[Dt]),
        !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
          ? null
          : e
      );
    }
    function Ba(e) {
      if (e.tag === 5 || e.tag === 6) return e.stateNode;
      throw Error(D(33));
    }
    function Rs(e) {
      return e[Ur] || null;
    }
    var il = [],
      Ma = -1;
    function Jt(e) {
      return { current: e };
    }
    function J(e) {
      0 > Ma || ((e.current = il[Ma]), (il[Ma] = null), Ma--);
    }
    function $(e, t) {
      (Ma++, (il[Ma] = e.current), (e.current = t));
    }
    var Yt = {},
      xe = Jt(Yt),
      Ae = Jt(!1),
      ca = Yt;
    function Za(e, t) {
      var a = e.type.contextTypes;
      if (!a) return Yt;
      var r = e.stateNode;
      if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
      var i = {},
        s;
      for (s in a) i[s] = t[s];
      return (
        r &&
          ((e = e.stateNode),
          (e.__reactInternalMemoizedUnmaskedChildContext = t),
          (e.__reactInternalMemoizedMaskedChildContext = i)),
        i
      );
    }
    function Be(e) {
      return ((e = e.childContextTypes), e != null);
    }
    function ts() {
      (J(Ae), J(xe));
    }
    function jo(e, t, a) {
      if (xe.current !== Yt) throw Error(D(168));
      ($(xe, t), $(Ae, a));
    }
    function hp(e, t, a) {
      var r = e.stateNode;
      if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
        return a;
      r = r.getChildContext();
      for (var i in r)
        if (!(i in t)) throw Error(D(108, qu(e) || "Unknown", i));
      return te({}, a, r);
    }
    function as(e) {
      return (
        (e =
          ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
          Yt),
        (ca = xe.current),
        $(xe, e),
        $(Ae, Ae.current),
        !0
      );
    }
    function Zo(e, t, a) {
      var r = e.stateNode;
      if (!r) throw Error(D(169));
      (a
        ? ((e = hp(e, t, ca)),
          (r.__reactInternalMemoizedMergedChildContext = e),
          J(Ae),
          J(xe),
          $(xe, e))
        : J(Ae),
        $(Ae, a));
    }
    var bt = null,
      ks = !1,
      wn = !1;
    function yp(e) {
      bt === null ? (bt = [e]) : bt.push(e);
    }
    function ud(e) {
      ((ks = !0), yp(e));
    }
    function Qt() {
      if (!wn && bt !== null) {
        wn = !0;
        var e = 0,
          t = U;
        try {
          var a = bt;
          for (U = 1; e < a.length; e++) {
            var r = a[e];
            do r = r(!0);
            while (r !== null);
          }
          ((bt = null), (ks = !1));
        } catch (i) {
          throw (bt !== null && (bt = bt.slice(e + 1)), z0(Nl, Qt), i);
        } finally {
          ((U = t), (wn = !1));
        }
      }
      return null;
    }
    var Oa = [],
      Ea = 0,
      rs = null,
      is = 0,
      je = [],
      Ze = 0,
      ua = null,
      wt = 1,
      xt = "";
    function ra(e, t) {
      ((Oa[Ea++] = is), (Oa[Ea++] = rs), (rs = e), (is = t));
    }
    function gp(e, t, a) {
      ((je[Ze++] = wt), (je[Ze++] = xt), (je[Ze++] = ua), (ua = e));
      var r = wt;
      e = xt;
      var i = 32 - nt(r) - 1;
      ((r &= ~(1 << i)), (a += 1));
      var s = 32 - nt(t) + i;
      if (30 < s) {
        var n = i - (i % 5);
        ((s = (r & ((1 << n) - 1)).toString(32)),
          (r >>= n),
          (i -= n),
          (wt = (1 << (32 - nt(t) + i)) | (a << i) | r),
          (xt = s + e));
      } else ((wt = (1 << s) | (a << i) | r), (xt = e));
    }
    function Hl(e) {
      e.return !== null && (ra(e, 1), gp(e, 1, 0));
    }
    function zl(e) {
      for (; e === rs; )
        ((rs = Oa[--Ea]), (Oa[Ea] = null), (is = Oa[--Ea]), (Oa[Ea] = null));
      for (; e === ua; )
        ((ua = je[--Ze]),
          (je[Ze] = null),
          (xt = je[--Ze]),
          (je[Ze] = null),
          (wt = je[--Ze]),
          (je[Ze] = null));
    }
    var He = null,
      Ge = null,
      Q = !1,
      st = null;
    function Cp(e, t) {
      var a = $e(5, null, null, 0);
      ((a.elementType = "DELETED"),
        (a.stateNode = t),
        (a.return = e),
        (t = e.deletions),
        t === null ? ((e.deletions = [a]), (e.flags |= 16)) : t.push(a));
    }
    function $o(e, t) {
      switch (e.tag) {
        case 5:
          var a = e.type;
          return (
            (t =
              t.nodeType !== 1 || a.toLowerCase() !== t.nodeName.toLowerCase()
                ? null
                : t),
            t !== null
              ? ((e.stateNode = t), (He = e), (Ge = Vt(t.firstChild)), !0)
              : !1
          );
        case 6:
          return (
            (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
            t !== null ? ((e.stateNode = t), (He = e), (Ge = null), !0) : !1
          );
        case 13:
          return (
            (t = t.nodeType !== 8 ? null : t),
            t !== null
              ? ((a = ua !== null ? { id: wt, overflow: xt } : null),
                (e.memoizedState = {
                  dehydrated: t,
                  treeContext: a,
                  retryLane: 1073741824,
                }),
                (a = $e(18, null, null, 0)),
                (a.stateNode = t),
                (a.return = e),
                (e.child = a),
                (He = e),
                (Ge = null),
                !0)
              : !1
          );
        default:
          return !1;
      }
    }
    function sl(e) {
      return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
    }
    function nl(e) {
      if (Q) {
        var t = Ge;
        if (t) {
          var a = t;
          if (!$o(e, t)) {
            if (sl(e)) throw Error(D(418));
            t = Vt(a.nextSibling);
            var r = He;
            t && $o(e, t)
              ? Cp(r, a)
              : ((e.flags = (e.flags & -4097) | 2), (Q = !1), (He = e));
          }
        } else {
          if (sl(e)) throw Error(D(418));
          ((e.flags = (e.flags & -4097) | 2), (Q = !1), (He = e));
        }
      }
    }
    function Yo(e) {
      for (
        e = e.return;
        e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
      )
        e = e.return;
      He = e;
    }
    function Ni(e) {
      if (e !== He) return !1;
      if (!Q) return (Yo(e), (Q = !0), !1);
      var t;
      if (
        ((t = e.tag !== 3) &&
          !(t = e.tag !== 5) &&
          ((t = e.type),
          (t = t !== "head" && t !== "body" && !tl(e.type, e.memoizedProps))),
        t && (t = Ge))
      ) {
        if (sl(e)) throw (vp(), Error(D(418)));
        for (; t; ) (Cp(e, t), (t = Vt(t.nextSibling)));
      }
      if ((Yo(e), e.tag === 13)) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(D(317));
        e: {
          for (e = e.nextSibling, t = 0; e; ) {
            if (e.nodeType === 8) {
              var a = e.data;
              if (a === "/$") {
                if (t === 0) {
                  Ge = Vt(e.nextSibling);
                  break e;
                }
                t--;
              } else (a !== "$" && a !== "$!" && a !== "$?") || t++;
            }
            e = e.nextSibling;
          }
          Ge = null;
        }
      } else Ge = He ? Vt(e.stateNode.nextSibling) : null;
      return !0;
    }
    function vp() {
      for (var e = Ge; e; ) e = Vt(e.nextSibling);
    }
    function $a() {
      ((Ge = He = null), (Q = !1));
    }
    function Wl(e) {
      st === null ? (st = [e]) : st.push(e);
    }
    var dd = Pt.ReactCurrentBatchConfig;
    function Cr(e, t, a) {
      if (
        ((e = a.ref),
        e !== null && typeof e != "function" && typeof e != "object")
      ) {
        if (a._owner) {
          if (((a = a._owner), a)) {
            if (a.tag !== 1) throw Error(D(309));
            var r = a.stateNode;
          }
          if (!r) throw Error(D(147, e));
          var i = r,
            s = "" + e;
          return t !== null &&
            t.ref !== null &&
            typeof t.ref == "function" &&
            t.ref._stringRef === s
            ? t.ref
            : ((t = function (n) {
                var o = i.refs;
                n === null ? delete o[s] : (o[s] = n);
              }),
              (t._stringRef = s),
              t);
        }
        if (typeof e != "string") throw Error(D(284));
        if (!a._owner) throw Error(D(290, e));
      }
      return e;
    }
    function Ai(e, t) {
      throw (
        (e = Object.prototype.toString.call(t)),
        Error(
          D(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        )
      );
    }
    function qo(e) {
      var t = e._init;
      return t(e._payload);
    }
    function Rp(e) {
      function t(h, d) {
        if (e) {
          var y = h.deletions;
          y === null ? ((h.deletions = [d]), (h.flags |= 16)) : y.push(d);
        }
      }
      function a(h, d) {
        if (!e) return null;
        for (; d !== null; ) (t(h, d), (d = d.sibling));
        return null;
      }
      function r(h, d) {
        for (h = new Map(); d !== null; )
          (d.key !== null ? h.set(d.key, d) : h.set(d.index, d),
            (d = d.sibling));
        return h;
      }
      function i(h, d) {
        return ((h = Zt(h, d)), (h.index = 0), (h.sibling = null), h);
      }
      function s(h, d, y) {
        return (
          (h.index = y),
          e
            ? ((y = h.alternate),
              y !== null
                ? ((y = y.index), y < d ? ((h.flags |= 2), d) : y)
                : ((h.flags |= 2), d))
            : ((h.flags |= 1048576), d)
        );
      }
      function n(h) {
        return (e && h.alternate === null && (h.flags |= 2), h);
      }
      function o(h, d, y, v) {
        return d === null || d.tag !== 6
          ? ((d = Pn(y, h.mode, v)), (d.return = h), d)
          : ((d = i(d, y)), (d.return = h), d);
      }
      function p(h, d, y, v) {
        var F = y.type;
        return F === La
          ? f(h, d, y.props.children, v, y.key)
          : d !== null &&
              (d.elementType === F ||
                (typeof F == "object" &&
                  F !== null &&
                  F.$$typeof === Mt &&
                  qo(F) === d.type))
            ? ((v = i(d, y.props)), (v.ref = Cr(h, d, y)), (v.return = h), v)
            : ((v = Ui(y.type, y.key, y.props, null, h.mode, v)),
              (v.ref = Cr(h, d, y)),
              (v.return = h),
              v);
      }
      function u(h, d, y, v) {
        return d === null ||
          d.tag !== 4 ||
          d.stateNode.containerInfo !== y.containerInfo ||
          d.stateNode.implementation !== y.implementation
          ? ((d = Nn(y, h.mode, v)), (d.return = h), d)
          : ((d = i(d, y.children || [])), (d.return = h), d);
      }
      function f(h, d, y, v, F) {
        return d === null || d.tag !== 7
          ? ((d = pa(y, h.mode, v, F)), (d.return = h), d)
          : ((d = i(d, y)), (d.return = h), d);
      }
      function m(h, d, y) {
        if ((typeof d == "string" && d !== "") || typeof d == "number")
          return ((d = Pn("" + d, h.mode, y)), (d.return = h), d);
        if (typeof d == "object" && d !== null) {
          switch (d.$$typeof) {
            case gi:
              return (
                (y = Ui(d.type, d.key, d.props, null, h.mode, y)),
                (y.ref = Cr(h, null, d)),
                (y.return = h),
                y
              );
            case Ta:
              return ((d = Nn(d, h.mode, y)), (d.return = h), d);
            case Mt:
              var v = d._init;
              return m(h, v(d._payload), y);
          }
          if (wr(d) || mr(d))
            return ((d = pa(d, h.mode, y, null)), (d.return = h), d);
          Ai(h, d);
        }
        return null;
      }
      function g(h, d, y, v) {
        var F = d !== null ? d.key : null;
        if ((typeof y == "string" && y !== "") || typeof y == "number")
          return F !== null ? null : o(h, d, "" + y, v);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case gi:
              return y.key === F ? p(h, d, y, v) : null;
            case Ta:
              return y.key === F ? u(h, d, y, v) : null;
            case Mt:
              return ((F = y._init), g(h, d, F(y._payload), v));
          }
          if (wr(y) || mr(y)) return F !== null ? null : f(h, d, y, v, null);
          Ai(h, y);
        }
        return null;
      }
      function C(h, d, y, v, F) {
        if ((typeof v == "string" && v !== "") || typeof v == "number")
          return ((h = h.get(y) || null), o(d, h, "" + v, F));
        if (typeof v == "object" && v !== null) {
          switch (v.$$typeof) {
            case gi:
              return (
                (h = h.get(v.key === null ? y : v.key) || null),
                p(d, h, v, F)
              );
            case Ta:
              return (
                (h = h.get(v.key === null ? y : v.key) || null),
                u(d, h, v, F)
              );
            case Mt:
              var k = v._init;
              return C(h, d, y, k(v._payload), F);
          }
          if (wr(v) || mr(v))
            return ((h = h.get(y) || null), f(d, h, v, F, null));
          Ai(d, v);
        }
        return null;
      }
      function b(h, d, y, v) {
        for (
          var F = null, k = null, R = d, x = (d = 0), P = null;
          R !== null && x < y.length;
          x++
        ) {
          R.index > x ? ((P = R), (R = null)) : (P = R.sibling);
          var S = g(h, R, y[x], v);
          if (S === null) {
            R === null && (R = P);
            break;
          }
          (e && R && S.alternate === null && t(h, R),
            (d = s(S, d, x)),
            k === null ? (F = S) : (k.sibling = S),
            (k = S),
            (R = P));
        }
        if (x === y.length) return (a(h, R), Q && ra(h, x), F);
        if (R === null) {
          for (; x < y.length; x++)
            ((R = m(h, y[x], v)),
              R !== null &&
                ((d = s(R, d, x)),
                k === null ? (F = R) : (k.sibling = R),
                (k = R)));
          return (Q && ra(h, x), F);
        }
        for (R = r(h, R); x < y.length; x++)
          ((P = C(R, h, x, y[x], v)),
            P !== null &&
              (e &&
                P.alternate !== null &&
                R.delete(P.key === null ? x : P.key),
              (d = s(P, d, x)),
              k === null ? (F = P) : (k.sibling = P),
              (k = P)));
        return (
          e &&
            R.forEach(function (G) {
              return t(h, G);
            }),
          Q && ra(h, x),
          F
        );
      }
      function w(h, d, y, v) {
        var F = mr(y);
        if (typeof F != "function") throw Error(D(150));
        if (((y = F.call(y)), y == null)) throw Error(D(151));
        for (
          var k = (F = null), R = d, x = (d = 0), P = null, S = y.next();
          R !== null && !S.done;
          x++, S = y.next()
        ) {
          R.index > x ? ((P = R), (R = null)) : (P = R.sibling);
          var G = g(h, R, S.value, v);
          if (G === null) {
            R === null && (R = P);
            break;
          }
          (e && R && G.alternate === null && t(h, R),
            (d = s(G, d, x)),
            k === null ? (F = G) : (k.sibling = G),
            (k = G),
            (R = P));
        }
        if (S.done) return (a(h, R), Q && ra(h, x), F);
        if (R === null) {
          for (; !S.done; x++, S = y.next())
            ((S = m(h, S.value, v)),
              S !== null &&
                ((d = s(S, d, x)),
                k === null ? (F = S) : (k.sibling = S),
                (k = S)));
          return (Q && ra(h, x), F);
        }
        for (R = r(h, R); !S.done; x++, S = y.next())
          ((S = C(R, h, x, S.value, v)),
            S !== null &&
              (e &&
                S.alternate !== null &&
                R.delete(S.key === null ? x : S.key),
              (d = s(S, d, x)),
              k === null ? (F = S) : (k.sibling = S),
              (k = S)));
        return (
          e &&
            R.forEach(function (z) {
              return t(h, z);
            }),
          Q && ra(h, x),
          F
        );
      }
      function T(h, d, y, v) {
        if (
          (typeof y == "object" &&
            y !== null &&
            y.type === La &&
            y.key === null &&
            (y = y.props.children),
          typeof y == "object" && y !== null)
        ) {
          switch (y.$$typeof) {
            case gi:
              e: {
                for (var F = y.key, k = d; k !== null; ) {
                  if (k.key === F) {
                    if (((F = y.type), F === La)) {
                      if (k.tag === 7) {
                        (a(h, k.sibling),
                          (d = i(k, y.props.children)),
                          (d.return = h),
                          (h = d));
                        break e;
                      }
                    } else if (
                      k.elementType === F ||
                      (typeof F == "object" &&
                        F !== null &&
                        F.$$typeof === Mt &&
                        qo(F) === k.type)
                    ) {
                      (a(h, k.sibling),
                        (d = i(k, y.props)),
                        (d.ref = Cr(h, k, y)),
                        (d.return = h),
                        (h = d));
                      break e;
                    }
                    a(h, k);
                    break;
                  } else t(h, k);
                  k = k.sibling;
                }
                y.type === La
                  ? ((d = pa(y.props.children, h.mode, v, y.key)),
                    (d.return = h),
                    (h = d))
                  : ((v = Ui(y.type, y.key, y.props, null, h.mode, v)),
                    (v.ref = Cr(h, d, y)),
                    (v.return = h),
                    (h = v));
              }
              return n(h);
            case Ta:
              e: {
                for (k = y.key; d !== null; ) {
                  if (d.key === k)
                    if (
                      d.tag === 4 &&
                      d.stateNode.containerInfo === y.containerInfo &&
                      d.stateNode.implementation === y.implementation
                    ) {
                      (a(h, d.sibling),
                        (d = i(d, y.children || [])),
                        (d.return = h),
                        (h = d));
                      break e;
                    } else {
                      a(h, d);
                      break;
                    }
                  else t(h, d);
                  d = d.sibling;
                }
                ((d = Nn(y, h.mode, v)), (d.return = h), (h = d));
              }
              return n(h);
            case Mt:
              return ((k = y._init), T(h, d, k(y._payload), v));
          }
          if (wr(y)) return b(h, d, y, v);
          if (mr(y)) return w(h, d, y, v);
          Ai(h, y);
        }
        return (typeof y == "string" && y !== "") || typeof y == "number"
          ? ((y = "" + y),
            d !== null && d.tag === 6
              ? (a(h, d.sibling), (d = i(d, y)), (d.return = h), (h = d))
              : (a(h, d), (d = Pn(y, h.mode, v)), (d.return = h), (h = d)),
            n(h))
          : a(h, d);
      }
      return T;
    }
    var Ya = Rp(!0),
      kp = Rp(!1),
      ss = Jt(null),
      ns = null,
      Ia = null,
      Vl = null;
    function Kl() {
      Vl = Ia = ns = null;
    }
    function Ul(e) {
      var t = ss.current;
      (J(ss), (e._currentValue = t));
    }
    function ll(e, t, a) {
      for (; e !== null; ) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) !== t
            ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
            : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
          e === a)
        )
          break;
        e = e.return;
      }
    }
    function Ka(e, t) {
      ((ns = e),
        (Vl = Ia = null),
        (e = e.dependencies),
        e !== null &&
          e.firstContext !== null &&
          (e.lanes & t && (Ne = !0), (e.firstContext = null)));
    }
    function qe(e) {
      var t = e._currentValue;
      if (Vl !== e)
        if (((e = { context: e, memoizedValue: t, next: null }), Ia === null)) {
          if (ns === null) throw Error(D(308));
          ((Ia = e), (ns.dependencies = { lanes: 0, firstContext: e }));
        } else Ia = Ia.next = e;
      return t;
    }
    var na = null;
    function jl(e) {
      na === null ? (na = [e]) : na.push(e);
    }
    function bp(e, t, a, r) {
      var i = t.interleaved;
      return (
        i === null ? ((a.next = a), jl(t)) : ((a.next = i.next), (i.next = a)),
        (t.interleaved = a),
        Tt(e, r)
      );
    }
    function Tt(e, t) {
      e.lanes |= t;
      var a = e.alternate;
      for (a !== null && (a.lanes |= t), a = e, e = e.return; e !== null; )
        ((e.childLanes |= t),
          (a = e.alternate),
          a !== null && (a.childLanes |= t),
          (a = e),
          (e = e.return));
      return a.tag === 3 ? a.stateNode : null;
    }
    var Ot = !1;
    function Zl(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, interleaved: null, lanes: 0 },
        effects: null,
      };
    }
    function wp(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            effects: e.effects,
          }));
    }
    function Ft(e, t) {
      return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null,
      };
    }
    function Kt(e, t, a) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), V & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          Tt(e, a)
        );
      }
      return (
        (i = r.interleaved),
        i === null ? ((t.next = t), jl(r)) : ((t.next = i.next), (i.next = t)),
        (r.interleaved = t),
        Tt(e, a)
      );
    }
    function Gi(e, t, a) {
      if (
        ((t = t.updateQueue),
        t !== null && ((t = t.shared), (a & 4194240) !== 0))
      ) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (a |= r), (t.lanes = a), Al(e, a));
      }
    }
    function Jo(e, t) {
      var a = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), a === r)) {
        var i = null,
          s = null;
        if (((a = a.firstBaseUpdate), a !== null)) {
          do {
            var n = {
              eventTime: a.eventTime,
              lane: a.lane,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            };
            (s === null ? (i = s = n) : (s = s.next = n), (a = a.next));
          } while (a !== null);
          s === null ? (i = s = t) : (s = s.next = t);
        } else i = s = t;
        ((a = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: s,
          shared: r.shared,
          effects: r.effects,
        }),
          (e.updateQueue = a));
        return;
      }
      ((e = a.lastBaseUpdate),
        e === null ? (a.firstBaseUpdate = t) : (e.next = t),
        (a.lastBaseUpdate = t));
    }
    function ls(e, t, a, r) {
      var i = e.updateQueue;
      Ot = !1;
      var s = i.firstBaseUpdate,
        n = i.lastBaseUpdate,
        o = i.shared.pending;
      if (o !== null) {
        i.shared.pending = null;
        var p = o,
          u = p.next;
        ((p.next = null), n === null ? (s = u) : (n.next = u), (n = p));
        var f = e.alternate;
        f !== null &&
          ((f = f.updateQueue),
          (o = f.lastBaseUpdate),
          o !== n &&
            (o === null ? (f.firstBaseUpdate = u) : (o.next = u),
            (f.lastBaseUpdate = p)));
      }
      if (s !== null) {
        var m = i.baseState;
        ((n = 0), (f = u = p = null), (o = s));
        do {
          var g = o.lane,
            C = o.eventTime;
          if ((r & g) === g) {
            f !== null &&
              (f = f.next =
                {
                  eventTime: C,
                  lane: 0,
                  tag: o.tag,
                  payload: o.payload,
                  callback: o.callback,
                  next: null,
                });
            e: {
              var b = e,
                w = o;
              switch (((g = t), (C = a), w.tag)) {
                case 1:
                  if (((b = w.payload), typeof b == "function")) {
                    m = b.call(C, m, g);
                    break e;
                  }
                  m = b;
                  break e;
                case 3:
                  b.flags = (b.flags & -65537) | 128;
                case 0:
                  if (
                    ((b = w.payload),
                    (g = typeof b == "function" ? b.call(C, m, g) : b),
                    g == null)
                  )
                    break e;
                  m = te({}, m, g);
                  break e;
                case 2:
                  Ot = !0;
              }
            }
            o.callback !== null &&
              o.lane !== 0 &&
              ((e.flags |= 64),
              (g = i.effects),
              g === null ? (i.effects = [o]) : g.push(o));
          } else
            ((C = {
              eventTime: C,
              lane: g,
              tag: o.tag,
              payload: o.payload,
              callback: o.callback,
              next: null,
            }),
              f === null ? ((u = f = C), (p = m)) : (f = f.next = C),
              (n |= g));
          if (((o = o.next), o === null)) {
            if (((o = i.shared.pending), o === null)) break;
            ((g = o),
              (o = g.next),
              (g.next = null),
              (i.lastBaseUpdate = g),
              (i.shared.pending = null));
          }
        } while (!0);
        if (
          (f === null && (p = m),
          (i.baseState = p),
          (i.firstBaseUpdate = u),
          (i.lastBaseUpdate = f),
          (t = i.shared.interleaved),
          t !== null)
        ) {
          i = t;
          do ((n |= i.lane), (i = i.next));
          while (i !== t);
        } else s === null && (i.shared.lanes = 0);
        ((fa |= n), (e.lanes = n), (e.memoizedState = m));
      }
    }
    function Qo(e, t, a) {
      if (((e = t.effects), (t.effects = null), e !== null))
        for (t = 0; t < e.length; t++) {
          var r = e[t],
            i = r.callback;
          if (i !== null) {
            if (((r.callback = null), (r = a), typeof i != "function"))
              throw Error(D(191, i));
            i.call(r);
          }
        }
    }
    var ti = {},
      ht = Jt(ti),
      jr = Jt(ti),
      Zr = Jt(ti);
    function la(e) {
      if (e === ti) throw Error(D(174));
      return e;
    }
    function $l(e, t) {
      switch (($(Zr, t), $(jr, e), $(ht, ti), (e = t.nodeType), e)) {
        case 9:
        case 11:
          t = (t = t.documentElement) ? t.namespaceURI : zn(null, "");
          break;
        default:
          ((e = e === 8 ? t.parentNode : t),
            (t = e.namespaceURI || null),
            (e = e.tagName),
            (t = zn(t, e)));
      }
      (J(ht), $(ht, t));
    }
    function qa() {
      (J(ht), J(jr), J(Zr));
    }
    function xp(e) {
      la(Zr.current);
      var t = la(ht.current),
        a = zn(t, e.type);
      t !== a && ($(jr, e), $(ht, a));
    }
    function Yl(e) {
      jr.current === e && (J(ht), J(jr));
    }
    var X = Jt(0);
    function os(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var a = t.memoizedState;
          if (
            a !== null &&
            ((a = a.dehydrated),
            a === null || a.data === "$?" || a.data === "$!")
          )
            return t;
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var xn = [];
    function ql() {
      for (var e = 0; e < xn.length; e++)
        xn[e]._workInProgressVersionPrimary = null;
      xn.length = 0;
    }
    var Hi = Pt.ReactCurrentDispatcher,
      Fn = Pt.ReactCurrentBatchConfig,
      da = 0,
      ee = null,
      le = null,
      de = null,
      ps = !1,
      Nr = !1,
      $r = 0,
      fd = 0;
    function ke() {
      throw Error(D(321));
    }
    function Jl(e, t) {
      if (t === null) return !1;
      for (var a = 0; a < t.length && a < e.length; a++)
        if (!ot(e[a], t[a])) return !1;
      return !0;
    }
    function Ql(e, t, a, r, i, s) {
      if (
        ((da = s),
        (ee = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (Hi.current = e === null || e.memoizedState === null ? gd : Cd),
        (e = a(r, i)),
        Nr)
      ) {
        s = 0;
        do {
          if (((Nr = !1), ($r = 0), 25 <= s)) throw Error(D(301));
          ((s += 1),
            (de = le = null),
            (t.updateQueue = null),
            (Hi.current = vd),
            (e = a(r, i)));
        } while (Nr);
      }
      if (
        ((Hi.current = cs),
        (t = le !== null && le.next !== null),
        (da = 0),
        (de = le = ee = null),
        (ps = !1),
        t)
      )
        throw Error(D(300));
      return e;
    }
    function Xl() {
      var e = $r !== 0;
      return (($r = 0), e);
    }
    function dt() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        de === null ? (ee.memoizedState = de = e) : (de = de.next = e),
        de
      );
    }
    function Je() {
      if (le === null) {
        var e = ee.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = le.next;
      var t = de === null ? ee.memoizedState : de.next;
      if (t !== null) ((de = t), (le = e));
      else {
        if (e === null) throw Error(D(310));
        ((le = e),
          (e = {
            memoizedState: le.memoizedState,
            baseState: le.baseState,
            baseQueue: le.baseQueue,
            queue: le.queue,
            next: null,
          }),
          de === null ? (ee.memoizedState = de = e) : (de = de.next = e));
      }
      return de;
    }
    function Yr(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function Sn(e) {
      var t = Je(),
        a = t.queue;
      if (a === null) throw Error(D(311));
      a.lastRenderedReducer = e;
      var r = le,
        i = r.baseQueue,
        s = a.pending;
      if (s !== null) {
        if (i !== null) {
          var n = i.next;
          ((i.next = s.next), (s.next = n));
        }
        ((r.baseQueue = i = s), (a.pending = null));
      }
      if (i !== null) {
        ((s = i.next), (r = r.baseState));
        var o = (n = null),
          p = null,
          u = s;
        do {
          var f = u.lane;
          if ((da & f) === f)
            (p !== null &&
              (p = p.next =
                {
                  lane: 0,
                  action: u.action,
                  hasEagerState: u.hasEagerState,
                  eagerState: u.eagerState,
                  next: null,
                }),
              (r = u.hasEagerState ? u.eagerState : e(r, u.action)));
          else {
            var m = {
              lane: f,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            };
            (p === null ? ((o = p = m), (n = r)) : (p = p.next = m),
              (ee.lanes |= f),
              (fa |= f));
          }
          u = u.next;
        } while (u !== null && u !== s);
        (p === null ? (n = r) : (p.next = o),
          ot(r, t.memoizedState) || (Ne = !0),
          (t.memoizedState = r),
          (t.baseState = n),
          (t.baseQueue = p),
          (a.lastRenderedState = r));
      }
      if (((e = a.interleaved), e !== null)) {
        i = e;
        do ((s = i.lane), (ee.lanes |= s), (fa |= s), (i = i.next));
        while (i !== e);
      } else i === null && (a.lanes = 0);
      return [t.memoizedState, a.dispatch];
    }
    function Dn(e) {
      var t = Je(),
        a = t.queue;
      if (a === null) throw Error(D(311));
      a.lastRenderedReducer = e;
      var r = a.dispatch,
        i = a.pending,
        s = t.memoizedState;
      if (i !== null) {
        a.pending = null;
        var n = (i = i.next);
        do ((s = e(s, n.action)), (n = n.next));
        while (n !== i);
        (ot(s, t.memoizedState) || (Ne = !0),
          (t.memoizedState = s),
          t.baseQueue === null && (t.baseState = s),
          (a.lastRenderedState = s));
      }
      return [s, r];
    }
    function Fp() {}
    function Sp(e, t) {
      var a = ee,
        r = Je(),
        i = t(),
        s = !ot(r.memoizedState, i);
      if (
        (s && ((r.memoizedState = i), (Ne = !0)),
        (r = r.queue),
        e1(Lp.bind(null, a, r, e), [e]),
        r.getSnapshot !== t || s || (de !== null && de.memoizedState.tag & 1))
      ) {
        if (
          ((a.flags |= 2048),
          qr(9, Tp.bind(null, a, r, i, t), void 0, null),
          fe === null)
        )
          throw Error(D(349));
        da & 30 || Dp(a, t, i);
      }
      return i;
    }
    function Dp(e, t, a) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: a }),
        (t = ee.updateQueue),
        t === null
          ? ((t = { lastEffect: null, stores: null }),
            (ee.updateQueue = t),
            (t.stores = [e]))
          : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e)));
    }
    function Tp(e, t, a, r) {
      ((t.value = a), (t.getSnapshot = r), Pp(t) && Np(e));
    }
    function Lp(e, t, a) {
      return a(function () {
        Pp(t) && Np(e);
      });
    }
    function Pp(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var a = t();
        return !ot(e, a);
      } catch {
        return !0;
      }
    }
    function Np(e) {
      var t = Tt(e, 1);
      t !== null && lt(t, e, 1, -1);
    }
    function Xo(e) {
      var t = dt();
      return (
        typeof e == "function" && (e = e()),
        (t.memoizedState = t.baseState = e),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Yr,
          lastRenderedState: e,
        }),
        (t.queue = e),
        (e = e.dispatch = yd.bind(null, ee, e)),
        [t.memoizedState, e]
      );
    }
    function qr(e, t, a, r) {
      return (
        (e = { tag: e, create: t, destroy: a, deps: r, next: null }),
        (t = ee.updateQueue),
        t === null
          ? ((t = { lastEffect: null, stores: null }),
            (ee.updateQueue = t),
            (t.lastEffect = e.next = e))
          : ((a = t.lastEffect),
            a === null
              ? (t.lastEffect = e.next = e)
              : ((r = a.next), (a.next = e), (e.next = r), (t.lastEffect = e))),
        e
      );
    }
    function Ap() {
      return Je().memoizedState;
    }
    function zi(e, t, a, r) {
      var i = dt();
      ((ee.flags |= e),
        (i.memoizedState = qr(1 | t, a, void 0, r === void 0 ? null : r)));
    }
    function bs(e, t, a, r) {
      var i = Je();
      r = r === void 0 ? null : r;
      var s = void 0;
      if (le !== null) {
        var n = le.memoizedState;
        if (((s = n.destroy), r !== null && Jl(r, n.deps))) {
          i.memoizedState = qr(t, a, s, r);
          return;
        }
      }
      ((ee.flags |= e), (i.memoizedState = qr(1 | t, a, s, r)));
    }
    function e0(e, t) {
      return zi(8390656, 8, e, t);
    }
    function e1(e, t) {
      return bs(2048, 8, e, t);
    }
    function Bp(e, t) {
      return bs(4, 2, e, t);
    }
    function Mp(e, t) {
      return bs(4, 4, e, t);
    }
    function Op(e, t) {
      if (typeof t == "function")
        return (
          (e = e()),
          t(e),
          function () {
            t(null);
          }
        );
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function Ep(e, t, a) {
      return (
        (a = a != null ? a.concat([e]) : null),
        bs(4, 4, Op.bind(null, t, e), a)
      );
    }
    function t1() {}
    function Ip(e, t) {
      var a = Je();
      t = t === void 0 ? null : t;
      var r = a.memoizedState;
      return r !== null && t !== null && Jl(t, r[1])
        ? r[0]
        : ((a.memoizedState = [e, t]), e);
    }
    function _p(e, t) {
      var a = Je();
      t = t === void 0 ? null : t;
      var r = a.memoizedState;
      return r !== null && t !== null && Jl(t, r[1])
        ? r[0]
        : ((e = e()), (a.memoizedState = [e, t]), e);
    }
    function Gp(e, t, a) {
      return da & 21
        ? (ot(a, t) ||
            ((a = K0()), (ee.lanes |= a), (fa |= a), (e.baseState = !0)),
          t)
        : (e.baseState && ((e.baseState = !1), (Ne = !0)),
          (e.memoizedState = a));
    }
    function md(e, t) {
      var a = U;
      ((U = a !== 0 && 4 > a ? a : 4), e(!0));
      var r = Fn.transition;
      Fn.transition = {};
      try {
        (e(!1), t());
      } finally {
        ((U = a), (Fn.transition = r));
      }
    }
    function Hp() {
      return Je().memoizedState;
    }
    function hd(e, t, a) {
      var r = jt(e);
      if (
        ((a = {
          lane: r,
          action: a,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        zp(e))
      )
        Wp(t, a);
      else if (((a = bp(e, t, a, r)), a !== null)) {
        var i = Te();
        (lt(a, e, r, i), Vp(a, t, r));
      }
    }
    function yd(e, t, a) {
      var r = jt(e),
        i = {
          lane: r,
          action: a,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        };
      if (zp(e)) Wp(t, i);
      else {
        var s = e.alternate;
        if (
          e.lanes === 0 &&
          (s === null || s.lanes === 0) &&
          ((s = t.lastRenderedReducer), s !== null)
        )
          try {
            var n = t.lastRenderedState,
              o = s(n, a);
            if (((i.hasEagerState = !0), (i.eagerState = o), ot(o, n))) {
              var p = t.interleaved;
              (p === null
                ? ((i.next = i), jl(t))
                : ((i.next = p.next), (p.next = i)),
                (t.interleaved = i));
              return;
            }
          } catch {
          } finally {
          }
        ((a = bp(e, t, i, r)),
          a !== null && ((i = Te()), lt(a, e, r, i), Vp(a, t, r)));
      }
    }
    function zp(e) {
      var t = e.alternate;
      return e === ee || (t !== null && t === ee);
    }
    function Wp(e, t) {
      Nr = ps = !0;
      var a = e.pending;
      (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
        (e.pending = t));
    }
    function Vp(e, t, a) {
      if (a & 4194240) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (a |= r), (t.lanes = a), Al(e, a));
      }
    }
    var cs = {
        readContext: qe,
        useCallback: ke,
        useContext: ke,
        useEffect: ke,
        useImperativeHandle: ke,
        useInsertionEffect: ke,
        useLayoutEffect: ke,
        useMemo: ke,
        useReducer: ke,
        useRef: ke,
        useState: ke,
        useDebugValue: ke,
        useDeferredValue: ke,
        useTransition: ke,
        useMutableSource: ke,
        useSyncExternalStore: ke,
        useId: ke,
        unstable_isNewReconciler: !1,
      },
      gd = {
        readContext: qe,
        useCallback: function (e, t) {
          return ((dt().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: qe,
        useEffect: e0,
        useImperativeHandle: function (e, t, a) {
          return (
            (a = a != null ? a.concat([e]) : null),
            zi(4194308, 4, Op.bind(null, t, e), a)
          );
        },
        useLayoutEffect: function (e, t) {
          return zi(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          return zi(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var a = dt();
          return (
            (t = t === void 0 ? null : t),
            (e = e()),
            (a.memoizedState = [e, t]),
            e
          );
        },
        useReducer: function (e, t, a) {
          var r = dt();
          return (
            (t = a !== void 0 ? a(t) : t),
            (r.memoizedState = r.baseState = t),
            (e = {
              pending: null,
              interleaved: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: t,
            }),
            (r.queue = e),
            (e = e.dispatch = hd.bind(null, ee, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = dt();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: Xo,
        useDebugValue: t1,
        useDeferredValue: function (e) {
          return (dt().memoizedState = e);
        },
        useTransition: function () {
          var e = Xo(!1),
            t = e[0];
          return ((e = md.bind(null, e[1])), (dt().memoizedState = e), [t, e]);
        },
        useMutableSource: function () {},
        useSyncExternalStore: function (e, t, a) {
          var r = ee,
            i = dt();
          if (Q) {
            if (a === void 0) throw Error(D(407));
            a = a();
          } else {
            if (((a = t()), fe === null)) throw Error(D(349));
            da & 30 || Dp(r, t, a);
          }
          i.memoizedState = a;
          var s = { value: a, getSnapshot: t };
          return (
            (i.queue = s),
            e0(Lp.bind(null, r, s, e), [e]),
            (r.flags |= 2048),
            qr(9, Tp.bind(null, r, s, a, t), void 0, null),
            a
          );
        },
        useId: function () {
          var e = dt(),
            t = fe.identifierPrefix;
          if (Q) {
            var a = xt,
              r = wt;
            ((a = (r & ~(1 << (32 - nt(r) - 1))).toString(32) + a),
              (t = ":" + t + "R" + a),
              (a = $r++),
              0 < a && (t += "H" + a.toString(32)),
              (t += ":"));
          } else ((a = fd++), (t = ":" + t + "r" + a.toString(32) + ":"));
          return (e.memoizedState = t);
        },
        unstable_isNewReconciler: !1,
      },
      Cd = {
        readContext: qe,
        useCallback: Ip,
        useContext: qe,
        useEffect: e1,
        useImperativeHandle: Ep,
        useInsertionEffect: Bp,
        useLayoutEffect: Mp,
        useMemo: _p,
        useReducer: Sn,
        useRef: Ap,
        useState: function () {
          return Sn(Yr);
        },
        useDebugValue: t1,
        useDeferredValue: function (e) {
          var t = Je();
          return Gp(t, le.memoizedState, e);
        },
        useTransition: function () {
          var e = Sn(Yr)[0],
            t = Je().memoizedState;
          return [e, t];
        },
        useMutableSource: Fp,
        useSyncExternalStore: Sp,
        useId: Hp,
        unstable_isNewReconciler: !1,
      },
      vd = {
        readContext: qe,
        useCallback: Ip,
        useContext: qe,
        useEffect: e1,
        useImperativeHandle: Ep,
        useInsertionEffect: Bp,
        useLayoutEffect: Mp,
        useMemo: _p,
        useReducer: Dn,
        useRef: Ap,
        useState: function () {
          return Dn(Yr);
        },
        useDebugValue: t1,
        useDeferredValue: function (e) {
          var t = Je();
          return le === null
            ? (t.memoizedState = e)
            : Gp(t, le.memoizedState, e);
        },
        useTransition: function () {
          var e = Dn(Yr)[0],
            t = Je().memoizedState;
          return [e, t];
        },
        useMutableSource: Fp,
        useSyncExternalStore: Sp,
        useId: Hp,
        unstable_isNewReconciler: !1,
      };
    function rt(e, t) {
      if (e && e.defaultProps) {
        ((t = te({}, t)), (e = e.defaultProps));
        for (var a in e) t[a] === void 0 && (t[a] = e[a]);
        return t;
      }
      return t;
    }
    function ol(e, t, a, r) {
      ((t = e.memoizedState),
        (a = a(r, t)),
        (a = a == null ? t : te({}, t, a)),
        (e.memoizedState = a),
        e.lanes === 0 && (e.updateQueue.baseState = a));
    }
    var ws = {
      isMounted: function (e) {
        return (e = e._reactInternals) ? ya(e) === e : !1;
      },
      enqueueSetState: function (e, t, a) {
        e = e._reactInternals;
        var r = Te(),
          i = jt(e),
          s = Ft(r, i);
        ((s.payload = t),
          a != null && (s.callback = a),
          (t = Kt(e, s, i)),
          t !== null && (lt(t, e, i, r), Gi(t, e, i)));
      },
      enqueueReplaceState: function (e, t, a) {
        e = e._reactInternals;
        var r = Te(),
          i = jt(e),
          s = Ft(r, i);
        ((s.tag = 1),
          (s.payload = t),
          a != null && (s.callback = a),
          (t = Kt(e, s, i)),
          t !== null && (lt(t, e, i, r), Gi(t, e, i)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var a = Te(),
          r = jt(e),
          i = Ft(a, r);
        ((i.tag = 2),
          t != null && (i.callback = t),
          (t = Kt(e, i, r)),
          t !== null && (lt(t, e, r, a), Gi(t, e, r)));
      },
    };
    function t0(e, t, a, r, i, s, n) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == "function"
          ? e.shouldComponentUpdate(r, s, n)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Wr(a, r) || !Wr(i, s)
            : !0
      );
    }
    function Kp(e, t, a) {
      var r = !1,
        i = Yt,
        s = t.contextType;
      return (
        typeof s == "object" && s !== null
          ? (s = qe(s))
          : ((i = Be(t) ? ca : xe.current),
            (r = t.contextTypes),
            (s = (r = r != null) ? Za(e, i) : Yt)),
        (t = new t(a, s)),
        (e.memoizedState =
          t.state !== null && t.state !== void 0 ? t.state : null),
        (t.updater = ws),
        (e.stateNode = t),
        (t._reactInternals = e),
        r &&
          ((e = e.stateNode),
          (e.__reactInternalMemoizedUnmaskedChildContext = i),
          (e.__reactInternalMemoizedMaskedChildContext = s)),
        t
      );
    }
    function a0(e, t, a, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == "function" &&
          t.componentWillReceiveProps(a, r),
        typeof t.UNSAFE_componentWillReceiveProps == "function" &&
          t.UNSAFE_componentWillReceiveProps(a, r),
        t.state !== e && ws.enqueueReplaceState(t, t.state, null));
    }
    function pl(e, t, a, r) {
      var i = e.stateNode;
      ((i.props = a), (i.state = e.memoizedState), (i.refs = {}), Zl(e));
      var s = t.contextType;
      (typeof s == "object" && s !== null
        ? (i.context = qe(s))
        : ((s = Be(t) ? ca : xe.current), (i.context = Za(e, s))),
        (i.state = e.memoizedState),
        (s = t.getDerivedStateFromProps),
        typeof s == "function" && (ol(e, t, s, a), (i.state = e.memoizedState)),
        typeof t.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((t = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          t !== i.state && ws.enqueueReplaceState(i, i.state, null),
          ls(e, a, i, r),
          (i.state = e.memoizedState)),
        typeof i.componentDidMount == "function" && (e.flags |= 4194308));
    }
    function Ja(e, t) {
      try {
        var a = "",
          r = t;
        do ((a += Yu(r)), (r = r.return));
        while (r);
        var i = a;
      } catch (s) {
        i =
          `
Error generating stack: ` +
          s.message +
          `
` +
          s.stack;
      }
      return { value: e, source: t, stack: i, digest: null };
    }
    function Tn(e, t, a) {
      return {
        value: e,
        source: null,
        stack: a != null ? a : null,
        digest: t != null ? t : null,
      };
    }
    function cl(e, t) {
      try {
        console.error(t.value);
      } catch (a) {
        setTimeout(function () {
          throw a;
        });
      }
    }
    var Rd = typeof WeakMap == "function" ? WeakMap : Map;
    function Up(e, t, a) {
      ((a = Ft(-1, a)), (a.tag = 3), (a.payload = { element: null }));
      var r = t.value;
      return (
        (a.callback = function () {
          (ds || ((ds = !0), (Rl = r)), cl(e, t));
        }),
        a
      );
    }
    function jp(e, t, a) {
      ((a = Ft(-1, a)), (a.tag = 3));
      var r = e.type.getDerivedStateFromError;
      if (typeof r == "function") {
        var i = t.value;
        ((a.payload = function () {
          return r(i);
        }),
          (a.callback = function () {
            cl(e, t);
          }));
      }
      var s = e.stateNode;
      return (
        s !== null &&
          typeof s.componentDidCatch == "function" &&
          (a.callback = function () {
            (cl(e, t),
              typeof r != "function" &&
                (Ut === null ? (Ut = new Set([this])) : Ut.add(this)));
            var n = t.stack;
            this.componentDidCatch(t.value, {
              componentStack: n !== null ? n : "",
            });
          }),
        a
      );
    }
    function r0(e, t, a) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new Rd();
        var i = new Set();
        r.set(t, i);
      } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
      i.has(a) || (i.add(a), (e = Md.bind(null, e, t, a)), t.then(e, e));
    }
    function i0(e) {
      do {
        var t;
        if (
          ((t = e.tag === 13) &&
            ((t = e.memoizedState),
            (t = t !== null ? t.dehydrated !== null : !0)),
          t)
        )
          return e;
        e = e.return;
      } while (e !== null);
      return null;
    }
    function s0(e, t, a, r, i) {
      return e.mode & 1
        ? ((e.flags |= 65536), (e.lanes = i), e)
        : (e === t
            ? (e.flags |= 65536)
            : ((e.flags |= 128),
              (a.flags |= 131072),
              (a.flags &= -52805),
              a.tag === 1 &&
                (a.alternate === null
                  ? (a.tag = 17)
                  : ((t = Ft(-1, 1)), (t.tag = 2), Kt(a, t, 1))),
              (a.lanes |= 1)),
          e);
    }
    var kd = Pt.ReactCurrentOwner,
      Ne = !1;
    function De(e, t, a, r) {
      t.child = e === null ? kp(t, null, a, r) : Ya(t, e.child, a, r);
    }
    function n0(e, t, a, r, i) {
      a = a.render;
      var s = t.ref;
      return (
        Ka(t, i),
        (r = Ql(e, t, a, r, s, i)),
        (a = Xl()),
        e !== null && !Ne
          ? ((t.updateQueue = e.updateQueue),
            (t.flags &= -2053),
            (e.lanes &= ~i),
            Lt(e, t, i))
          : (Q && a && Hl(t), (t.flags |= 1), De(e, t, r, i), t.child)
      );
    }
    function l0(e, t, a, r, i) {
      if (e === null) {
        var s = a.type;
        return typeof s == "function" &&
          !p1(s) &&
          s.defaultProps === void 0 &&
          a.compare === null &&
          a.defaultProps === void 0
          ? ((t.tag = 15), (t.type = s), Zp(e, t, s, r, i))
          : ((e = Ui(a.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((s = e.child), !(e.lanes & i))) {
        var n = s.memoizedProps;
        if (
          ((a = a.compare),
          (a = a !== null ? a : Wr),
          a(n, r) && e.ref === t.ref)
        )
          return Lt(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = Zt(s, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function Zp(e, t, a, r, i) {
      if (e !== null) {
        var s = e.memoizedProps;
        if (Wr(s, r) && e.ref === t.ref)
          if (((Ne = !1), (t.pendingProps = r = s), (e.lanes & i) !== 0))
            e.flags & 131072 && (Ne = !0);
          else return ((t.lanes = e.lanes), Lt(e, t, i));
      }
      return ul(e, t, a, r, i);
    }
    function $p(e, t, a) {
      var r = t.pendingProps,
        i = r.children,
        s = e !== null ? e.memoizedState : null;
      if (r.mode === "hidden")
        if (!(t.mode & 1))
          ((t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null,
          }),
            $(Ga, _e),
            (_e |= a));
        else {
          if (!(a & 1073741824))
            return (
              (e = s !== null ? s.baseLanes | a : a),
              (t.lanes = t.childLanes = 1073741824),
              (t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null,
              }),
              (t.updateQueue = null),
              $(Ga, _e),
              (_e |= e),
              null
            );
          ((t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null,
          }),
            (r = s !== null ? s.baseLanes : a),
            $(Ga, _e),
            (_e |= r));
        }
      else
        (s !== null
          ? ((r = s.baseLanes | a), (t.memoizedState = null))
          : (r = a),
          $(Ga, _e),
          (_e |= r));
      return (De(e, t, i, a), t.child);
    }
    function Yp(e, t) {
      var a = t.ref;
      ((e === null && a !== null) || (e !== null && e.ref !== a)) &&
        ((t.flags |= 512), (t.flags |= 2097152));
    }
    function ul(e, t, a, r, i) {
      var s = Be(a) ? ca : xe.current;
      return (
        (s = Za(t, s)),
        Ka(t, i),
        (a = Ql(e, t, a, r, s, i)),
        (r = Xl()),
        e !== null && !Ne
          ? ((t.updateQueue = e.updateQueue),
            (t.flags &= -2053),
            (e.lanes &= ~i),
            Lt(e, t, i))
          : (Q && r && Hl(t), (t.flags |= 1), De(e, t, a, i), t.child)
      );
    }
    function o0(e, t, a, r, i) {
      if (Be(a)) {
        var s = !0;
        as(t);
      } else s = !1;
      if ((Ka(t, i), t.stateNode === null))
        (Wi(e, t), Kp(t, a, r), pl(t, a, r, i), (r = !0));
      else if (e === null) {
        var n = t.stateNode,
          o = t.memoizedProps;
        n.props = o;
        var p = n.context,
          u = a.contextType;
        typeof u == "object" && u !== null
          ? (u = qe(u))
          : ((u = Be(a) ? ca : xe.current), (u = Za(t, u)));
        var f = a.getDerivedStateFromProps,
          m =
            typeof f == "function" ||
            typeof n.getSnapshotBeforeUpdate == "function";
        (m ||
          (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
            typeof n.componentWillReceiveProps != "function") ||
          ((o !== r || p !== u) && a0(t, n, r, u)),
          (Ot = !1));
        var g = t.memoizedState;
        ((n.state = g),
          ls(t, r, n, i),
          (p = t.memoizedState),
          o !== r || g !== p || Ae.current || Ot
            ? (typeof f == "function" &&
                (ol(t, a, f, r), (p = t.memoizedState)),
              (o = Ot || t0(t, a, o, r, g, p, u))
                ? (m ||
                    (typeof n.UNSAFE_componentWillMount != "function" &&
                      typeof n.componentWillMount != "function") ||
                    (typeof n.componentWillMount == "function" &&
                      n.componentWillMount(),
                    typeof n.UNSAFE_componentWillMount == "function" &&
                      n.UNSAFE_componentWillMount()),
                  typeof n.componentDidMount == "function" &&
                    (t.flags |= 4194308))
                : (typeof n.componentDidMount == "function" &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = p)),
              (n.props = r),
              (n.state = p),
              (n.context = u),
              (r = o))
            : (typeof n.componentDidMount == "function" && (t.flags |= 4194308),
              (r = !1)));
      } else {
        ((n = t.stateNode),
          wp(e, t),
          (o = t.memoizedProps),
          (u = t.type === t.elementType ? o : rt(t.type, o)),
          (n.props = u),
          (m = t.pendingProps),
          (g = n.context),
          (p = a.contextType),
          typeof p == "object" && p !== null
            ? (p = qe(p))
            : ((p = Be(a) ? ca : xe.current), (p = Za(t, p))));
        var C = a.getDerivedStateFromProps;
        ((f =
          typeof C == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function") ||
          (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
            typeof n.componentWillReceiveProps != "function") ||
          ((o !== m || g !== p) && a0(t, n, r, p)),
          (Ot = !1),
          (g = t.memoizedState),
          (n.state = g),
          ls(t, r, n, i));
        var b = t.memoizedState;
        o !== m || g !== b || Ae.current || Ot
          ? (typeof C == "function" && (ol(t, a, C, r), (b = t.memoizedState)),
            (u = Ot || t0(t, a, u, r, g, b, p) || !1)
              ? (f ||
                  (typeof n.UNSAFE_componentWillUpdate != "function" &&
                    typeof n.componentWillUpdate != "function") ||
                  (typeof n.componentWillUpdate == "function" &&
                    n.componentWillUpdate(r, b, p),
                  typeof n.UNSAFE_componentWillUpdate == "function" &&
                    n.UNSAFE_componentWillUpdate(r, b, p)),
                typeof n.componentDidUpdate == "function" && (t.flags |= 4),
                typeof n.getSnapshotBeforeUpdate == "function" &&
                  (t.flags |= 1024))
              : (typeof n.componentDidUpdate != "function" ||
                  (o === e.memoizedProps && g === e.memoizedState) ||
                  (t.flags |= 4),
                typeof n.getSnapshotBeforeUpdate != "function" ||
                  (o === e.memoizedProps && g === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = b)),
            (n.props = r),
            (n.state = b),
            (n.context = p),
            (r = u))
          : (typeof n.componentDidUpdate != "function" ||
              (o === e.memoizedProps && g === e.memoizedState) ||
              (t.flags |= 4),
            typeof n.getSnapshotBeforeUpdate != "function" ||
              (o === e.memoizedProps && g === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return dl(e, t, a, r, s, i);
    }
    function dl(e, t, a, r, i, s) {
      Yp(e, t);
      var n = (t.flags & 128) !== 0;
      if (!r && !n) return (i && Zo(t, a, !1), Lt(e, t, s));
      ((r = t.stateNode), (kd.current = t));
      var o =
        n && typeof a.getDerivedStateFromError != "function"
          ? null
          : r.render();
      return (
        (t.flags |= 1),
        e !== null && n
          ? ((t.child = Ya(t, e.child, null, s)), (t.child = Ya(t, null, o, s)))
          : De(e, t, o, s),
        (t.memoizedState = r.state),
        i && Zo(t, a, !0),
        t.child
      );
    }
    function qp(e) {
      var t = e.stateNode;
      (t.pendingContext
        ? jo(e, t.pendingContext, t.pendingContext !== t.context)
        : t.context && jo(e, t.context, !1),
        $l(e, t.containerInfo));
    }
    function p0(e, t, a, r, i) {
      return ($a(), Wl(i), (t.flags |= 256), De(e, t, a, r), t.child);
    }
    var fl = { dehydrated: null, treeContext: null, retryLane: 0 };
    function ml(e) {
      return { baseLanes: e, cachePool: null, transitions: null };
    }
    function Jp(e, t, a) {
      var r = t.pendingProps,
        i = X.current,
        s = !1,
        n = (t.flags & 128) !== 0,
        o;
      if (
        ((o = n) ||
          (o = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
        o
          ? ((s = !0), (t.flags &= -129))
          : (e === null || e.memoizedState !== null) && (i |= 1),
        $(X, i & 1),
        e === null)
      )
        return (
          nl(t),
          (e = t.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)
            ? (t.mode & 1
                ? e.data === "$!"
                  ? (t.lanes = 8)
                  : (t.lanes = 1073741824)
                : (t.lanes = 1),
              null)
            : ((n = r.children),
              (e = r.fallback),
              s
                ? ((r = t.mode),
                  (s = t.child),
                  (n = { mode: "hidden", children: n }),
                  !(r & 1) && s !== null
                    ? ((s.childLanes = 0), (s.pendingProps = n))
                    : (s = Ss(n, r, 0, null)),
                  (e = pa(e, r, a, null)),
                  (s.return = t),
                  (e.return = t),
                  (s.sibling = e),
                  (t.child = s),
                  (t.child.memoizedState = ml(a)),
                  (t.memoizedState = fl),
                  e)
                : a1(t, n))
        );
      if (
        ((i = e.memoizedState), i !== null && ((o = i.dehydrated), o !== null))
      )
        return bd(e, t, n, r, o, i, a);
      if (s) {
        ((s = r.fallback), (n = t.mode), (i = e.child), (o = i.sibling));
        var p = { mode: "hidden", children: r.children };
        return (
          !(n & 1) && t.child !== i
            ? ((r = t.child),
              (r.childLanes = 0),
              (r.pendingProps = p),
              (t.deletions = null))
            : ((r = Zt(i, p)), (r.subtreeFlags = i.subtreeFlags & 14680064)),
          o !== null
            ? (s = Zt(o, s))
            : ((s = pa(s, n, a, null)), (s.flags |= 2)),
          (s.return = t),
          (r.return = t),
          (r.sibling = s),
          (t.child = r),
          (r = s),
          (s = t.child),
          (n = e.child.memoizedState),
          (n =
            n === null
              ? ml(a)
              : {
                  baseLanes: n.baseLanes | a,
                  cachePool: null,
                  transitions: n.transitions,
                }),
          (s.memoizedState = n),
          (s.childLanes = e.childLanes & ~a),
          (t.memoizedState = fl),
          r
        );
      }
      return (
        (s = e.child),
        (e = s.sibling),
        (r = Zt(s, { mode: "visible", children: r.children })),
        !(t.mode & 1) && (r.lanes = a),
        (r.return = t),
        (r.sibling = null),
        e !== null &&
          ((a = t.deletions),
          a === null ? ((t.deletions = [e]), (t.flags |= 16)) : a.push(e)),
        (t.child = r),
        (t.memoizedState = null),
        r
      );
    }
    function a1(e, t) {
      return (
        (t = Ss({ mode: "visible", children: t }, e.mode, 0, null)),
        (t.return = e),
        (e.child = t)
      );
    }
    function Bi(e, t, a, r) {
      return (
        r !== null && Wl(r),
        Ya(t, e.child, null, a),
        (e = a1(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function bd(e, t, a, r, i, s, n) {
      if (a)
        return t.flags & 256
          ? ((t.flags &= -257), (r = Tn(Error(D(422)))), Bi(e, t, n, r))
          : t.memoizedState !== null
            ? ((t.child = e.child), (t.flags |= 128), null)
            : ((s = r.fallback),
              (i = t.mode),
              (r = Ss({ mode: "visible", children: r.children }, i, 0, null)),
              (s = pa(s, i, n, null)),
              (s.flags |= 2),
              (r.return = t),
              (s.return = t),
              (r.sibling = s),
              (t.child = r),
              t.mode & 1 && Ya(t, e.child, null, n),
              (t.child.memoizedState = ml(n)),
              (t.memoizedState = fl),
              s);
      if (!(t.mode & 1)) return Bi(e, t, n, null);
      if (i.data === "$!") {
        if (((r = i.nextSibling && i.nextSibling.dataset), r)) var o = r.dgst;
        return (
          (r = o),
          (s = Error(D(419))),
          (r = Tn(s, r, void 0)),
          Bi(e, t, n, r)
        );
      }
      if (((o = (n & e.childLanes) !== 0), Ne || o)) {
        if (((r = fe), r !== null)) {
          switch (n & -n) {
            case 4:
              i = 2;
              break;
            case 16:
              i = 8;
              break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
              i = 32;
              break;
            case 536870912:
              i = 268435456;
              break;
            default:
              i = 0;
          }
          ((i = i & (r.suspendedLanes | n) ? 0 : i),
            i !== 0 &&
              i !== s.retryLane &&
              ((s.retryLane = i), Tt(e, i), lt(r, e, i, -1)));
        }
        return (o1(), (r = Tn(Error(D(421)))), Bi(e, t, n, r));
      }
      return i.data === "$?"
        ? ((t.flags |= 128),
          (t.child = e.child),
          (t = Od.bind(null, e)),
          (i._reactRetry = t),
          null)
        : ((e = s.treeContext),
          (Ge = Vt(i.nextSibling)),
          (He = t),
          (Q = !0),
          (st = null),
          e !== null &&
            ((je[Ze++] = wt),
            (je[Ze++] = xt),
            (je[Ze++] = ua),
            (wt = e.id),
            (xt = e.overflow),
            (ua = t)),
          (t = a1(t, r.children)),
          (t.flags |= 4096),
          t);
    }
    function c0(e, t, a) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), ll(e.return, t, a));
    }
    function Ln(e, t, a, r, i) {
      var s = e.memoizedState;
      s === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: a,
            tailMode: i,
          })
        : ((s.isBackwards = t),
          (s.rendering = null),
          (s.renderingStartTime = 0),
          (s.last = r),
          (s.tail = a),
          (s.tailMode = i));
    }
    function Qp(e, t, a) {
      var r = t.pendingProps,
        i = r.revealOrder,
        s = r.tail;
      if ((De(e, t, r.children, a), (r = X.current), r & 2))
        ((r = (r & 1) | 2), (t.flags |= 128));
      else {
        if (e !== null && e.flags & 128)
          e: for (e = t.child; e !== null; ) {
            if (e.tag === 13) e.memoizedState !== null && c0(e, a, t);
            else if (e.tag === 19) c0(e, a, t);
            else if (e.child !== null) {
              ((e.child.return = e), (e = e.child));
              continue;
            }
            if (e === t) break e;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break e;
              e = e.return;
            }
            ((e.sibling.return = e.return), (e = e.sibling));
          }
        r &= 1;
      }
      if (($(X, r), !(t.mode & 1))) t.memoizedState = null;
      else
        switch (i) {
          case "forwards":
            for (a = t.child, i = null; a !== null; )
              ((e = a.alternate),
                e !== null && os(e) === null && (i = a),
                (a = a.sibling));
            ((a = i),
              a === null
                ? ((i = t.child), (t.child = null))
                : ((i = a.sibling), (a.sibling = null)),
              Ln(t, !1, i, a, s));
            break;
          case "backwards":
            for (a = null, i = t.child, t.child = null; i !== null; ) {
              if (((e = i.alternate), e !== null && os(e) === null)) {
                t.child = i;
                break;
              }
              ((e = i.sibling), (i.sibling = a), (a = i), (i = e));
            }
            Ln(t, !0, a, null, s);
            break;
          case "together":
            Ln(t, !1, null, null, void 0);
            break;
          default:
            t.memoizedState = null;
        }
      return t.child;
    }
    function Wi(e, t) {
      !(t.mode & 1) &&
        e !== null &&
        ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
    }
    function Lt(e, t, a) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (fa |= t.lanes),
        !(a & t.childLanes))
      )
        return null;
      if (e !== null && t.child !== e.child) throw Error(D(153));
      if (t.child !== null) {
        for (
          e = t.child, a = Zt(e, e.pendingProps), t.child = a, a.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (a = a.sibling = Zt(e, e.pendingProps)),
            (a.return = t));
        a.sibling = null;
      }
      return t.child;
    }
    function wd(e, t, a) {
      switch (t.tag) {
        case 3:
          (qp(t), $a());
          break;
        case 5:
          xp(t);
          break;
        case 1:
          Be(t.type) && as(t);
          break;
        case 4:
          $l(t, t.stateNode.containerInfo);
          break;
        case 10:
          var r = t.type._context,
            i = t.memoizedProps.value;
          ($(ss, r._currentValue), (r._currentValue = i));
          break;
        case 13:
          if (((r = t.memoizedState), r !== null))
            return r.dehydrated !== null
              ? ($(X, X.current & 1), (t.flags |= 128), null)
              : a & t.child.childLanes
                ? Jp(e, t, a)
                : ($(X, X.current & 1),
                  (e = Lt(e, t, a)),
                  e !== null ? e.sibling : null);
          $(X, X.current & 1);
          break;
        case 19:
          if (((r = (a & t.childLanes) !== 0), e.flags & 128)) {
            if (r) return Qp(e, t, a);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            $(X, X.current),
            r)
          )
            break;
          return null;
        case 22:
        case 23:
          return ((t.lanes = 0), $p(e, t, a));
      }
      return Lt(e, t, a);
    }
    var Xp, hl, ec, tc;
    Xp = function (e, t) {
      for (var a = t.child; a !== null; ) {
        if (a.tag === 5 || a.tag === 6) e.appendChild(a.stateNode);
        else if (a.tag !== 4 && a.child !== null) {
          ((a.child.return = a), (a = a.child));
          continue;
        }
        if (a === t) break;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === t) return;
          a = a.return;
        }
        ((a.sibling.return = a.return), (a = a.sibling));
      }
    };
    hl = function () {};
    ec = function (e, t, a, r) {
      var i = e.memoizedProps;
      if (i !== r) {
        ((e = t.stateNode), la(ht.current));
        var s = null;
        switch (a) {
          case "input":
            ((i = In(e, i)), (r = In(e, r)), (s = []));
            break;
          case "select":
            ((i = te({}, i, { value: void 0 })),
              (r = te({}, r, { value: void 0 })),
              (s = []));
            break;
          case "textarea":
            ((i = Hn(e, i)), (r = Hn(e, r)), (s = []));
            break;
          default:
            typeof i.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = es);
        }
        Wn(a, r);
        var n;
        a = null;
        for (u in i)
          if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
            if (u === "style") {
              var o = i[u];
              for (n in o) o.hasOwnProperty(n) && (a || (a = {}), (a[n] = ""));
            } else
              u !== "dangerouslySetInnerHTML" &&
                u !== "children" &&
                u !== "suppressContentEditableWarning" &&
                u !== "suppressHydrationWarning" &&
                u !== "autoFocus" &&
                (Or.hasOwnProperty(u)
                  ? s || (s = [])
                  : (s = s || []).push(u, null));
        for (u in r) {
          var p = r[u];
          if (
            ((o = i != null ? i[u] : void 0),
            r.hasOwnProperty(u) && p !== o && (p != null || o != null))
          )
            if (u === "style")
              if (o) {
                for (n in o)
                  !o.hasOwnProperty(n) ||
                    (p && p.hasOwnProperty(n)) ||
                    (a || (a = {}), (a[n] = ""));
                for (n in p)
                  p.hasOwnProperty(n) &&
                    o[n] !== p[n] &&
                    (a || (a = {}), (a[n] = p[n]));
              } else (a || (s || (s = []), s.push(u, a)), (a = p));
            else
              u === "dangerouslySetInnerHTML"
                ? ((p = p ? p.__html : void 0),
                  (o = o ? o.__html : void 0),
                  p != null && o !== p && (s = s || []).push(u, p))
                : u === "children"
                  ? (typeof p != "string" && typeof p != "number") ||
                    (s = s || []).push(u, "" + p)
                  : u !== "suppressContentEditableWarning" &&
                    u !== "suppressHydrationWarning" &&
                    (Or.hasOwnProperty(u)
                      ? (p != null && u === "onScroll" && q("scroll", e),
                        s || o === p || (s = []))
                      : (s = s || []).push(u, p));
        }
        a && (s = s || []).push("style", a);
        var u = s;
        (t.updateQueue = u) && (t.flags |= 4);
      }
    };
    tc = function (e, t, a, r) {
      a !== r && (t.flags |= 4);
    };
    function vr(e, t) {
      if (!Q)
        switch (e.tailMode) {
          case "hidden":
            t = e.tail;
            for (var a = null; t !== null; )
              (t.alternate !== null && (a = t), (t = t.sibling));
            a === null ? (e.tail = null) : (a.sibling = null);
            break;
          case "collapsed":
            a = e.tail;
            for (var r = null; a !== null; )
              (a.alternate !== null && (r = a), (a = a.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
        }
    }
    function be(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        a = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null; )
          ((a |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 14680064),
            (r |= i.flags & 14680064),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null; )
          ((a |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = a), t);
    }
    function xd(e, t, a) {
      var r = t.pendingProps;
      switch ((zl(t), t.tag)) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (be(t), null);
        case 1:
          return (Be(t.type) && ts(), be(t), null);
        case 3:
          return (
            (r = t.stateNode),
            qa(),
            J(Ae),
            J(xe),
            ql(),
            r.pendingContext &&
              ((r.context = r.pendingContext), (r.pendingContext = null)),
            (e === null || e.child === null) &&
              (Ni(t)
                ? (t.flags |= 4)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), st !== null && (wl(st), (st = null)))),
            hl(e, t),
            be(t),
            null
          );
        case 5:
          Yl(t);
          var i = la(Zr.current);
          if (((a = t.type), e !== null && t.stateNode != null))
            (ec(e, t, a, r, i),
              e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(D(166));
              return (be(t), null);
            }
            if (((e = la(ht.current)), Ni(t))) {
              ((r = t.stateNode), (a = t.type));
              var s = t.memoizedProps;
              switch (((r[ft] = t), (r[Ur] = s), (e = (t.mode & 1) !== 0), a)) {
                case "dialog":
                  (q("cancel", r), q("close", r));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  q("load", r);
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < Fr.length; i++) q(Fr[i], r);
                  break;
                case "source":
                  q("error", r);
                  break;
                case "img":
                case "image":
                case "link":
                  (q("error", r), q("load", r));
                  break;
                case "details":
                  q("toggle", r);
                  break;
                case "input":
                  (Co(r, s), q("invalid", r));
                  break;
                case "select":
                  ((r._wrapperState = { wasMultiple: !!s.multiple }),
                    q("invalid", r));
                  break;
                case "textarea":
                  (Ro(r, s), q("invalid", r));
              }
              (Wn(a, s), (i = null));
              for (var n in s)
                if (s.hasOwnProperty(n)) {
                  var o = s[n];
                  n === "children"
                    ? typeof o == "string"
                      ? r.textContent !== o &&
                        (s.suppressHydrationWarning !== !0 &&
                          Pi(r.textContent, o, e),
                        (i = ["children", o]))
                      : typeof o == "number" &&
                        r.textContent !== "" + o &&
                        (s.suppressHydrationWarning !== !0 &&
                          Pi(r.textContent, o, e),
                        (i = ["children", "" + o]))
                    : Or.hasOwnProperty(n) &&
                      o != null &&
                      n === "onScroll" &&
                      q("scroll", r);
                }
              switch (a) {
                case "input":
                  (Ci(r), vo(r, s, !0));
                  break;
                case "textarea":
                  (Ci(r), ko(r));
                  break;
                case "select":
                case "option":
                  break;
                default:
                  typeof s.onClick == "function" && (r.onclick = es);
              }
              ((r = i), (t.updateQueue = r), r !== null && (t.flags |= 4));
            } else {
              ((n = i.nodeType === 9 ? i : i.ownerDocument),
                e === "http://www.w3.org/1999/xhtml" && (e = L0(a)),
                e === "http://www.w3.org/1999/xhtml"
                  ? a === "script"
                    ? ((e = n.createElement("div")),
                      (e.innerHTML = "<script><\/script>"),
                      (e = e.removeChild(e.firstChild)))
                    : typeof r.is == "string"
                      ? (e = n.createElement(a, { is: r.is }))
                      : ((e = n.createElement(a)),
                        a === "select" &&
                          ((n = e),
                          r.multiple
                            ? (n.multiple = !0)
                            : r.size && (n.size = r.size)))
                  : (e = n.createElementNS(e, a)),
                (e[ft] = t),
                (e[Ur] = r),
                Xp(e, t, !1, !1),
                (t.stateNode = e));
              e: {
                switch (((n = Vn(a, r)), a)) {
                  case "dialog":
                    (q("cancel", e), q("close", e), (i = r));
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    (q("load", e), (i = r));
                    break;
                  case "video":
                  case "audio":
                    for (i = 0; i < Fr.length; i++) q(Fr[i], e);
                    i = r;
                    break;
                  case "source":
                    (q("error", e), (i = r));
                    break;
                  case "img":
                  case "image":
                  case "link":
                    (q("error", e), q("load", e), (i = r));
                    break;
                  case "details":
                    (q("toggle", e), (i = r));
                    break;
                  case "input":
                    (Co(e, r), (i = In(e, r)), q("invalid", e));
                    break;
                  case "option":
                    i = r;
                    break;
                  case "select":
                    ((e._wrapperState = { wasMultiple: !!r.multiple }),
                      (i = te({}, r, { value: void 0 })),
                      q("invalid", e));
                    break;
                  case "textarea":
                    (Ro(e, r), (i = Hn(e, r)), q("invalid", e));
                    break;
                  default:
                    i = r;
                }
                (Wn(a, i), (o = i));
                for (s in o)
                  if (o.hasOwnProperty(s)) {
                    var p = o[s];
                    s === "style"
                      ? A0(e, p)
                      : s === "dangerouslySetInnerHTML"
                        ? ((p = p ? p.__html : void 0), p != null && P0(e, p))
                        : s === "children"
                          ? typeof p == "string"
                            ? (a !== "textarea" || p !== "") && Er(e, p)
                            : typeof p == "number" && Er(e, "" + p)
                          : s !== "suppressContentEditableWarning" &&
                            s !== "suppressHydrationWarning" &&
                            s !== "autoFocus" &&
                            (Or.hasOwnProperty(s)
                              ? p != null && s === "onScroll" && q("scroll", e)
                              : p != null && Sl(e, s, p, n));
                  }
                switch (a) {
                  case "input":
                    (Ci(e), vo(e, r, !1));
                    break;
                  case "textarea":
                    (Ci(e), ko(e));
                    break;
                  case "option":
                    r.value != null &&
                      e.setAttribute("value", "" + $t(r.value));
                    break;
                  case "select":
                    ((e.multiple = !!r.multiple),
                      (s = r.value),
                      s != null
                        ? Ha(e, !!r.multiple, s, !1)
                        : r.defaultValue != null &&
                          Ha(e, !!r.multiple, r.defaultValue, !0));
                    break;
                  default:
                    typeof i.onClick == "function" && (e.onclick = es);
                }
                switch (a) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    r = !!r.autoFocus;
                    break e;
                  case "img":
                    r = !0;
                    break e;
                  default:
                    r = !1;
                }
              }
              r && (t.flags |= 4);
            }
            t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
          }
          return (be(t), null);
        case 6:
          if (e && t.stateNode != null) tc(e, t, e.memoizedProps, r);
          else {
            if (typeof r != "string" && t.stateNode === null)
              throw Error(D(166));
            if (((a = la(Zr.current)), la(ht.current), Ni(t))) {
              if (
                ((r = t.stateNode),
                (a = t.memoizedProps),
                (r[ft] = t),
                (s = r.nodeValue !== a) && ((e = He), e !== null))
              )
                switch (e.tag) {
                  case 3:
                    Pi(r.nodeValue, a, (e.mode & 1) !== 0);
                    break;
                  case 5:
                    e.memoizedProps.suppressHydrationWarning !== !0 &&
                      Pi(r.nodeValue, a, (e.mode & 1) !== 0);
                }
              s && (t.flags |= 4);
            } else
              ((r = (a.nodeType === 9 ? a : a.ownerDocument).createTextNode(r)),
                (r[ft] = t),
                (t.stateNode = r));
          }
          return (be(t), null);
        case 13:
          if (
            (J(X),
            (r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (Q && Ge !== null && t.mode & 1 && !(t.flags & 128))
              (vp(), $a(), (t.flags |= 98560), (s = !1));
            else if (((s = Ni(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!s) throw Error(D(318));
                if (
                  ((s = t.memoizedState),
                  (s = s !== null ? s.dehydrated : null),
                  !s)
                )
                  throw Error(D(317));
                s[ft] = t;
              } else
                ($a(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (be(t), (s = !1));
            } else (st !== null && (wl(st), (st = null)), (s = !0));
            if (!s) return t.flags & 65536 ? t : null;
          }
          return t.flags & 128
            ? ((t.lanes = a), t)
            : ((r = r !== null),
              r !== (e !== null && e.memoizedState !== null) &&
                r &&
                ((t.child.flags |= 8192),
                t.mode & 1 &&
                  (e === null || X.current & 1 ? oe === 0 && (oe = 3) : o1())),
              t.updateQueue !== null && (t.flags |= 4),
              be(t),
              null);
        case 4:
          return (
            qa(),
            hl(e, t),
            e === null && Vr(t.stateNode.containerInfo),
            be(t),
            null
          );
        case 10:
          return (Ul(t.type._context), be(t), null);
        case 17:
          return (Be(t.type) && ts(), be(t), null);
        case 19:
          if ((J(X), (s = t.memoizedState), s === null)) return (be(t), null);
          if (((r = (t.flags & 128) !== 0), (n = s.rendering), n === null))
            if (r) vr(s, !1);
            else {
              if (oe !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null; ) {
                  if (((n = os(e)), n !== null)) {
                    for (
                      t.flags |= 128,
                        vr(s, !1),
                        r = n.updateQueue,
                        r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                        t.subtreeFlags = 0,
                        r = a,
                        a = t.child;
                      a !== null;
                    )
                      ((s = a),
                        (e = r),
                        (s.flags &= 14680066),
                        (n = s.alternate),
                        n === null
                          ? ((s.childLanes = 0),
                            (s.lanes = e),
                            (s.child = null),
                            (s.subtreeFlags = 0),
                            (s.memoizedProps = null),
                            (s.memoizedState = null),
                            (s.updateQueue = null),
                            (s.dependencies = null),
                            (s.stateNode = null))
                          : ((s.childLanes = n.childLanes),
                            (s.lanes = n.lanes),
                            (s.child = n.child),
                            (s.subtreeFlags = 0),
                            (s.deletions = null),
                            (s.memoizedProps = n.memoizedProps),
                            (s.memoizedState = n.memoizedState),
                            (s.updateQueue = n.updateQueue),
                            (s.type = n.type),
                            (e = n.dependencies),
                            (s.dependencies =
                              e === null
                                ? null
                                : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext,
                                  })),
                        (a = a.sibling));
                    return ($(X, (X.current & 1) | 2), t.child);
                  }
                  e = e.sibling;
                }
              s.tail !== null &&
                re() > Qa &&
                ((t.flags |= 128), (r = !0), vr(s, !1), (t.lanes = 4194304));
            }
          else {
            if (!r)
              if (((e = os(n)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (r = !0),
                  (a = e.updateQueue),
                  a !== null && ((t.updateQueue = a), (t.flags |= 4)),
                  vr(s, !0),
                  s.tail === null &&
                    s.tailMode === "hidden" &&
                    !n.alternate &&
                    !Q)
                )
                  return (be(t), null);
              } else
                2 * re() - s.renderingStartTime > Qa &&
                  a !== 1073741824 &&
                  ((t.flags |= 128), (r = !0), vr(s, !1), (t.lanes = 4194304));
            s.isBackwards
              ? ((n.sibling = t.child), (t.child = n))
              : ((a = s.last),
                a !== null ? (a.sibling = n) : (t.child = n),
                (s.last = n));
          }
          return s.tail !== null
            ? ((t = s.tail),
              (s.rendering = t),
              (s.tail = t.sibling),
              (s.renderingStartTime = re()),
              (t.sibling = null),
              (a = X.current),
              $(X, r ? (a & 1) | 2 : a & 1),
              t)
            : (be(t), null);
        case 22:
        case 23:
          return (
            l1(),
            (r = t.memoizedState !== null),
            e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r && t.mode & 1
              ? _e & 1073741824 &&
                (be(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : be(t),
            null
          );
        case 24:
          return null;
        case 25:
          return null;
      }
      throw Error(D(156, t.tag));
    }
    function Fd(e, t) {
      switch ((zl(t), t.tag)) {
        case 1:
          return (
            Be(t.type) && ts(),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            qa(),
            J(Ae),
            J(xe),
            ql(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 5:
          return (Yl(t), null);
        case 13:
          if (
            (J(X), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(D(340));
            $a();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (J(X), null);
        case 4:
          return (qa(), null);
        case 10:
          return (Ul(t.type._context), null);
        case 22:
        case 23:
          return (l1(), null);
        case 24:
          return null;
        default:
          return null;
      }
    }
    var Mi = !1,
      we = !1,
      Sd = typeof WeakSet == "function" ? WeakSet : Set,
      A = null;
    function _a(e, t) {
      var a = e.ref;
      if (a !== null)
        if (typeof a == "function")
          try {
            a(null);
          } catch (r) {
            ae(e, t, r);
          }
        else a.current = null;
    }
    function yl(e, t, a) {
      try {
        a();
      } catch (r) {
        ae(e, t, r);
      }
    }
    var u0 = !1;
    function Dd(e, t) {
      if (((Xn = Ji), (e = np()), Gl(e))) {
        if ("selectionStart" in e)
          var a = { start: e.selectionStart, end: e.selectionEnd };
        else
          e: {
            a = ((a = e.ownerDocument) && a.defaultView) || window;
            var r = a.getSelection && a.getSelection();
            if (r && r.rangeCount !== 0) {
              a = r.anchorNode;
              var i = r.anchorOffset,
                s = r.focusNode;
              r = r.focusOffset;
              try {
                (a.nodeType, s.nodeType);
              } catch {
                a = null;
                break e;
              }
              var n = 0,
                o = -1,
                p = -1,
                u = 0,
                f = 0,
                m = e,
                g = null;
              t: for (;;) {
                for (
                  var C;
                  m !== a || (i !== 0 && m.nodeType !== 3) || (o = n + i),
                    m !== s || (r !== 0 && m.nodeType !== 3) || (p = n + r),
                    m.nodeType === 3 && (n += m.nodeValue.length),
                    (C = m.firstChild) !== null;
                )
                  ((g = m), (m = C));
                for (;;) {
                  if (m === e) break t;
                  if (
                    (g === a && ++u === i && (o = n),
                    g === s && ++f === r && (p = n),
                    (C = m.nextSibling) !== null)
                  )
                    break;
                  ((m = g), (g = m.parentNode));
                }
                m = C;
              }
              a = o === -1 || p === -1 ? null : { start: o, end: p };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (
        el = { focusedElem: e, selectionRange: a }, Ji = !1, A = t;
        A !== null;
      )
        if (
          ((t = A), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
        )
          ((e.return = t), (A = e));
        else
          for (; A !== null; ) {
            t = A;
            try {
              var b = t.alternate;
              if (t.flags & 1024)
                switch (t.tag) {
                  case 0:
                  case 11:
                  case 15:
                    break;
                  case 1:
                    if (b !== null) {
                      var w = b.memoizedProps,
                        T = b.memoizedState,
                        h = t.stateNode,
                        d = h.getSnapshotBeforeUpdate(
                          t.elementType === t.type ? w : rt(t.type, w),
                          T,
                        );
                      h.__reactInternalSnapshotBeforeUpdate = d;
                    }
                    break;
                  case 3:
                    var y = t.stateNode.containerInfo;
                    y.nodeType === 1
                      ? (y.textContent = "")
                      : y.nodeType === 9 &&
                        y.documentElement &&
                        y.removeChild(y.documentElement);
                    break;
                  case 5:
                  case 6:
                  case 4:
                  case 17:
                    break;
                  default:
                    throw Error(D(163));
                }
            } catch (v) {
              ae(t, t.return, v);
            }
            if (((e = t.sibling), e !== null)) {
              ((e.return = t.return), (A = e));
              break;
            }
            A = t.return;
          }
      return ((b = u0), (u0 = !1), b);
    }
    function Ar(e, t, a) {
      var r = t.updateQueue;
      if (((r = r !== null ? r.lastEffect : null), r !== null)) {
        var i = (r = r.next);
        do {
          if ((i.tag & e) === e) {
            var s = i.destroy;
            ((i.destroy = void 0), s !== void 0 && yl(t, a, s));
          }
          i = i.next;
        } while (i !== r);
      }
    }
    function xs(e, t) {
      if (
        ((t = t.updateQueue),
        (t = t !== null ? t.lastEffect : null),
        t !== null)
      ) {
        var a = (t = t.next);
        do {
          if ((a.tag & e) === e) {
            var r = a.create;
            a.destroy = r();
          }
          a = a.next;
        } while (a !== t);
      }
    }
    function gl(e) {
      var t = e.ref;
      if (t !== null) {
        var a = e.stateNode;
        switch (e.tag) {
          case 5:
            e = a;
            break;
          default:
            e = a;
        }
        typeof t == "function" ? t(e) : (t.current = e);
      }
    }
    function ac(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), ac(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 &&
          ((t = e.stateNode),
          t !== null &&
            (delete t[ft],
            delete t[Ur],
            delete t[rl],
            delete t[pd],
            delete t[cd])),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    function rc(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 4;
    }
    function d0(e) {
      e: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || rc(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Cl(e, t, a) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode),
          t
            ? a.nodeType === 8
              ? a.parentNode.insertBefore(e, t)
              : a.insertBefore(e, t)
            : (a.nodeType === 8
                ? ((t = a.parentNode), t.insertBefore(e, a))
                : ((t = a), t.appendChild(e)),
              (a = a._reactRootContainer),
              a != null || t.onclick !== null || (t.onclick = es)));
      else if (r !== 4 && ((e = e.child), e !== null))
        for (Cl(e, t, a), e = e.sibling; e !== null; )
          (Cl(e, t, a), (e = e.sibling));
    }
    function vl(e, t, a) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode), t ? a.insertBefore(e, t) : a.appendChild(e));
      else if (r !== 4 && ((e = e.child), e !== null))
        for (vl(e, t, a), e = e.sibling; e !== null; )
          (vl(e, t, a), (e = e.sibling));
    }
    var me = null,
      it = !1;
    function Bt(e, t, a) {
      for (a = a.child; a !== null; ) (ic(e, t, a), (a = a.sibling));
    }
    function ic(e, t, a) {
      if (mt && typeof mt.onCommitFiberUnmount == "function")
        try {
          mt.onCommitFiberUnmount(ys, a);
        } catch {}
      switch (a.tag) {
        case 5:
          we || _a(a, t);
        case 6:
          var r = me,
            i = it;
          ((me = null),
            Bt(e, t, a),
            (me = r),
            (it = i),
            me !== null &&
              (it
                ? ((e = me),
                  (a = a.stateNode),
                  e.nodeType === 8
                    ? e.parentNode.removeChild(a)
                    : e.removeChild(a))
                : me.removeChild(a.stateNode)));
          break;
        case 18:
          me !== null &&
            (it
              ? ((e = me),
                (a = a.stateNode),
                e.nodeType === 8
                  ? bn(e.parentNode, a)
                  : e.nodeType === 1 && bn(e, a),
                Hr(e))
              : bn(me, a.stateNode));
          break;
        case 4:
          ((r = me),
            (i = it),
            (me = a.stateNode.containerInfo),
            (it = !0),
            Bt(e, t, a),
            (me = r),
            (it = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            !we &&
            ((r = a.updateQueue),
            r !== null && ((r = r.lastEffect), r !== null))
          ) {
            i = r = r.next;
            do {
              var s = i,
                n = s.destroy;
              ((s = s.tag),
                n !== void 0 && (s & 2 || s & 4) && yl(a, t, n),
                (i = i.next));
            } while (i !== r);
          }
          Bt(e, t, a);
          break;
        case 1:
          if (
            !we &&
            (_a(a, t),
            (r = a.stateNode),
            typeof r.componentWillUnmount == "function")
          )
            try {
              ((r.props = a.memoizedProps),
                (r.state = a.memoizedState),
                r.componentWillUnmount());
            } catch (o) {
              ae(a, t, o);
            }
          Bt(e, t, a);
          break;
        case 21:
          Bt(e, t, a);
          break;
        case 22:
          a.mode & 1
            ? ((we = (r = we) || a.memoizedState !== null),
              Bt(e, t, a),
              (we = r))
            : Bt(e, t, a);
          break;
        default:
          Bt(e, t, a);
      }
    }
    function f0(e) {
      var t = e.updateQueue;
      if (t !== null) {
        e.updateQueue = null;
        var a = e.stateNode;
        (a === null && (a = e.stateNode = new Sd()),
          t.forEach(function (r) {
            var i = Ed.bind(null, e, r);
            a.has(r) || (a.add(r), r.then(i, i));
          }));
      }
    }
    function at(e, t) {
      var a = t.deletions;
      if (a !== null)
        for (var r = 0; r < a.length; r++) {
          var i = a[r];
          try {
            var s = e,
              n = t,
              o = n;
            e: for (; o !== null; ) {
              switch (o.tag) {
                case 5:
                  ((me = o.stateNode), (it = !1));
                  break e;
                case 3:
                  ((me = o.stateNode.containerInfo), (it = !0));
                  break e;
                case 4:
                  ((me = o.stateNode.containerInfo), (it = !0));
                  break e;
              }
              o = o.return;
            }
            if (me === null) throw Error(D(160));
            (ic(s, n, i), (me = null), (it = !1));
            var p = i.alternate;
            (p !== null && (p.return = null), (i.return = null));
          } catch (u) {
            ae(i, t, u);
          }
        }
      if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; ) (sc(t, e), (t = t.sibling));
    }
    function sc(e, t) {
      var a = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if ((at(t, e), ut(e), r & 4)) {
            try {
              (Ar(3, e, e.return), xs(3, e));
            } catch (w) {
              ae(e, e.return, w);
            }
            try {
              Ar(5, e, e.return);
            } catch (w) {
              ae(e, e.return, w);
            }
          }
          break;
        case 1:
          (at(t, e), ut(e), r & 512 && a !== null && _a(a, a.return));
          break;
        case 5:
          if (
            (at(t, e),
            ut(e),
            r & 512 && a !== null && _a(a, a.return),
            e.flags & 32)
          ) {
            var i = e.stateNode;
            try {
              Er(i, "");
            } catch (w) {
              ae(e, e.return, w);
            }
          }
          if (r & 4 && ((i = e.stateNode), i != null)) {
            var s = e.memoizedProps,
              n = a !== null ? a.memoizedProps : s,
              o = e.type,
              p = e.updateQueue;
            if (((e.updateQueue = null), p !== null))
              try {
                (o === "input" &&
                  s.type === "radio" &&
                  s.name != null &&
                  D0(i, s),
                  Vn(o, n));
                var u = Vn(o, s);
                for (n = 0; n < p.length; n += 2) {
                  var f = p[n],
                    m = p[n + 1];
                  f === "style"
                    ? A0(i, m)
                    : f === "dangerouslySetInnerHTML"
                      ? P0(i, m)
                      : f === "children"
                        ? Er(i, m)
                        : Sl(i, f, m, u);
                }
                switch (o) {
                  case "input":
                    _n(i, s);
                    break;
                  case "textarea":
                    T0(i, s);
                    break;
                  case "select":
                    var g = i._wrapperState.wasMultiple;
                    i._wrapperState.wasMultiple = !!s.multiple;
                    var C = s.value;
                    C != null
                      ? Ha(i, !!s.multiple, C, !1)
                      : g !== !!s.multiple &&
                        (s.defaultValue != null
                          ? Ha(i, !!s.multiple, s.defaultValue, !0)
                          : Ha(i, !!s.multiple, s.multiple ? [] : "", !1));
                }
                i[Ur] = s;
              } catch (w) {
                ae(e, e.return, w);
              }
          }
          break;
        case 6:
          if ((at(t, e), ut(e), r & 4)) {
            if (e.stateNode === null) throw Error(D(162));
            ((i = e.stateNode), (s = e.memoizedProps));
            try {
              i.nodeValue = s;
            } catch (w) {
              ae(e, e.return, w);
            }
          }
          break;
        case 3:
          if (
            (at(t, e),
            ut(e),
            r & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              Hr(t.containerInfo);
            } catch (w) {
              ae(e, e.return, w);
            }
          break;
        case 4:
          (at(t, e), ut(e));
          break;
        case 13:
          (at(t, e),
            ut(e),
            (i = e.child),
            i.flags & 8192 &&
              ((s = i.memoizedState !== null),
              (i.stateNode.isHidden = s),
              !s ||
                (i.alternate !== null && i.alternate.memoizedState !== null) ||
                (s1 = re())),
            r & 4 && f0(e));
          break;
        case 22:
          if (
            ((f = a !== null && a.memoizedState !== null),
            e.mode & 1 ? ((we = (u = we) || f), at(t, e), (we = u)) : at(t, e),
            ut(e),
            r & 8192)
          ) {
            if (
              ((u = e.memoizedState !== null),
              (e.stateNode.isHidden = u) && !f && e.mode & 1)
            )
              for (A = e, f = e.child; f !== null; ) {
                for (m = A = f; A !== null; ) {
                  switch (((g = A), (C = g.child), g.tag)) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Ar(4, g, g.return);
                      break;
                    case 1:
                      _a(g, g.return);
                      var b = g.stateNode;
                      if (typeof b.componentWillUnmount == "function") {
                        ((r = g), (a = g.return));
                        try {
                          ((t = r),
                            (b.props = t.memoizedProps),
                            (b.state = t.memoizedState),
                            b.componentWillUnmount());
                        } catch (w) {
                          ae(r, a, w);
                        }
                      }
                      break;
                    case 5:
                      _a(g, g.return);
                      break;
                    case 22:
                      if (g.memoizedState !== null) {
                        h0(m);
                        continue;
                      }
                  }
                  C !== null ? ((C.return = g), (A = C)) : h0(m);
                }
                f = f.sibling;
              }
            e: for (f = null, m = e; ; ) {
              if (m.tag === 5) {
                if (f === null) {
                  f = m;
                  try {
                    ((i = m.stateNode),
                      u
                        ? ((s = i.style),
                          typeof s.setProperty == "function"
                            ? s.setProperty("display", "none", "important")
                            : (s.display = "none"))
                        : ((o = m.stateNode),
                          (p = m.memoizedProps.style),
                          (n =
                            p != null && p.hasOwnProperty("display")
                              ? p.display
                              : null),
                          (o.style.display = N0("display", n))));
                  } catch (w) {
                    ae(e, e.return, w);
                  }
                }
              } else if (m.tag === 6) {
                if (f === null)
                  try {
                    m.stateNode.nodeValue = u ? "" : m.memoizedProps;
                  } catch (w) {
                    ae(e, e.return, w);
                  }
              } else if (
                ((m.tag !== 22 && m.tag !== 23) ||
                  m.memoizedState === null ||
                  m === e) &&
                m.child !== null
              ) {
                ((m.child.return = m), (m = m.child));
                continue;
              }
              if (m === e) break e;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === e) break e;
                (f === m && (f = null), (m = m.return));
              }
              (f === m && (f = null),
                (m.sibling.return = m.return),
                (m = m.sibling));
            }
          }
          break;
        case 19:
          (at(t, e), ut(e), r & 4 && f0(e));
          break;
        case 21:
          break;
        default:
          (at(t, e), ut(e));
      }
    }
    function ut(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          e: {
            for (var a = e.return; a !== null; ) {
              if (rc(a)) {
                var r = a;
                break e;
              }
              a = a.return;
            }
            throw Error(D(160));
          }
          switch (r.tag) {
            case 5:
              var i = r.stateNode;
              r.flags & 32 && (Er(i, ""), (r.flags &= -33));
              var s = d0(e);
              vl(e, s, i);
              break;
            case 3:
            case 4:
              var n = r.stateNode.containerInfo,
                o = d0(e);
              Cl(e, o, n);
              break;
            default:
              throw Error(D(161));
          }
        } catch (p) {
          ae(e, e.return, p);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Td(e, t, a) {
      ((A = e), nc(e, t, a));
    }
    function nc(e, t, a) {
      for (var r = (e.mode & 1) !== 0; A !== null; ) {
        var i = A,
          s = i.child;
        if (i.tag === 22 && r) {
          var n = i.memoizedState !== null || Mi;
          if (!n) {
            var o = i.alternate,
              p = (o !== null && o.memoizedState !== null) || we;
            o = Mi;
            var u = we;
            if (((Mi = n), (we = p) && !u))
              for (A = i; A !== null; )
                ((n = A),
                  (p = n.child),
                  n.tag === 22 && n.memoizedState !== null
                    ? y0(i)
                    : p !== null
                      ? ((p.return = n), (A = p))
                      : y0(i));
            for (; s !== null; ) ((A = s), nc(s, t, a), (s = s.sibling));
            ((A = i), (Mi = o), (we = u));
          }
          m0(e, t, a);
        } else
          i.subtreeFlags & 8772 && s !== null
            ? ((s.return = i), (A = s))
            : m0(e, t, a);
      }
    }
    function m0(e) {
      for (; A !== null; ) {
        var t = A;
        if (t.flags & 8772) {
          var a = t.alternate;
          try {
            if (t.flags & 8772)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  we || xs(5, t);
                  break;
                case 1:
                  var r = t.stateNode;
                  if (t.flags & 4 && !we)
                    if (a === null) r.componentDidMount();
                    else {
                      var i =
                        t.elementType === t.type
                          ? a.memoizedProps
                          : rt(t.type, a.memoizedProps);
                      r.componentDidUpdate(
                        i,
                        a.memoizedState,
                        r.__reactInternalSnapshotBeforeUpdate,
                      );
                    }
                  var s = t.updateQueue;
                  s !== null && Qo(t, s, r);
                  break;
                case 3:
                  var n = t.updateQueue;
                  if (n !== null) {
                    if (((a = null), t.child !== null))
                      switch (t.child.tag) {
                        case 5:
                          a = t.child.stateNode;
                          break;
                        case 1:
                          a = t.child.stateNode;
                      }
                    Qo(t, n, a);
                  }
                  break;
                case 5:
                  var o = t.stateNode;
                  if (a === null && t.flags & 4) {
                    a = o;
                    var p = t.memoizedProps;
                    switch (t.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        p.autoFocus && a.focus();
                        break;
                      case "img":
                        p.src && (a.src = p.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (t.memoizedState === null) {
                    var u = t.alternate;
                    if (u !== null) {
                      var f = u.memoizedState;
                      if (f !== null) {
                        var m = f.dehydrated;
                        m !== null && Hr(m);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(D(163));
              }
            we || (t.flags & 512 && gl(t));
          } catch (g) {
            ae(t, t.return, g);
          }
        }
        if (t === e) {
          A = null;
          break;
        }
        if (((a = t.sibling), a !== null)) {
          ((a.return = t.return), (A = a));
          break;
        }
        A = t.return;
      }
    }
    function h0(e) {
      for (; A !== null; ) {
        var t = A;
        if (t === e) {
          A = null;
          break;
        }
        var a = t.sibling;
        if (a !== null) {
          ((a.return = t.return), (A = a));
          break;
        }
        A = t.return;
      }
    }
    function y0(e) {
      for (; A !== null; ) {
        var t = A;
        try {
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              var a = t.return;
              try {
                xs(4, t);
              } catch (p) {
                ae(t, a, p);
              }
              break;
            case 1:
              var r = t.stateNode;
              if (typeof r.componentDidMount == "function") {
                var i = t.return;
                try {
                  r.componentDidMount();
                } catch (p) {
                  ae(t, i, p);
                }
              }
              var s = t.return;
              try {
                gl(t);
              } catch (p) {
                ae(t, s, p);
              }
              break;
            case 5:
              var n = t.return;
              try {
                gl(t);
              } catch (p) {
                ae(t, n, p);
              }
          }
        } catch (p) {
          ae(t, t.return, p);
        }
        if (t === e) {
          A = null;
          break;
        }
        var o = t.sibling;
        if (o !== null) {
          ((o.return = t.return), (A = o));
          break;
        }
        A = t.return;
      }
    }
    var Ld = Math.ceil,
      us = Pt.ReactCurrentDispatcher,
      r1 = Pt.ReactCurrentOwner,
      Ye = Pt.ReactCurrentBatchConfig,
      V = 0,
      fe = null,
      se = null,
      he = 0,
      _e = 0,
      Ga = Jt(0),
      oe = 0,
      Jr = null,
      fa = 0,
      Fs = 0,
      i1 = 0,
      Br = null,
      Pe = null,
      s1 = 0,
      Qa = 1 / 0,
      kt = null,
      ds = !1,
      Rl = null,
      Ut = null,
      Oi = !1,
      Gt = null,
      fs = 0,
      Mr = 0,
      kl = null,
      Vi = -1,
      Ki = 0;
    function Te() {
      return V & 6 ? re() : Vi !== -1 ? Vi : (Vi = re());
    }
    function jt(e) {
      return e.mode & 1
        ? V & 2 && he !== 0
          ? he & -he
          : dd.transition !== null
            ? (Ki === 0 && (Ki = K0()), Ki)
            : ((e = U),
              e !== 0 ||
                ((e = window.event), (e = e === void 0 ? 16 : J0(e.type))),
              e)
        : 1;
    }
    function lt(e, t, a, r) {
      if (50 < Mr) throw ((Mr = 0), (kl = null), Error(D(185)));
      (Qr(e, a, r),
        (!(V & 2) || e !== fe) &&
          (e === fe && (!(V & 2) && (Fs |= a), oe === 4 && It(e, he)),
          Me(e, r),
          a === 1 &&
            V === 0 &&
            !(t.mode & 1) &&
            ((Qa = re() + 500), ks && Qt())));
    }
    function Me(e, t) {
      var a = e.callbackNode;
      m2(e, t);
      var r = qi(e, e === fe ? he : 0);
      if (r === 0)
        (a !== null && xo(a),
          (e.callbackNode = null),
          (e.callbackPriority = 0));
      else if (((t = r & -r), e.callbackPriority !== t)) {
        if ((a != null && xo(a), t === 1))
          (e.tag === 0 ? ud(g0.bind(null, e)) : yp(g0.bind(null, e)),
            ld(function () {
              !(V & 6) && Qt();
            }),
            (a = null));
        else {
          switch (U0(r)) {
            case 1:
              a = Nl;
              break;
            case 4:
              a = W0;
              break;
            case 16:
              a = Yi;
              break;
            case 536870912:
              a = V0;
              break;
            default:
              a = Yi;
          }
          a = mc(a, lc.bind(null, e));
        }
        ((e.callbackPriority = t), (e.callbackNode = a));
      }
    }
    function lc(e, t) {
      if (((Vi = -1), (Ki = 0), V & 6)) throw Error(D(327));
      var a = e.callbackNode;
      if (Ua() && e.callbackNode !== a) return null;
      var r = qi(e, e === fe ? he : 0);
      if (r === 0) return null;
      if (r & 30 || r & e.expiredLanes || t) t = ms(e, r);
      else {
        t = r;
        var i = V;
        V |= 2;
        var s = pc();
        (fe !== e || he !== t) && ((kt = null), (Qa = re() + 500), oa(e, t));
        do
          try {
            Ad();
            break;
          } catch (o) {
            oc(e, o);
          }
        while (!0);
        (Kl(),
          (us.current = s),
          (V = i),
          se !== null ? (t = 0) : ((fe = null), (he = 0), (t = oe)));
      }
      if (t !== 0) {
        if (
          (t === 2 && ((i = $n(e)), i !== 0 && ((r = i), (t = bl(e, i)))),
          t === 1)
        )
          throw ((a = Jr), oa(e, 0), It(e, r), Me(e, re()), a);
        if (t === 6) It(e, r);
        else {
          if (
            ((i = e.current.alternate),
            !(r & 30) &&
              !Pd(i) &&
              ((t = ms(e, r)),
              t === 2 && ((s = $n(e)), s !== 0 && ((r = s), (t = bl(e, s)))),
              t === 1))
          )
            throw ((a = Jr), oa(e, 0), It(e, r), Me(e, re()), a);
          switch (((e.finishedWork = i), (e.finishedLanes = r), t)) {
            case 0:
            case 1:
              throw Error(D(345));
            case 2:
              ia(e, Pe, kt);
              break;
            case 3:
              if (
                (It(e, r),
                (r & 130023424) === r && ((t = s1 + 500 - re()), 10 < t))
              ) {
                if (qi(e, 0) !== 0) break;
                if (((i = e.suspendedLanes), (i & r) !== r)) {
                  (Te(), (e.pingedLanes |= e.suspendedLanes & i));
                  break;
                }
                e.timeoutHandle = al(ia.bind(null, e, Pe, kt), t);
                break;
              }
              ia(e, Pe, kt);
              break;
            case 4:
              if ((It(e, r), (r & 4194240) === r)) break;
              for (t = e.eventTimes, i = -1; 0 < r; ) {
                var n = 31 - nt(r);
                ((s = 1 << n), (n = t[n]), n > i && (i = n), (r &= ~s));
              }
              if (
                ((r = i),
                (r = re() - r),
                (r =
                  (120 > r
                    ? 120
                    : 480 > r
                      ? 480
                      : 1080 > r
                        ? 1080
                        : 1920 > r
                          ? 1920
                          : 3e3 > r
                            ? 3e3
                            : 4320 > r
                              ? 4320
                              : 1960 * Ld(r / 1960)) - r),
                10 < r)
              ) {
                e.timeoutHandle = al(ia.bind(null, e, Pe, kt), r);
                break;
              }
              ia(e, Pe, kt);
              break;
            case 5:
              ia(e, Pe, kt);
              break;
            default:
              throw Error(D(329));
          }
        }
      }
      return (Me(e, re()), e.callbackNode === a ? lc.bind(null, e) : null);
    }
    function bl(e, t) {
      var a = Br;
      return (
        e.current.memoizedState.isDehydrated && (oa(e, t).flags |= 256),
        (e = ms(e, t)),
        e !== 2 && ((t = Pe), (Pe = a), t !== null && wl(t)),
        e
      );
    }
    function wl(e) {
      Pe === null ? (Pe = e) : Pe.push.apply(Pe, e);
    }
    function Pd(e) {
      for (var t = e; ; ) {
        if (t.flags & 16384) {
          var a = t.updateQueue;
          if (a !== null && ((a = a.stores), a !== null))
            for (var r = 0; r < a.length; r++) {
              var i = a[r],
                s = i.getSnapshot;
              i = i.value;
              try {
                if (!ot(s(), i)) return !1;
              } catch {
                return !1;
              }
            }
        }
        if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
          ((a.return = t), (t = a));
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function It(e, t) {
      for (
        t &= ~i1,
          t &= ~Fs,
          e.suspendedLanes |= t,
          e.pingedLanes &= ~t,
          e = e.expirationTimes;
        0 < t;
      ) {
        var a = 31 - nt(t),
          r = 1 << a;
        ((e[a] = -1), (t &= ~r));
      }
    }
    function g0(e) {
      if (V & 6) throw Error(D(327));
      Ua();
      var t = qi(e, 0);
      if (!(t & 1)) return (Me(e, re()), null);
      var a = ms(e, t);
      if (e.tag !== 0 && a === 2) {
        var r = $n(e);
        r !== 0 && ((t = r), (a = bl(e, r)));
      }
      if (a === 1) throw ((a = Jr), oa(e, 0), It(e, t), Me(e, re()), a);
      if (a === 6) throw Error(D(345));
      return (
        (e.finishedWork = e.current.alternate),
        (e.finishedLanes = t),
        ia(e, Pe, kt),
        Me(e, re()),
        null
      );
    }
    function n1(e, t) {
      var a = V;
      V |= 1;
      try {
        return e(t);
      } finally {
        ((V = a), V === 0 && ((Qa = re() + 500), ks && Qt()));
      }
    }
    function ma(e) {
      Gt !== null && Gt.tag === 0 && !(V & 6) && Ua();
      var t = V;
      V |= 1;
      var a = Ye.transition,
        r = U;
      try {
        if (((Ye.transition = null), (U = 1), e)) return e();
      } finally {
        ((U = r), (Ye.transition = a), (V = t), !(V & 6) && Qt());
      }
    }
    function l1() {
      ((_e = Ga.current), J(Ga));
    }
    function oa(e, t) {
      ((e.finishedWork = null), (e.finishedLanes = 0));
      var a = e.timeoutHandle;
      if ((a !== -1 && ((e.timeoutHandle = -1), nd(a)), se !== null))
        for (a = se.return; a !== null; ) {
          var r = a;
          switch ((zl(r), r.tag)) {
            case 1:
              ((r = r.type.childContextTypes), r != null && ts());
              break;
            case 3:
              (qa(), J(Ae), J(xe), ql());
              break;
            case 5:
              Yl(r);
              break;
            case 4:
              qa();
              break;
            case 13:
              J(X);
              break;
            case 19:
              J(X);
              break;
            case 10:
              Ul(r.type._context);
              break;
            case 22:
            case 23:
              l1();
          }
          a = a.return;
        }
      if (
        ((fe = e),
        (se = e = Zt(e.current, null)),
        (he = _e = t),
        (oe = 0),
        (Jr = null),
        (i1 = Fs = fa = 0),
        (Pe = Br = null),
        na !== null)
      ) {
        for (t = 0; t < na.length; t++)
          if (((a = na[t]), (r = a.interleaved), r !== null)) {
            a.interleaved = null;
            var i = r.next,
              s = a.pending;
            if (s !== null) {
              var n = s.next;
              ((s.next = i), (r.next = n));
            }
            a.pending = r;
          }
        na = null;
      }
      return e;
    }
    function oc(e, t) {
      do {
        var a = se;
        try {
          if ((Kl(), (Hi.current = cs), ps)) {
            for (var r = ee.memoizedState; r !== null; ) {
              var i = r.queue;
              (i !== null && (i.pending = null), (r = r.next));
            }
            ps = !1;
          }
          if (
            ((da = 0),
            (de = le = ee = null),
            (Nr = !1),
            ($r = 0),
            (r1.current = null),
            a === null || a.return === null)
          ) {
            ((oe = 1), (Jr = t), (se = null));
            break;
          }
          e: {
            var s = e,
              n = a.return,
              o = a,
              p = t;
            if (
              ((t = he),
              (o.flags |= 32768),
              p !== null && typeof p == "object" && typeof p.then == "function")
            ) {
              var u = p,
                f = o,
                m = f.tag;
              if (!(f.mode & 1) && (m === 0 || m === 11 || m === 15)) {
                var g = f.alternate;
                g
                  ? ((f.updateQueue = g.updateQueue),
                    (f.memoizedState = g.memoizedState),
                    (f.lanes = g.lanes))
                  : ((f.updateQueue = null), (f.memoizedState = null));
              }
              var C = i0(n);
              if (C !== null) {
                ((C.flags &= -257),
                  s0(C, n, o, s, t),
                  C.mode & 1 && r0(s, u, t),
                  (t = C),
                  (p = u));
                var b = t.updateQueue;
                if (b === null) {
                  var w = new Set();
                  (w.add(p), (t.updateQueue = w));
                } else b.add(p);
                break e;
              } else {
                if (!(t & 1)) {
                  (r0(s, u, t), o1());
                  break e;
                }
                p = Error(D(426));
              }
            } else if (Q && o.mode & 1) {
              var T = i0(n);
              if (T !== null) {
                (!(T.flags & 65536) && (T.flags |= 256),
                  s0(T, n, o, s, t),
                  Wl(Ja(p, o)));
                break e;
              }
            }
            ((s = p = Ja(p, o)),
              oe !== 4 && (oe = 2),
              Br === null ? (Br = [s]) : Br.push(s),
              (s = n));
            do {
              switch (s.tag) {
                case 3:
                  ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
                  var h = Up(s, p, t);
                  Jo(s, h);
                  break e;
                case 1:
                  o = p;
                  var d = s.type,
                    y = s.stateNode;
                  if (
                    !(s.flags & 128) &&
                    (typeof d.getDerivedStateFromError == "function" ||
                      (y !== null &&
                        typeof y.componentDidCatch == "function" &&
                        (Ut === null || !Ut.has(y))))
                  ) {
                    ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
                    var v = jp(s, o, t);
                    Jo(s, v);
                    break e;
                  }
              }
              s = s.return;
            } while (s !== null);
          }
          uc(a);
        } catch (F) {
          ((t = F), se === a && a !== null && (se = a = a.return));
          continue;
        }
        break;
      } while (!0);
    }
    function pc() {
      var e = us.current;
      return ((us.current = cs), e === null ? cs : e);
    }
    function o1() {
      ((oe === 0 || oe === 3 || oe === 2) && (oe = 4),
        fe === null || (!(fa & 268435455) && !(Fs & 268435455)) || It(fe, he));
    }
    function ms(e, t) {
      var a = V;
      V |= 2;
      var r = pc();
      (fe !== e || he !== t) && ((kt = null), oa(e, t));
      do
        try {
          Nd();
          break;
        } catch (i) {
          oc(e, i);
        }
      while (!0);
      if ((Kl(), (V = a), (us.current = r), se !== null)) throw Error(D(261));
      return ((fe = null), (he = 0), oe);
    }
    function Nd() {
      for (; se !== null; ) cc(se);
    }
    function Ad() {
      for (; se !== null && !s2(); ) cc(se);
    }
    function cc(e) {
      var t = fc(e.alternate, e, _e);
      ((e.memoizedProps = e.pendingProps),
        t === null ? uc(e) : (se = t),
        (r1.current = null));
    }
    function uc(e) {
      var t = e;
      do {
        var a = t.alternate;
        if (((e = t.return), t.flags & 32768)) {
          if (((a = Fd(a, t)), a !== null)) {
            ((a.flags &= 32767), (se = a));
            return;
          }
          if (e !== null)
            ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
          else {
            ((oe = 6), (se = null));
            return;
          }
        } else if (((a = xd(a, t, _e)), a !== null)) {
          se = a;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          se = t;
          return;
        }
        se = t = e;
      } while (t !== null);
      oe === 0 && (oe = 5);
    }
    function ia(e, t, a) {
      var r = U,
        i = Ye.transition;
      try {
        ((Ye.transition = null), (U = 1), Bd(e, t, a, r));
      } finally {
        ((Ye.transition = i), (U = r));
      }
      return null;
    }
    function Bd(e, t, a, r) {
      do Ua();
      while (Gt !== null);
      if (V & 6) throw Error(D(327));
      a = e.finishedWork;
      var i = e.finishedLanes;
      if (a === null) return null;
      if (((e.finishedWork = null), (e.finishedLanes = 0), a === e.current))
        throw Error(D(177));
      ((e.callbackNode = null), (e.callbackPriority = 0));
      var s = a.lanes | a.childLanes;
      if (
        (h2(e, s),
        e === fe && ((se = fe = null), (he = 0)),
        (!(a.subtreeFlags & 2064) && !(a.flags & 2064)) ||
          Oi ||
          ((Oi = !0),
          mc(Yi, function () {
            return (Ua(), null);
          })),
        (s = (a.flags & 15990) !== 0),
        a.subtreeFlags & 15990 || s)
      ) {
        ((s = Ye.transition), (Ye.transition = null));
        var n = U;
        U = 1;
        var o = V;
        ((V |= 4),
          (r1.current = null),
          Dd(e, a),
          sc(a, e),
          td(el),
          (Ji = !!Xn),
          (el = Xn = null),
          (e.current = a),
          Td(a, e, i),
          n2(),
          (V = o),
          (U = n),
          (Ye.transition = s));
      } else e.current = a;
      if (
        (Oi && ((Oi = !1), (Gt = e), (fs = i)),
        (s = e.pendingLanes),
        s === 0 && (Ut = null),
        p2(a.stateNode, r),
        Me(e, re()),
        t !== null)
      )
        for (r = e.onRecoverableError, a = 0; a < t.length; a++)
          ((i = t[a]),
            r(i.value, { componentStack: i.stack, digest: i.digest }));
      if (ds) throw ((ds = !1), (e = Rl), (Rl = null), e);
      return (
        fs & 1 && e.tag !== 0 && Ua(),
        (s = e.pendingLanes),
        s & 1 ? (e === kl ? Mr++ : ((Mr = 0), (kl = e))) : (Mr = 0),
        Qt(),
        null
      );
    }
    function Ua() {
      if (Gt !== null) {
        var e = U0(fs),
          t = Ye.transition,
          a = U;
        try {
          if (((Ye.transition = null), (U = 16 > e ? 16 : e), Gt === null))
            var r = !1;
          else {
            if (((e = Gt), (Gt = null), (fs = 0), V & 6)) throw Error(D(331));
            var i = V;
            for (V |= 4, A = e.current; A !== null; ) {
              var s = A,
                n = s.child;
              if (A.flags & 16) {
                var o = s.deletions;
                if (o !== null) {
                  for (var p = 0; p < o.length; p++) {
                    var u = o[p];
                    for (A = u; A !== null; ) {
                      var f = A;
                      switch (f.tag) {
                        case 0:
                        case 11:
                        case 15:
                          Ar(8, f, s);
                      }
                      var m = f.child;
                      if (m !== null) ((m.return = f), (A = m));
                      else
                        for (; A !== null; ) {
                          f = A;
                          var g = f.sibling,
                            C = f.return;
                          if ((ac(f), f === u)) {
                            A = null;
                            break;
                          }
                          if (g !== null) {
                            ((g.return = C), (A = g));
                            break;
                          }
                          A = C;
                        }
                    }
                  }
                  var b = s.alternate;
                  if (b !== null) {
                    var w = b.child;
                    if (w !== null) {
                      b.child = null;
                      do {
                        var T = w.sibling;
                        ((w.sibling = null), (w = T));
                      } while (w !== null);
                    }
                  }
                  A = s;
                }
              }
              if (s.subtreeFlags & 2064 && n !== null)
                ((n.return = s), (A = n));
              else
                e: for (; A !== null; ) {
                  if (((s = A), s.flags & 2048))
                    switch (s.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ar(9, s, s.return);
                    }
                  var h = s.sibling;
                  if (h !== null) {
                    ((h.return = s.return), (A = h));
                    break e;
                  }
                  A = s.return;
                }
            }
            var d = e.current;
            for (A = d; A !== null; ) {
              n = A;
              var y = n.child;
              if (n.subtreeFlags & 2064 && y !== null)
                ((y.return = n), (A = y));
              else
                e: for (n = d; A !== null; ) {
                  if (((o = A), o.flags & 2048))
                    try {
                      switch (o.tag) {
                        case 0:
                        case 11:
                        case 15:
                          xs(9, o);
                      }
                    } catch (F) {
                      ae(o, o.return, F);
                    }
                  if (o === n) {
                    A = null;
                    break e;
                  }
                  var v = o.sibling;
                  if (v !== null) {
                    ((v.return = o.return), (A = v));
                    break e;
                  }
                  A = o.return;
                }
            }
            if (
              ((V = i),
              Qt(),
              mt && typeof mt.onPostCommitFiberRoot == "function")
            )
              try {
                mt.onPostCommitFiberRoot(ys, e);
              } catch {}
            r = !0;
          }
          return r;
        } finally {
          ((U = a), (Ye.transition = t));
        }
      }
      return !1;
    }
    function C0(e, t, a) {
      ((t = Ja(a, t)),
        (t = Up(e, t, 1)),
        (e = Kt(e, t, 1)),
        (t = Te()),
        e !== null && (Qr(e, 1, t), Me(e, t)));
    }
    function ae(e, t, a) {
      if (e.tag === 3) C0(e, e, a);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            C0(t, e, a);
            break;
          } else if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == "function" ||
              (typeof r.componentDidCatch == "function" &&
                (Ut === null || !Ut.has(r)))
            ) {
              ((e = Ja(a, e)),
                (e = jp(t, e, 1)),
                (t = Kt(t, e, 1)),
                (e = Te()),
                t !== null && (Qr(t, 1, e), Me(t, e)));
              break;
            }
          }
          t = t.return;
        }
    }
    function Md(e, t, a) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (t = Te()),
        (e.pingedLanes |= e.suspendedLanes & a),
        fe === e &&
          (he & a) === a &&
          (oe === 4 || (oe === 3 && (he & 130023424) === he && 500 > re() - s1)
            ? oa(e, 0)
            : (i1 |= a)),
        Me(e, t));
    }
    function dc(e, t) {
      t === 0 &&
        (e.mode & 1
          ? ((t = ki), (ki <<= 1), !(ki & 130023424) && (ki = 4194304))
          : (t = 1));
      var a = Te();
      ((e = Tt(e, t)), e !== null && (Qr(e, t, a), Me(e, a)));
    }
    function Od(e) {
      var t = e.memoizedState,
        a = 0;
      (t !== null && (a = t.retryLane), dc(e, a));
    }
    function Ed(e, t) {
      var a = 0;
      switch (e.tag) {
        case 13:
          var r = e.stateNode,
            i = e.memoizedState;
          i !== null && (a = i.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        default:
          throw Error(D(314));
      }
      (r !== null && r.delete(t), dc(e, a));
    }
    var fc;
    fc = function (e, t, a) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Ae.current) Ne = !0;
        else {
          if (!(e.lanes & a) && !(t.flags & 128))
            return ((Ne = !1), wd(e, t, a));
          Ne = !!(e.flags & 131072);
        }
      else ((Ne = !1), Q && t.flags & 1048576 && gp(t, is, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 2:
          var r = t.type;
          (Wi(e, t), (e = t.pendingProps));
          var i = Za(t, xe.current);
          (Ka(t, a), (i = Ql(null, t, r, e, i, a)));
          var s = Xl();
          return (
            (t.flags |= 1),
            typeof i == "object" &&
            i !== null &&
            typeof i.render == "function" &&
            i.$$typeof === void 0
              ? ((t.tag = 1),
                (t.memoizedState = null),
                (t.updateQueue = null),
                Be(r) ? ((s = !0), as(t)) : (s = !1),
                (t.memoizedState =
                  i.state !== null && i.state !== void 0 ? i.state : null),
                Zl(t),
                (i.updater = ws),
                (t.stateNode = i),
                (i._reactInternals = t),
                pl(t, r, e, a),
                (t = dl(null, t, r, !0, s, a)))
              : ((t.tag = 0),
                Q && s && Hl(t),
                De(null, t, i, a),
                (t = t.child)),
            t
          );
        case 16:
          r = t.elementType;
          e: {
            switch (
              (Wi(e, t),
              (e = t.pendingProps),
              (i = r._init),
              (r = i(r._payload)),
              (t.type = r),
              (i = t.tag = _d(r)),
              (e = rt(r, e)),
              i)
            ) {
              case 0:
                t = ul(null, t, r, e, a);
                break e;
              case 1:
                t = o0(null, t, r, e, a);
                break e;
              case 11:
                t = n0(null, t, r, e, a);
                break e;
              case 14:
                t = l0(null, t, r, rt(r.type, e), a);
                break e;
            }
            throw Error(D(306, r, ""));
          }
          return t;
        case 0:
          return (
            (r = t.type),
            (i = t.pendingProps),
            (i = t.elementType === r ? i : rt(r, i)),
            ul(e, t, r, i, a)
          );
        case 1:
          return (
            (r = t.type),
            (i = t.pendingProps),
            (i = t.elementType === r ? i : rt(r, i)),
            o0(e, t, r, i, a)
          );
        case 3:
          e: {
            if ((qp(t), e === null)) throw Error(D(387));
            ((r = t.pendingProps),
              (s = t.memoizedState),
              (i = s.element),
              wp(e, t),
              ls(t, r, null, a));
            var n = t.memoizedState;
            if (((r = n.element), s.isDehydrated))
              if (
                ((s = {
                  element: r,
                  isDehydrated: !1,
                  cache: n.cache,
                  pendingSuspenseBoundaries: n.pendingSuspenseBoundaries,
                  transitions: n.transitions,
                }),
                (t.updateQueue.baseState = s),
                (t.memoizedState = s),
                t.flags & 256)
              ) {
                ((i = Ja(Error(D(423)), t)), (t = p0(e, t, r, a, i)));
                break e;
              } else if (r !== i) {
                ((i = Ja(Error(D(424)), t)), (t = p0(e, t, r, a, i)));
                break e;
              } else
                for (
                  Ge = Vt(t.stateNode.containerInfo.firstChild),
                    He = t,
                    Q = !0,
                    st = null,
                    a = kp(t, null, r, a),
                    t.child = a;
                  a;
                )
                  ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
            else {
              if (($a(), r === i)) {
                t = Lt(e, t, a);
                break e;
              }
              De(e, t, r, a);
            }
            t = t.child;
          }
          return t;
        case 5:
          return (
            xp(t),
            e === null && nl(t),
            (r = t.type),
            (i = t.pendingProps),
            (s = e !== null ? e.memoizedProps : null),
            (n = i.children),
            tl(r, i) ? (n = null) : s !== null && tl(r, s) && (t.flags |= 32),
            Yp(e, t),
            De(e, t, n, a),
            t.child
          );
        case 6:
          return (e === null && nl(t), null);
        case 13:
          return Jp(e, t, a);
        case 4:
          return (
            $l(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = Ya(t, null, r, a)) : De(e, t, r, a),
            t.child
          );
        case 11:
          return (
            (r = t.type),
            (i = t.pendingProps),
            (i = t.elementType === r ? i : rt(r, i)),
            n0(e, t, r, i, a)
          );
        case 7:
          return (De(e, t, t.pendingProps, a), t.child);
        case 8:
          return (De(e, t, t.pendingProps.children, a), t.child);
        case 12:
          return (De(e, t, t.pendingProps.children, a), t.child);
        case 10:
          e: {
            if (
              ((r = t.type._context),
              (i = t.pendingProps),
              (s = t.memoizedProps),
              (n = i.value),
              $(ss, r._currentValue),
              (r._currentValue = n),
              s !== null)
            )
              if (ot(s.value, n)) {
                if (s.children === i.children && !Ae.current) {
                  t = Lt(e, t, a);
                  break e;
                }
              } else
                for (s = t.child, s !== null && (s.return = t); s !== null; ) {
                  var o = s.dependencies;
                  if (o !== null) {
                    n = s.child;
                    for (var p = o.firstContext; p !== null; ) {
                      if (p.context === r) {
                        if (s.tag === 1) {
                          ((p = Ft(-1, a & -a)), (p.tag = 2));
                          var u = s.updateQueue;
                          if (u !== null) {
                            u = u.shared;
                            var f = u.pending;
                            (f === null
                              ? (p.next = p)
                              : ((p.next = f.next), (f.next = p)),
                              (u.pending = p));
                          }
                        }
                        ((s.lanes |= a),
                          (p = s.alternate),
                          p !== null && (p.lanes |= a),
                          ll(s.return, a, t),
                          (o.lanes |= a));
                        break;
                      }
                      p = p.next;
                    }
                  } else if (s.tag === 10)
                    n = s.type === t.type ? null : s.child;
                  else if (s.tag === 18) {
                    if (((n = s.return), n === null)) throw Error(D(341));
                    ((n.lanes |= a),
                      (o = n.alternate),
                      o !== null && (o.lanes |= a),
                      ll(n, a, t),
                      (n = s.sibling));
                  } else n = s.child;
                  if (n !== null) n.return = s;
                  else
                    for (n = s; n !== null; ) {
                      if (n === t) {
                        n = null;
                        break;
                      }
                      if (((s = n.sibling), s !== null)) {
                        ((s.return = n.return), (n = s));
                        break;
                      }
                      n = n.return;
                    }
                  s = n;
                }
            (De(e, t, i.children, a), (t = t.child));
          }
          return t;
        case 9:
          return (
            (i = t.type),
            (r = t.pendingProps.children),
            Ka(t, a),
            (i = qe(i)),
            (r = r(i)),
            (t.flags |= 1),
            De(e, t, r, a),
            t.child
          );
        case 14:
          return (
            (r = t.type),
            (i = rt(r, t.pendingProps)),
            (i = rt(r.type, i)),
            l0(e, t, r, i, a)
          );
        case 15:
          return Zp(e, t, t.type, t.pendingProps, a);
        case 17:
          return (
            (r = t.type),
            (i = t.pendingProps),
            (i = t.elementType === r ? i : rt(r, i)),
            Wi(e, t),
            (t.tag = 1),
            Be(r) ? ((e = !0), as(t)) : (e = !1),
            Ka(t, a),
            Kp(t, r, i),
            pl(t, r, i, a),
            dl(null, t, r, !0, e, a)
          );
        case 19:
          return Qp(e, t, a);
        case 22:
          return $p(e, t, a);
      }
      throw Error(D(156, t.tag));
    };
    function mc(e, t) {
      return z0(e, t);
    }
    function Id(e, t, a, r) {
      ((this.tag = e),
        (this.key = a),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function $e(e, t, a, r) {
      return new Id(e, t, a, r);
    }
    function p1(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function _d(e) {
      if (typeof e == "function") return p1(e) ? 1 : 0;
      if (e != null) {
        if (((e = e.$$typeof), e === Tl)) return 11;
        if (e === Ll) return 14;
      }
      return 2;
    }
    function Zt(e, t) {
      var a = e.alternate;
      return (
        a === null
          ? ((a = $e(e.tag, t, e.key, e.mode)),
            (a.elementType = e.elementType),
            (a.type = e.type),
            (a.stateNode = e.stateNode),
            (a.alternate = e),
            (e.alternate = a))
          : ((a.pendingProps = t),
            (a.type = e.type),
            (a.flags = 0),
            (a.subtreeFlags = 0),
            (a.deletions = null)),
        (a.flags = e.flags & 14680064),
        (a.childLanes = e.childLanes),
        (a.lanes = e.lanes),
        (a.child = e.child),
        (a.memoizedProps = e.memoizedProps),
        (a.memoizedState = e.memoizedState),
        (a.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (a.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (a.sibling = e.sibling),
        (a.index = e.index),
        (a.ref = e.ref),
        a
      );
    }
    function Ui(e, t, a, r, i, s) {
      var n = 2;
      if (((r = e), typeof e == "function")) p1(e) && (n = 1);
      else if (typeof e == "string") n = 5;
      else
        e: switch (e) {
          case La:
            return pa(a.children, i, s, t);
          case Dl:
            ((n = 8), (i |= 8));
            break;
          case Bn:
            return (
              (e = $e(12, a, t, i | 2)),
              (e.elementType = Bn),
              (e.lanes = s),
              e
            );
          case Mn:
            return (
              (e = $e(13, a, t, i)),
              (e.elementType = Mn),
              (e.lanes = s),
              e
            );
          case On:
            return (
              (e = $e(19, a, t, i)),
              (e.elementType = On),
              (e.lanes = s),
              e
            );
          case x0:
            return Ss(a, i, s, t);
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case b0:
                  n = 10;
                  break e;
                case w0:
                  n = 9;
                  break e;
                case Tl:
                  n = 11;
                  break e;
                case Ll:
                  n = 14;
                  break e;
                case Mt:
                  ((n = 16), (r = null));
                  break e;
              }
            throw Error(D(130, e == null ? e : typeof e, ""));
        }
      return (
        (t = $e(n, a, t, i)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = s),
        t
      );
    }
    function pa(e, t, a, r) {
      return ((e = $e(7, e, r, t)), (e.lanes = a), e);
    }
    function Ss(e, t, a, r) {
      return (
        (e = $e(22, e, r, t)),
        (e.elementType = x0),
        (e.lanes = a),
        (e.stateNode = { isHidden: !1 }),
        e
      );
    }
    function Pn(e, t, a) {
      return ((e = $e(6, e, null, t)), (e.lanes = a), e);
    }
    function Nn(e, t, a) {
      return (
        (t = $e(4, e.children !== null ? e.children : [], e.key, t)),
        (t.lanes = a),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    function Gd(e, t, a, r, i) {
      ((this.tag = t),
        (this.containerInfo = e),
        (this.finishedWork =
          this.pingCache =
          this.current =
          this.pendingChildren =
            null),
        (this.timeoutHandle = -1),
        (this.callbackNode = this.pendingContext = this.context = null),
        (this.callbackPriority = 0),
        (this.eventTimes = mn(0)),
        (this.expirationTimes = mn(-1)),
        (this.entangledLanes =
          this.finishedLanes =
          this.mutableReadLanes =
          this.expiredLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = mn(0)),
        (this.identifierPrefix = r),
        (this.onRecoverableError = i),
        (this.mutableSourceEagerHydrationData = null));
    }
    function c1(e, t, a, r, i, s, n, o, p) {
      return (
        (e = new Gd(e, t, a, o, p)),
        t === 1 ? ((t = 1), s === !0 && (t |= 8)) : (t = 0),
        (s = $e(3, null, null, t)),
        (e.current = s),
        (s.stateNode = e),
        (s.memoizedState = {
          element: r,
          isDehydrated: a,
          cache: null,
          transitions: null,
          pendingSuspenseBoundaries: null,
        }),
        Zl(s),
        e
      );
    }
    function Hd(e, t, a) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: Ta,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: a,
      };
    }
    function hc(e) {
      if (!e) return Yt;
      e = e._reactInternals;
      e: {
        if (ya(e) !== e || e.tag !== 1) throw Error(D(170));
        var t = e;
        do {
          switch (t.tag) {
            case 3:
              t = t.stateNode.context;
              break e;
            case 1:
              if (Be(t.type)) {
                t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                break e;
              }
          }
          t = t.return;
        } while (t !== null);
        throw Error(D(171));
      }
      if (e.tag === 1) {
        var a = e.type;
        if (Be(a)) return hp(e, a, t);
      }
      return t;
    }
    function yc(e, t, a, r, i, s, n, o, p) {
      return (
        (e = c1(a, r, !0, e, i, s, n, o, p)),
        (e.context = hc(null)),
        (a = e.current),
        (r = Te()),
        (i = jt(a)),
        (s = Ft(r, i)),
        (s.callback = t != null ? t : null),
        Kt(a, s, i),
        (e.current.lanes = i),
        Qr(e, i, r),
        Me(e, r),
        e
      );
    }
    function Ds(e, t, a, r) {
      var i = t.current,
        s = Te(),
        n = jt(i);
      return (
        (a = hc(a)),
        t.context === null ? (t.context = a) : (t.pendingContext = a),
        (t = Ft(s, n)),
        (t.payload = { element: e }),
        (r = r === void 0 ? null : r),
        r !== null && (t.callback = r),
        (e = Kt(i, t, n)),
        e !== null && (lt(e, i, n, s), Gi(e, i, n)),
        n
      );
    }
    function hs(e) {
      if (((e = e.current), !e.child)) return null;
      switch (e.child.tag) {
        case 5:
          return e.child.stateNode;
        default:
          return e.child.stateNode;
      }
    }
    function v0(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var a = e.retryLane;
        e.retryLane = a !== 0 && a < t ? a : t;
      }
    }
    function u1(e, t) {
      (v0(e, t), (e = e.alternate) && v0(e, t));
    }
    function zd() {
      return null;
    }
    var gc =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            console.error(e);
          };
    function d1(e) {
      this._internalRoot = e;
    }
    Ts.prototype.render = d1.prototype.render = function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(D(409));
      Ds(e, t, null, null);
    };
    Ts.prototype.unmount = d1.prototype.unmount = function () {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        (ma(function () {
          Ds(null, e, null, null);
        }),
          (t[Dt] = null));
      }
    };
    function Ts(e) {
      this._internalRoot = e;
    }
    Ts.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = $0();
        e = { blockedOn: null, target: e, priority: t };
        for (var a = 0; a < Et.length && t !== 0 && t < Et[a].priority; a++);
        (Et.splice(a, 0, e), a === 0 && q0(e));
      }
    };
    function f1(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function Ls(e) {
      return !(
        !e ||
        (e.nodeType !== 1 &&
          e.nodeType !== 9 &&
          e.nodeType !== 11 &&
          (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
      );
    }
    function R0() {}
    function Wd(e, t, a, r, i) {
      if (i) {
        if (typeof r == "function") {
          var s = r;
          r = function () {
            var u = hs(n);
            s.call(u);
          };
        }
        var n = yc(t, r, e, 0, null, !1, !1, "", R0);
        return (
          (e._reactRootContainer = n),
          (e[Dt] = n.current),
          Vr(e.nodeType === 8 ? e.parentNode : e),
          ma(),
          n
        );
      }
      for (; (i = e.lastChild); ) e.removeChild(i);
      if (typeof r == "function") {
        var o = r;
        r = function () {
          var u = hs(p);
          o.call(u);
        };
      }
      var p = c1(e, 0, !1, null, null, !1, !1, "", R0);
      return (
        (e._reactRootContainer = p),
        (e[Dt] = p.current),
        Vr(e.nodeType === 8 ? e.parentNode : e),
        ma(function () {
          Ds(t, p, a, r);
        }),
        p
      );
    }
    function Ps(e, t, a, r, i) {
      var s = a._reactRootContainer;
      if (s) {
        var n = s;
        if (typeof i == "function") {
          var o = i;
          i = function () {
            var p = hs(n);
            o.call(p);
          };
        }
        Ds(t, n, e, i);
      } else n = Wd(a, t, e, i, r);
      return hs(n);
    }
    j0 = function (e) {
      switch (e.tag) {
        case 3:
          var t = e.stateNode;
          if (t.current.memoizedState.isDehydrated) {
            var a = xr(t.pendingLanes);
            a !== 0 &&
              (Al(t, a | 1),
              Me(t, re()),
              !(V & 6) && ((Qa = re() + 500), Qt()));
          }
          break;
        case 13:
          (ma(function () {
            var r = Tt(e, 1);
            if (r !== null) {
              var i = Te();
              lt(r, e, 1, i);
            }
          }),
            u1(e, 1));
      }
    };
    Bl = function (e) {
      if (e.tag === 13) {
        var t = Tt(e, 134217728);
        if (t !== null) {
          var a = Te();
          lt(t, e, 134217728, a);
        }
        u1(e, 134217728);
      }
    };
    Z0 = function (e) {
      if (e.tag === 13) {
        var t = jt(e),
          a = Tt(e, t);
        if (a !== null) {
          var r = Te();
          lt(a, e, t, r);
        }
        u1(e, t);
      }
    };
    $0 = function () {
      return U;
    };
    Y0 = function (e, t) {
      var a = U;
      try {
        return ((U = e), t());
      } finally {
        U = a;
      }
    };
    Un = function (e, t, a) {
      switch (t) {
        case "input":
          if ((_n(e, a), (t = a.name), a.type === "radio" && t != null)) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
              ),
                t = 0;
              t < a.length;
              t++
            ) {
              var r = a[t];
              if (r !== e && r.form === e.form) {
                var i = Rs(r);
                if (!i) throw Error(D(90));
                (S0(r), _n(r, i));
              }
            }
          }
          break;
        case "textarea":
          T0(e, a);
          break;
        case "select":
          ((t = a.value), t != null && Ha(e, !!a.multiple, t, !1));
      }
    };
    O0 = n1;
    E0 = ma;
    var Vd = { usingClientEntryPoint: !1, Events: [ei, Ba, Rs, B0, M0, n1] },
      Rr = {
        findFiberByHostInstance: sa,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom",
      },
      Kd = {
        bundleType: Rr.bundleType,
        version: Rr.version,
        rendererPackageName: Rr.rendererPackageName,
        rendererConfig: Rr.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: Pt.ReactCurrentDispatcher,
        findHostInstanceByFiber: function (e) {
          return ((e = G0(e)), e === null ? null : e.stateNode);
        },
        findFiberByHostInstance: Rr.findFiberByHostInstance || zd,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
      };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ != "undefined" &&
      ((kr = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !kr.isDisabled && kr.supportsFiber)
    )
      try {
        ((ys = kr.inject(Kd)), (mt = kr));
      } catch {}
    var kr;
    Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Vd;
    Ve.createPortal = function (e, t) {
      var a =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!f1(t)) throw Error(D(200));
      return Hd(e, t, null, a);
    };
    Ve.createRoot = function (e, t) {
      if (!f1(e)) throw Error(D(299));
      var a = !1,
        r = "",
        i = gc;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
        (t = c1(e, 1, !1, null, null, a, !1, r, i)),
        (e[Dt] = t.current),
        Vr(e.nodeType === 8 ? e.parentNode : e),
        new d1(t)
      );
    };
    Ve.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(D(188))
          : ((e = Object.keys(e).join(",")), Error(D(268, e)));
      return ((e = G0(t)), (e = e === null ? null : e.stateNode), e);
    };
    Ve.flushSync = function (e) {
      return ma(e);
    };
    Ve.hydrate = function (e, t, a) {
      if (!Ls(t)) throw Error(D(200));
      return Ps(null, e, t, !0, a);
    };
    Ve.hydrateRoot = function (e, t, a) {
      if (!f1(e)) throw Error(D(405));
      var r = (a != null && a.hydratedSources) || null,
        i = !1,
        s = "",
        n = gc;
      if (
        (a != null &&
          (a.unstable_strictMode === !0 && (i = !0),
          a.identifierPrefix !== void 0 && (s = a.identifierPrefix),
          a.onRecoverableError !== void 0 && (n = a.onRecoverableError)),
        (t = yc(t, null, e, 1, a != null ? a : null, i, !1, s, n)),
        (e[Dt] = t.current),
        Vr(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          ((a = r[e]),
            (i = a._getVersion),
            (i = i(a._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [a, i])
              : t.mutableSourceEagerHydrationData.push(a, i));
      return new Ts(t);
    };
    Ve.render = function (e, t, a) {
      if (!Ls(t)) throw Error(D(200));
      return Ps(null, e, t, !1, a);
    };
    Ve.unmountComponentAtNode = function (e) {
      if (!Ls(e)) throw Error(D(40));
      return e._reactRootContainer
        ? (ma(function () {
            Ps(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[Dt] = null));
            });
          }),
          !0)
        : !1;
    };
    Ve.unstable_batchedUpdates = n1;
    Ve.unstable_renderSubtreeIntoContainer = function (e, t, a, r) {
      if (!Ls(a)) throw Error(D(200));
      if (e == null || e._reactInternals === void 0) throw Error(D(38));
      return Ps(e, t, a, !1, r);
    };
    Ve.version = "18.3.1-next-f1338f8080-20240426";
  });
  var kc = ta((O3, Rc) => {
    "use strict";
    function vc() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ == "undefined" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(vc);
        } catch (e) {
          console.error(e);
        }
    }
    (vc(), (Rc.exports = Cc()));
  });
  var wc = ta((m1) => {
    "use strict";
    var bc = kc();
    ((m1.createRoot = bc.createRoot), (m1.hydrateRoot = bc.hydrateRoot));
    var E3;
  });
  var vu = oi(cr()),
    Ru = oi(wc());
  var l = oi(cr());
  var h1 = {
    meta: {
      module: "GDC Back Office - Order History",
      prdTitle: "Order History - Product Requirement (GDC)",
      prdVersionImplemented: "v1.0",
      prdVersionDate: "2026-10-21",
      prdPageLastUpdated: "2026-11-04",
      baselineNote:
        "Version table not bumped since v1.0; baseline = pasted text with page date 2026-11-04 (TRK-047).",
      queryLimitDoc: {
        title: "Data Availability and Query Limit",
        version: "V1.41",
        date: "2026-11-02",
      },
      generated: "2026-11-24",
      scopeValues: {
        main: "built in the main flow",
        stub: "labelled stub in the prototype",
        policy: "documented only (back-end or policy, nothing to build)",
        excluded: "not applicable to GDC (LCBO-only, Phase 1 only)",
      },
      layerValues: {
        ui: "component kit / layout",
        state: "state machine",
        api: "mock API",
        cfg: "requirements config / scenario data",
      },
      widthRules: [
        "Financial data (decimal-places setting applies): dynamic width, LCBO range min 180 / max 228 px (to verify)",
        "Comments/remarks and other attributes with long text: dynamic width (TC, 2026-11-24). In GDC Order History: Game result and Video ID / Room Number (my reading)",
        "All other data values: fixed width",
      ],
      changeRule:
        "Tracker row -> PM decision (Agreed) -> PRD updated -> prototype follows. No PRD version bump, no prototype change.",
      configHash: "9b2933df2102",
    },
    filters: [
      {
        name: "PID",
        availability: "always",
        category: "PID",
        mandatory: !0,
        shownByDefault: !0,
      },
      {
        name: "Date & Time",
        availability: "always",
        category: "Date & Time",
        mandatory: !0,
        shownByDefault: !0,
      },
      {
        name: "Game Category",
        availability: "always",
        category: "Game",
        mandatory: !0,
        shownByDefault: !0,
      },
      {
        name: "Game Type",
        availability: "always",
        category: "Game",
        mandatory: !1,
        shownByDefault: !0,
      },
      {
        name: "Device",
        availability: "category includes Live, Slots or Yoplay",
        category: "Game",
        mandatory: !1,
        shownByDefault: !1,
      },
      {
        name: "Currency",
        availability: "category includes Live, Slots or Yoplay",
        category: "Order",
        mandatory: !1,
        shownByDefault: !1,
      },
      {
        name: "Status",
        availability: "category includes Live, Slots or Yoplay",
        category: "Order",
        mandatory: !1,
        shownByDefault: !1,
      },
      {
        name: "Order ID",
        availability: "always",
        category: "Search",
        mandatory: !1,
        shownByDefault: !0,
      },
      {
        name: "Player Name",
        availability: "always",
        category: "Search",
        mandatory: !1,
        shownByDefault: !0,
      },
      {
        name: "Round ID",
        availability: "category includes Live, Slots or Yoplay",
        category: "Search",
        mandatory: !1,
        shownByDefault: !1,
      },
      {
        name: "Betting IP",
        availability: "category includes Live, Slots or Yoplay",
        category: "Search",
        mandatory: !1,
        shownByDefault: !1,
      },
      {
        name: "Main Bill No.",
        availability: "category includes Slots",
        category: "Search",
        mandatory: !1,
        shownByDefault: !1,
      },
      {
        name: "Scene ID",
        availability: "category only includes Fish Hunter and/or Ocean Hunter",
        category: "Search",
        mandatory: !1,
        shownByDefault: !1,
      },
      {
        name: "YOPLAY Data Category",
        availability: "category includes Yoplay",
        category: "Game - Yoplay",
        mandatory: !1,
        shownByDefault: !1,
      },
      {
        name: "Apply Prod Stat time range",
        availability: "category includes Yoplay (marked TBC)",
        category: "Game - Yoplay",
        mandatory: !1,
        shownByDefault: !1,
      },
      {
        name: "Slot type",
        availability: "category includes Slots (marked TBC)",
        category: "Game - Slot",
        mandatory: !1,
        shownByDefault: !1,
      },
    ],
    tables: {
      mainA: {
        title: "Main table, Case A (Live / Slots / Yoplay)",
        columns: [
          {
            key: "billTime",
            label: "Bill Time",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !0,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !0,
            fallback: "1st: descending",
            description: "Betting time of the order (= end time for FH/OH)",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "settleTime",
            label: "Settle time",
            oldLabel: null,
            level: "Secondary",
            width: "Fixed",
            freeze: !0,
            pairedWith: "billTime",
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Settle time of the order (= end time for FH/OH)",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "orderId",
            label: "Order ID",
            oldLabel: "Bill no.",
            level: "Primary",
            width: "Fixed",
            freeze: !0,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: "2nd: ascending",
            description: "Unique identifier of the order record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "status",
            label: "Status",
            oldLabel: null,
            level: "Secondary",
            width: "Fixed",
            freeze: !0,
            pairedWith: "orderId",
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description:
              "Settled / Unsettled (game in progress, not yet settled) / Cancelled",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "mainOrderId",
            label: "Main Order ID",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description:
              "Main Order ID of the SLOT order; column visible only when SLOT records exist",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "playerName",
            label: "Player name",
            oldLabel: "Login Name",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Unique player identifier within a PID",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "bettingIp",
            label: "Betting IP",
            oldLabel: null,
            level: "Secondary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: "playerName",
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "IP of the player",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "originalCurrency",
            label: "Original Currency",
            oldLabel: "Currency",
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Currency of the order record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "grossAmount",
            label: "Gross amount",
            oldLabel: "Cus Amount",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description:
              "Player win/loss from gameplay only; positive = player wins, negative = player loses (excludes jackpot, events, tips). Gross = normal game payout - wagered",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "wagered",
            label: "Wagered",
            oldLabel: "Bet Amount",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Stake amount of the order",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "validWagered",
            label: "Valid Wagered",
            oldLabel: "Valid Amount",
            level: "Secondary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description:
              "Successful stake amount of the order (pairing not stated)",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "jackpotSettlement",
            label: "Jackpot settlement",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description:
              "Difference between jackpot contribute and jackpot payout",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "jackpotContribute",
            label: "Jackpot contribute",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Amount of the order contributed to the jackpot prize",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "jackpotPayout",
            label: "Jackpot payout",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Amount paid to the player from the jackpot",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "pid",
            label: "PID",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Unique identifier of the operator or platform",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "platformType",
            label: "Platform Type",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Live, Slot, YoPlay, Fish Hunter or Ocean Hunter",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "gameType",
            label: "Game Type",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description:
              "Game type under the game category definition (e.g. Baccarat, Roulette)",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "playType",
            label: "Play Type",
            oldLabel: null,
            level: "Secondary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Betting type of the record (e.g. Banker, Player)",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "roundId",
            label: "Round ID",
            oldLabel: "GM Code",
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description:
              "Unique identifier of the game round (= Scene ID for FH/OH)",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "videoRoom",
            label: "Video ID / Room Number",
            oldLabel: "Table Code",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Video ID = Live table; Room Number = FH/OH room",
            longText: !0,
            designWidth: "Dynamic",
            designWidthNote: "long text: flexible width",
          },
          {
            key: "device",
            label: "Device",
            oldLabel: "Bet Device",
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Device platform used (PC or Mobile)",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
        ],
      },
      mainB: {
        title: "Main table, Case B (Fish Hunter / Ocean Hunter only)",
        columns: [
          {
            key: "startTime",
            label: "Start Time",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !0,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !0,
            fallback: "1st: descending",
            description: "Scene start time of the record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "endTime",
            label: "End Time",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !0,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Scene end time of the record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "sceneId",
            label: "Scene ID",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: "2nd: ascending (printed on a non-sortable column)",
            description:
              "Unique identifier of a Fish Hunter / Ocean Hunter scene record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "roomNumber",
            label: "Room Number",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Room ID of the FH/OH game",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "playerName",
            label: "Player name",
            oldLabel: "Login Name",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Unique player identifier within a PID",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "originalCurrency",
            label: "Original Currency",
            oldLabel: "Currency",
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Currency of the order record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "wagered",
            label: "Wagered",
            oldLabel: "Expense",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Stake amount",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "bulletCount",
            label: "Bullet Count",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description:
              "Total bullets used in the scene (sorting table lists it as Secondary)",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "grossAmount",
            label: "Gross Amount",
            oldLabel: "Gainloss",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description:
              "Player win/loss from gameplay only; positive = player wins, negative = player loses (excludes jackpot, events, tips). Gross = normal game payout - wagered",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "jackpotSettlement",
            label: "Jackpot settlement",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description:
              "Difference between jackpot contribute and jackpot payout",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "jackpotContribute",
            label: "Jackpot contribute",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Amount contributed to the jackpot prize",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "jackpotPayout",
            label: "Jackpot payout",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Amount paid from the jackpot",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "pid",
            label: "PID",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Unique identifier of the operator or platform",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "gameType",
            label: "Game Type",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Game type under the game category definition",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "device",
            label: "Device",
            oldLabel: "Bet Device",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Device platform used (PC or Mobile)",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "gameResult",
            label: "Game result",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description:
              "Hyperlink opening the Game result pop-up; no hyperlink if the 3rd-party API is not ready",
            longText: !0,
            designWidth: "Dynamic",
            designWidthNote: "long text: flexible width",
          },
        ],
      },
      popupGeneral: {
        title: "Pop-up, General order records",
        columns: [
          {
            key: "billTime",
            label: "Bill Time",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !0,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !0,
            fallback: "1st: descending",
            description: "Scene start time of the record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "orderId",
            label: "Order ID",
            oldLabel: "Bill No.",
            level: "Primary",
            width: "Fixed",
            freeze: !0,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: "2nd: ascending",
            description: "Unique identifier of the order record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "sceneId",
            label: "Scene ID",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Unique identifier of a FH/OH scene record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "roomNumber",
            label: "Room Number",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Room ID of the FH/OH game",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "roomRatio",
            label: "Room Ratio",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Ratio of return of the FH/OH game room",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "playerName",
            label: "Player name",
            oldLabel: "Login Name",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Unique player identifier within a PID",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "preyType",
            label: "Prey Type",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description:
              "Icon of the prey (= Fish Type for Ocean Hunter); icon source still to be sorted out",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "preyId",
            label: "Prey ID",
            oldLabel: null,
            level: "Secondary",
            width: "Fixed",
            freeze: !1,
            pairedWith: "preyType",
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "ID of the prey (= Fish Code for Ocean Hunter)",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "wagered",
            label: "Wagered",
            oldLabel: "Expense",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Stake amount of the order",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "grossAmount",
            label: "Gross Amount",
            oldLabel: "Revenue",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !0,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description:
              "Player win/loss from gameplay only; positive = player wins, negative = player loses (excludes jackpot, events, tips). Gross = normal game payout - wagered",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "jackpotCommission",
            label: "Jackpot Commission",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Amount contributed to the jackpot prize",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "jackpotCommissionPct",
            label: "Jackpot Commission %",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description:
              "Percentage of the order contributed to the jackpot prize",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "jackpotPayout",
            label: "Jackpot payout",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Amount paid from the jackpot",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "hitStatus",
            label: "Hit Status",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Whether the bullet hit the prey",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "device",
            label: "Device",
            oldLabel: "Bet Device",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Device platform used (PC or Mobile)",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
        ],
      },
      popupJackpot: {
        title: "Pop-up, Jackpot details (hidden when no related records)",
        columns: [
          {
            key: "billTime",
            label: "Bill Time",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !0,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !0,
            fallback: "1st: descending",
            description: "Scene start time of the record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "orderId",
            label: "Order ID",
            oldLabel: "Bill No.",
            level: "Primary",
            width: "Fixed",
            freeze: !0,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: "2nd: ascending",
            description: "Unique identifier of the order record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "sceneId",
            label: "Scene ID",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Unique identifier of a FH/OH scene record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "roomNumber",
            label: "Room Number",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Room ID of the FH/OH game",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "roomRatio",
            label: "Room Ratio",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Ratio of return of the room",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "playerName",
            label: "Player name",
            oldLabel: "Login Name",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Unique player identifier within a PID",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "jackpotPayout",
            label: "Jackpot Payout",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !1,
            sortable: !0,
            defaultSort: !1,
            fallback: null,
            description: "Jackpot amount of the order",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
          {
            key: "prizeLevel",
            label: "Prize Level",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Jackpot level",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
        ],
      },
      popupWeapon: {
        title: "Pop-up, Weapon prize details (hidden when no related records)",
        columns: [
          {
            key: "billTime",
            label: "Bill Time",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !0,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !0,
            defaultSort: !0,
            fallback: "1st: descending",
            description: "Scene start time of the record",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "roomNumber",
            label: "Room Number",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Room ID of the FH/OH game",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "roomRatio",
            label: "Room Ratio",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Ratio of return of the room",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "playerName",
            label: "Player name",
            oldLabel: "Login Name",
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: "2nd: ascending (printed on a non-sortable column)",
            description: "Unique player identifier within a PID",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "weaponId",
            label: "Weapon ID",
            oldLabel: null,
            level: "Primary",
            width: "Fixed",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Unique weapon identifier",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "weaponLevel",
            label: "Weapon Level",
            oldLabel: null,
            level: "Secondary",
            width: "Fixed",
            freeze: !1,
            pairedWith: "weaponId",
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Level of the weapon",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "power",
            label: "Power",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !1,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Multiplier compared with a normal bullet",
            longText: !1,
            designWidth: "Fixed",
            designWidthNote:
              "data value: fixed pixel width (LCBO width for the same attribute where one exists)",
          },
          {
            key: "weaponHuntCredit",
            label: "Weapon Hunt Credit",
            oldLabel: null,
            level: "Primary",
            width: "Dynamic",
            freeze: !1,
            pairedWith: null,
            decimals: !0,
            negative: !1,
            sortable: !1,
            defaultSort: !1,
            fallback: null,
            description: "Hunted value using the weapon prize",
            longText: !1,
            designWidth: "Dynamic",
            designWidthNote:
              "financial: flexible, LCBO range min 180 / max 228 px (to verify in LCBO table spec)",
          },
        ],
      },
    },
    requirements: [
      {
        id: "UC-1.4.01",
        prdRef: "UC-1.4",
        section: "1 Introduction / 1.4 User classes",
        text: "Internal Administrator (Root): full access to the page; can assign and edit permissions for other users",
        scope: "stub",
        layers: ["cfg", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "UC-1.4.02",
        prdRef: "UC-1.4",
        section: "1 Introduction / 1.4 User classes",
        text: "Customer Service User (Admin): permissions assigned by Root; supports Game Operator users investigating issues such as wrong orders",
        scope: "stub",
        layers: ["cfg", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "UC-1.4.03",
        prdRef: "UC-1.4",
        section: "1 Introduction / 1.4 User classes",
        text: "Game Operator User (Operator): permissions assigned by Root; investigates potential issues",
        scope: "stub",
        layers: ["cfg", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "ENV-1.9.01",
        prdRef: "ENV-1.9",
        section: "1 Introduction / 1.9 Operating environment",
        text: "Desktop web only, modern browsers including Chrome",
        scope: "main",
        layers: ["ui"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-045"],
        status: "flagged",
      },
      {
        id: "ENV-1.9.02",
        prdRef: "ENV-1.9",
        section: "1 Introduction / 1.9 Operating environment",
        text: "Three key dimensions: 1024x900, 1440x1024 and 1920x1080",
        scope: "main",
        layers: ["ui"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-034"],
        status: "flagged",
      },
      {
        id: "ENV-1.9.03",
        prdRef: "ENV-1.9",
        section: "1 Introduction / 1.9 Operating environment",
        text: "HTTPS communication and Back Office authentication service",
        scope: "policy",
        layers: ["ui"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "BR-001",
        prdRef: "BR-001",
        section: "2 Business rules",
        text: "Users shall be authenticated before accessing the page",
        scope: "policy",
        layers: ["cfg"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "BR-002",
        prdRef: "BR-002",
        section: "2 Business rules",
        text: "Users shall only view data within their assigned permission scope",
        scope: "main",
        layers: ["api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "BR-003",
        prdRef: "BR-003",
        section: "2 Business rules",
        text: "The module is read-only: no modification of data (PRD wording says 'Game Result module / operator report data')",
        scope: "main",
        layers: ["ui"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "BR-004",
        prdRef: "BR-004",
        section: "2 Business rules",
        text: "Data is retrieved from the appropriate data source (Data Warehouse)",
        scope: "policy",
        layers: ["api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "BR-005",
        prdRef: "BR-005",
        section: "2 Business rules",
        text: "The selected timezone is applied consistently to search conditions, displayed timestamps and CSV export",
        scope: "main",
        layers: ["ui", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-019"],
        status: "flagged",
      },
      {
        id: "BR-006",
        prdRef: "BR-006",
        section: "2 Business rules",
        text: "Available Game Types are determined by the configured brand",
        scope: "main",
        layers: ["api", "cfg"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-001"],
        status: "flagged",
      },
      {
        id: "BR-007",
        prdRef: "BR-007",
        section: "2 Business rules",
        text: "Filter options only show values the current user is authorised to access",
        scope: "main",
        layers: ["api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "BR-008",
        prdRef: "BR-008",
        section: "2 Business rules",
        text: "The module initialises using system-defined default values",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-039"],
        status: "flagged",
      },
      {
        id: "BR-009",
        prdRef: "BR-009",
        section: "2 Business rules",
        text: "Information is presented exactly as received from the source systems",
        scope: "main",
        layers: ["api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "BR-010",
        prdRef: "BR-010",
        section: "2 Business rules",
        text: "All search and CSV export requests are auditable",
        scope: "stub",
        layers: ["api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "BR-011",
        prdRef: "BR-011",
        section: "2 Business rules",
        text: "All displayed information originates only from approved production data sources",
        scope: "policy",
        layers: ["api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "BR-012",
        prdRef: "BR-012",
        section: "2 Business rules",
        text: "CSV exports contain the same dataset as the corresponding search",
        scope: "stub",
        layers: ["api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "BR-013",
        prdRef: "BR-013",
        section: "2 Business rules",
        text: "Search behaviour, validation, pagination and sorting follow the Global Report UX standards (link not provided)",
        scope: "main",
        layers: ["ui"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-018"],
        status: "flagged",
      },
      {
        id: "FR-3.1-INTRO.01",
        prdRef: "FR-3.1",
        section: "3.1 Search",
        text: "All input is validated before a search executes",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-INTRO.02",
        prdRef: "FR-3.1",
        section: "3.1 Search",
        text: "Search criteria remain unchanged until modified by the user or reset",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-INTRO.03",
        prdRef: "FR-3.1",
        section: "3.1 Search",
        text: "Case A is the default display and applies when the game category includes any of Live, Slots, Yoplay; Case B applies when only Fish Hunter and/or Ocean Hunter are selected",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-TBL.01",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "PID: available always; category 'PID'; mandatory; shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-043"],
        status: "flagged",
      },
      {
        id: "FR-3.1-TBL.02",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Date & Time: available always; category 'Date & Time'; mandatory; shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-043"],
        status: "flagged",
      },
      {
        id: "FR-3.1-TBL.03",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Game Category: available always; category 'Game'; mandatory; shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-043"],
        status: "flagged",
      },
      {
        id: "FR-3.1-TBL.04",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Game Type: available always; category 'Game'; not mandatory; shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-TBL.05",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Device: available category includes Live, Slots or Yoplay; category 'Game'; not mandatory; not shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-017"],
        status: "flagged",
      },
      {
        id: "FR-3.1-TBL.06",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Currency: available category includes Live, Slots or Yoplay; category 'Order'; not mandatory; not shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-017"],
        status: "flagged",
      },
      {
        id: "FR-3.1-TBL.07",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Status: available category includes Live, Slots or Yoplay; category 'Order'; not mandatory; not shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-017"],
        status: "flagged",
      },
      {
        id: "FR-3.1-TBL.08",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Order ID: available always; category 'Search'; not mandatory; shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-TBL.09",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Player Name: available always; category 'Search'; not mandatory; shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-TBL.10",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Round ID: available category includes Live, Slots or Yoplay; category 'Search'; not mandatory; not shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-017"],
        status: "flagged",
      },
      {
        id: "FR-3.1-TBL.11",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Betting IP: available category includes Live, Slots or Yoplay; category 'Search'; not mandatory; not shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-017"],
        status: "flagged",
      },
      {
        id: "FR-3.1-TBL.12",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Main Bill No.: available category includes Slots; category 'Search'; not mandatory; not shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-TBL.13",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Scene ID: available category only includes Fish Hunter and/or Ocean Hunter; category 'Search'; not mandatory; not shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-TBL.14",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "YOPLAY Data Category: available category includes Yoplay; category 'Game - Yoplay'; not mandatory; not shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-TBL.15",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Apply Prod Stat time range: available category includes Yoplay (marked TBC); category 'Game - Yoplay'; not mandatory; not shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !0,
        tracker: ["TRK-002"],
        status: "flagged",
      },
      {
        id: "FR-3.1-TBL.16",
        prdRef: "FR-3.1",
        section: "3.1 Search / filter table",
        text: "Slot type: available category includes Slots (marked TBC); category 'Game - Slot'; not mandatory; not shown by default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A", "B"],
        tbc: !0,
        tracker: [],
        status: "tbc",
      },
      {
        id: "FR-3.1-001.01",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "Multi-select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-043"],
        status: "flagged",
      },
      {
        id: "FR-3.1-001.02",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "Default selection: all available PIDs",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.03",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "Available PIDs determined by the user's data-scope permission (Event details page rule is LCBO-only)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.04",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "Search bar activates in the dropdown when more than 16 PIDs are available",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.05",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "Only PIDs available to the current user are displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.06",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "Multiple PIDs can be selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.07",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "PID values are loaded dynamically at page initialisation",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.08",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "Selected PIDs remain unchanged until the user modifies them",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.09",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "Before the filter is opened: no options are displayed as selected, but the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.10",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "After the filter is opened: no options are displayed as selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.11",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "Clicking outside the dropdown: the current selection is treated as saved and applied to the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.12",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "If no options are selected when leaving the filter: the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-001.13",
        prdRef: "FR-3.1-001",
        section: "3.1 Search / PID",
        text: "After clicking outside: dropdown closes and the selected value is shown on the filter chip; clicking the chip's X resets the filter to default and clears all selected values",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.01",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Date & time select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-043"],
        status: "flagged",
      },
      {
        id: "FR-3.1-002.02",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Default selection per the Data Availability doc (GDC Order History: Today, 00:00 to 23:59)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.03",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Data query limit per the Data Availability doc (GDC Order History: 168h/7 days; 744h/31 days only after data-warehouse issue SBLC-1160 is resolved)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-004"],
        status: "flagged",
      },
      {
        id: "FR-3.1-002.04",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Data availability per the doc: 24 months",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.05",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Date format YYYY/MM/DD; time format HH:MM",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.06",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Both fields use the selected timezone",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-019"],
        status: "flagged",
      },
      {
        id: "FR-3.1-002.07",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Time values include date and time",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.08",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "The 1st date can be selected within data availability",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.09",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "The 2nd date can be selected within the query limit before or after the 1st date (e.g. 1st = 10 Sep 2026, limit 7 days: 2nd selectable 4 to 16 Sep 2026)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.10",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "End date must not exceed today",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.11",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Manual date input is not allowed; manual time input is allowed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.12",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Manual time input is allowed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.13",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Invalid dates and times are disabled in the date picker where possible",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.14",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Seconds of the start time are always 00",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.15",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Seconds of the end time are always 59",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.16",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Dropdown first offers single-select Quick Buttons; 'Custom date range' opens the calendar to customise the whole range",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-002.17",
        prdRef: "FR-3.1-002",
        section: "3.1 Search / Time",
        text: "Quick buttons per the doc: Today, Last 24 hours, Yesterday, Last 3 days, Last 7 days, Last 30 days (only active when the search panel is active), Custom date range",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-004", "TRK-005"],
        status: "flagged",
      },
      {
        id: "FR-3.1-003.01",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "Multi-select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-043"],
        status: "flagged",
      },
      {
        id: "FR-3.1-003.02",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "Default selection: all available options",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.03",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "Options from a configurable table: Live, Slots, YoPlay, Fish Hunter, Ocean Hunter",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.04",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "Only categories available to the current user are displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.05",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "Multiple categories can be selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.06",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "Categories are loaded dynamically at page initialisation",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.07",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "Selection remains unchanged until modified",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.08",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "Before the filter is opened: no options are displayed as selected, but the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.09",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "After the filter is opened: no options are displayed as selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.10",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "Clicking outside the dropdown: the current selection is treated as saved and applied to the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.11",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "If no options are selected when leaving the filter: the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.12",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "After clicking outside: dropdown closes and the selected value is shown on the filter chip; clicking the chip's X resets the filter to default and clears all selected values",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-003.13",
        prdRef: "FR-3.1-003",
        section: "3.1 Search / Game Category",
        text: "If the user selects all options and leaves the filter: the selected value is shown on the chip",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.01",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "Multi-select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.02",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "Default selection: all available Game Types",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.03",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "Available options TBC. Plan A: SBO game-type management. Plan B: table res_gametypedescript, active and inactive, two layers (category, then games), category from the type column, active/inactive from the flag column. Plan C: configurable by brand",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !0,
        tracker: ["TRK-001"],
        status: "flagged",
      },
      {
        id: "FR-3.1-004.04",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "Search bar activates when more than 16 options (PRD wording says 'PIDs')",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "FR-3.1-004.05",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "Only Game Types available to the current user are displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.06",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "Multiple Game Types can be selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.07",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "Loaded dynamically at page initialisation",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.08",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "Selection remains unchanged until modified",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.09",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "Before the filter is opened: no options are displayed as selected, but the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.10",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "After the filter is opened: no options are displayed as selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.11",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "Clicking outside the dropdown: the current selection is treated as saved and applied to the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.12",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "If no options are selected when leaving the filter: the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.13",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "After clicking outside: dropdown closes and the selected value is shown on the filter chip; clicking the chip's X resets the filter to default and clears all selected values",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-004.14",
        prdRef: "FR-3.1-004",
        section: "3.1 Search / Game Type",
        text: "If the user selects all options and leaves the filter: the selected value is shown on the chip",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-005.01",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "Multi-select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-005.02",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "Default selection: all options",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-005.03",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "Options: PC, Mobile",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-005.04",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "Search bar activates when more than 16 options",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-005.05",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "Multiple options can be selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-005.06",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "Values loaded dynamically at page initialisation",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-005.07",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "Selection remains unchanged until modified",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-005.08",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "Before the filter is opened: no options are displayed as selected, but the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "flagged",
      },
      {
        id: "FR-3.1-005.09",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "After the filter is opened: no options are displayed as selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "flagged",
      },
      {
        id: "FR-3.1-005.10",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "Clicking outside the dropdown: the current selection is treated as saved and applied to the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "flagged",
      },
      {
        id: "FR-3.1-005.11",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "If no options are selected when leaving the filter: the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "flagged",
      },
      {
        id: "FR-3.1-005.12",
        prdRef: "FR-3.1-005",
        section: "3.1 Search / Device",
        text: "After clicking outside: dropdown closes and the selected value is shown on the filter chip; clicking the chip's X resets the filter to default and clears all selected values",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "flagged",
      },
      {
        id: "FR-3.1-006.01",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "Multi-select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.02",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "Default selection: all available options",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.03",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "Options from the FCURRENCY table in fixed order CNY, USD, KRW, VND, VND2, MYR, THB, IDR, IDR2, INR, JPY, MMK, MMK2, AUD, EUR, GBP, SGD, CAD, HKD, BRL, ARS, BTC, ETH, PHP, RUB, TRY, USDT, then the rest ascending; database value KER is displayed as KRW",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.04",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "Search bar activates when more than 16 options",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.05",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "The option list must be configurable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.06",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "The currency selection applies consistently throughout the search request",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.07",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "Selection remains unchanged until modified",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.08",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "Before the filter is opened: no options are displayed as selected, but the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.09",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "After the filter is opened: no options are displayed as selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.10",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "Clicking outside the dropdown: the current selection is treated as saved and applied to the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.11",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "If no options are selected when leaving the filter: the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-006.12",
        prdRef: "FR-3.1-006",
        section: "3.1 Search / Currency",
        text: "After clicking outside: dropdown closes and the selected value is shown on the filter chip; clicking the chip's X resets the filter to default and clears all selected values",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.01",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "Multi-select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.02",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "Default selection: all options",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.03",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "Options: Settled, Unsettled, Cancelled",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.04",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "Search bar activates when more than 16 options",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.05",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "Multiple options can be selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.06",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "Values loaded dynamically at page initialisation",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.07",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "Selection remains unchanged until modified",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.08",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "Before the filter is opened: no options are displayed as selected, but the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.09",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "After the filter is opened: no options are displayed as selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.10",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "Clicking outside the dropdown: the current selection is treated as saved and applied to the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.11",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "If no options are selected when leaving the filter: the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-007.12",
        prdRef: "FR-3.1-007",
        section: "3.1 Search / Status",
        text: "After clicking outside: dropdown closes and the selected value is shown on the filter chip; clicking the chip's X resets the filter to default and clears all selected values",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.01",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Text input search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.02",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Default selection: empty",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.03",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Maximum 10 keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.04",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Search logic: exact match, case-insensitive",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.05",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Keywords remain unchanged until modified by the user",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.06",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Characters $ @ # are not supported in keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.07",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Pressing Space converts the typed text into a tag pill; the user can enter further keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.08",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "At 10 keywords: limit shown with an informational message, text input disabled until a tag is removed; tags removable with Backspace/Delete or the X icon on hover",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.09",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Condition dropdown updates the query logic for active tags: Match ANY (OR, default) or Match ALL (AND)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-011"],
        status: "flagged",
      },
      {
        id: "FR-3.1-008.10",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "'Clear' button clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.11",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Enter or click outside the search panel collapses it and shows applied keywords: max 2 tag pills, the rest as a numeric badge (e.g. +8); a tag wider than 256px is truncated with an ellipsis; clicking the input bar re-expands the panel; X clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.12",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Deleting keywords: hover a tag and click X; or select a tag with the arrow keys or a click (solid block) and press Backspace/Delete; tags can be selected and deleted, not edited",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-008.13",
        prdRef: "FR-3.1-008",
        section: "3.1 Search / Order ID",
        text: "Multi-field search: several filter types can be searched at once and share the 10-keyword limit; the user picks a field with a category button or by typing a prefix ($ = order-type IDs, @ = names, # = round/game/event IDs, remark, IP, email), which is inserted highlighted in blue; no prefix searches every attribute in the panel",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.01",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Text input search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.02",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Default selection: empty",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.03",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Maximum 10 keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.04",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Prefix Matching is inactive by default",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-014"],
        status: "flagged",
      },
      {
        id: "FR-3.1-009.05",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Prefix Matching inactive: exact match, case-insensitive (e.g. 'Dave' matches Dave, DAVE, daVe but not Dave123 or eezeDave)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.06",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Prefix Matching active: prefix match on the beginning characters, case-insensitive",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-014"],
        status: "flagged",
      },
      {
        id: "FR-3.1-009.07",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Keywords remain unchanged until modified by the user",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.08",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Characters $ @ # are not supported in keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.09",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Pressing Space converts the typed text into a tag pill; the user can enter further keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.10",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "At 10 keywords (limit includes other fields): informational message, text input disabled until a tag is removed; tags removable with Backspace/Delete or X on hover",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.11",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Condition dropdown: Match ANY (OR, default) or Match ALL (AND)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-011"],
        status: "flagged",
      },
      {
        id: "FR-3.1-009.12",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "'Clear' button clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.13",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Enter or click outside the search panel (marked TBC) collapses it; applied keywords shown, max 2 pills plus a +N badge, 256px ellipsis, click re-expands, X clears all",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-015"],
        status: "flagged",
      },
      {
        id: "FR-3.1-009.14",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Deleting keywords: hover X, or select with arrow keys/click then Backspace/Delete; tags cannot be edited",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-009.15",
        prdRef: "FR-3.1-009",
        section: "3.1 Search / Player Name",
        text: "Multi-field search with category buttons and $ @ # prefixes as for the other search fields",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.01",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Text input search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.02",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Default selection: empty",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.03",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Maximum 10 keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.04",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Search logic: exact match, case-insensitive",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.05",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Keywords remain unchanged until modified by the user",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.06",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Characters $ @ # are not supported in keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.07",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Pressing Space converts the typed text into a tag pill; the user can enter further keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.08",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "At 10 keywords: limit shown with an informational message, text input disabled until a tag is removed; tags removable with Backspace/Delete or the X icon on hover",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.09",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Condition dropdown updates the query logic for active tags: Match ANY (OR, default) or Match ALL (AND)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-011"],
        status: "flagged",
      },
      {
        id: "FR-3.1-010.10",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "'Clear' button clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.11",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Enter or click outside the search panel collapses it and shows applied keywords: max 2 tag pills, the rest as a numeric badge (e.g. +8); a tag wider than 256px is truncated with an ellipsis; clicking the input bar re-expands the panel; X clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.12",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Deleting keywords: hover a tag and click X; or select a tag with the arrow keys or a click (solid block) and press Backspace/Delete; tags can be selected and deleted, not edited",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-010.13",
        prdRef: "FR-3.1-010",
        section: "3.1 Search / Round ID",
        text: "Multi-field search: several filter types can be searched at once and share the 10-keyword limit; the user picks a field with a category button or by typing a prefix ($ = order-type IDs, @ = names, # = round/game/event IDs, remark, IP, email), which is inserted highlighted in blue; no prefix searches every attribute in the panel",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-011.01",
        prdRef: "FR-3.1-011",
        section: "3.1 Search / Betting IP",
        text: "Text input search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-012"],
        status: "flagged",
      },
      {
        id: "FR-3.1-011.02",
        prdRef: "FR-3.1-011",
        section: "3.1 Search / Betting IP",
        text: "Default selection: empty",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-012"],
        status: "flagged",
      },
      {
        id: "FR-3.1-011.03",
        prdRef: "FR-3.1-011",
        section: "3.1 Search / Betting IP",
        text: "Exact match: returns records whose IP matches one of the entered addresses",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-012"],
        status: "flagged",
      },
      {
        id: "FR-3.1-011.04",
        prdRef: "FR-3.1-011",
        section: "3.1 Search / Betting IP",
        text: "Selection remains unchanged until modified",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-012"],
        status: "flagged",
      },
      {
        id: "FR-3.1-011.05",
        prdRef: "FR-3.1-011",
        section: "3.1 Search / Betting IP",
        text: "Accepts digits, '.', ':' and hex letters a-f where applicable; other characters are rejected or shown as invalid",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-012"],
        status: "flagged",
      },
      {
        id: "FR-3.1-012.01",
        prdRef: "FR-3.1-012",
        section: "3.1 Search / YOPLAY Data Category",
        text: "Single-select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-012.02",
        prdRef: "FR-3.1-012",
        section: "3.1 Search / YOPLAY Data Category",
        text: "Default selection: All",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-012.03",
        prdRef: "FR-3.1-012",
        section: "3.1 Search / YOPLAY Data Category",
        text: "Options: All, Jackpot",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-012.04",
        prdRef: "FR-3.1-012",
        section: "3.1 Search / YOPLAY Data Category",
        text: "Selection remains unchanged until modified",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-012.05",
        prdRef: "FR-3.1-012",
        section: "3.1 Search / YOPLAY Data Category",
        text: "Clicking outside closes the dropdown and keeps the selection",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-012.06",
        prdRef: "FR-3.1-012",
        section: "3.1 Search / YOPLAY Data Category",
        text: "After selecting an option the dropdown closes and the value shows on the chip",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-012.07",
        prdRef: "FR-3.1-012",
        section: "3.1 Search / YOPLAY Data Category",
        text: "Visible only when YoPlay is selected in Game Category; deselecting YoPlay erases the selection and it no longer applies to the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-016"],
        status: "flagged",
      },
      {
        id: "FR-3.1-013.01",
        prdRef: "FR-3.1-013",
        section: "3.1 Search / Apply Prod Stat time range",
        text: "Filter needs confirmation from stakeholders; no behaviour defined (Yoplay only)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["main"],
        tbc: !0,
        tracker: ["TRK-002"],
        status: "flagged",
      },
      {
        id: "FR-3.1-014.01",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "Multi-select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.02",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "Default selection: all available options",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.03",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "Options TBC: to be extracted from a table not yet named",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !0,
        tracker: ["TRK-003"],
        status: "flagged",
      },
      {
        id: "FR-3.1-014.04",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "Only slot types available to the current user are displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.05",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "Multiple slot types can be selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.06",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "Loaded dynamically at page initialisation",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.07",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "Selection remains unchanged until modified",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.08",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "Before the filter is opened: no options are displayed as selected, but the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.09",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "After the filter is opened: no options are displayed as selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.10",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "Clicking outside the dropdown: the current selection is treated as saved and applied to the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.11",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "If no options are selected when leaving the filter: the search is effectively performed with all options selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.12",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "After clicking outside: dropdown closes and the selected value is shown on the filter chip; clicking the chip's X resets the filter to default and clears all selected values",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.13",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "If the user selects all options and leaves the filter: the selected value is shown on the chip",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-014.14",
        prdRef: "FR-3.1-014",
        section: "3.1 Search / Slot type",
        text: "Visible only when Slots is selected in Game Category; deselecting Slots erases the selection and it no longer applies to the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-016"],
        status: "flagged",
      },
      {
        id: "FR-3.1-015.01",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Text input search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.02",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Default selection: empty",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.03",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Maximum 10 keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.04",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Search logic: exact match, case-insensitive",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.05",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Keywords remain unchanged until modified by the user",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.06",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Characters $ @ # are not supported in keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.07",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Pressing Space converts the typed text into a tag pill; the user can enter further keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.08",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "At 10 keywords: limit shown with an informational message, text input disabled until a tag is removed; tags removable with Backspace/Delete or the X icon on hover",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.09",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Condition dropdown updates the query logic for active tags: Match ANY (OR, default) or Match ALL (AND)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-011"],
        status: "flagged",
      },
      {
        id: "FR-3.1-015.10",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "'Clear' button clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.11",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Enter or click outside the search panel collapses it and shows applied keywords: max 2 tag pills, the rest as a numeric badge (e.g. +8); a tag wider than 256px is truncated with an ellipsis; clicking the input bar re-expands the panel; X clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.12",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Deleting keywords: hover a tag and click X; or select a tag with the arrow keys or a click (solid block) and press Backspace/Delete; tags can be selected and deleted, not edited",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-015.13",
        prdRef: "FR-3.1-015",
        section: "3.1 Search / Main Bill No.",
        text: "Multi-field search: several filter types can be searched at once and share the 10-keyword limit; the user picks a field with a category button or by typing a prefix ($ = order-type IDs, @ = names, # = round/game/event IDs, remark, IP, email), which is inserted highlighted in blue; no prefix searches every attribute in the panel",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-013"],
        status: "flagged",
      },
      {
        id: "FR-3.1-016.01",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Text input search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.02",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Default selection: empty",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.03",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Maximum 10 keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.04",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Search logic: exact match, case-insensitive",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.05",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Keywords remain unchanged until modified by the user",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.06",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Characters $ @ # are not supported in keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.07",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Pressing Space converts the typed text into a tag pill; the user can enter further keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.08",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "At 10 keywords: limit shown with an informational message, text input disabled until a tag is removed; tags removable with Backspace/Delete or the X icon on hover",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.09",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Condition dropdown updates the query logic for active tags: Match ANY (OR, default) or Match ALL (AND)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-011"],
        status: "flagged",
      },
      {
        id: "FR-3.1-016.10",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "'Clear' button clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.11",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Enter or click outside the search panel collapses it and shows applied keywords: max 2 tag pills, the rest as a numeric badge (e.g. +8); a tag wider than 256px is truncated with an ellipsis; clicking the input bar re-expands the panel; X clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.12",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Deleting keywords: hover a tag and click X; or select a tag with the arrow keys or a click (solid block) and press Backspace/Delete; tags can be selected and deleted, not edited",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-016.13",
        prdRef: "FR-3.1-016",
        section: "3.1 Search / Scene ID",
        text: "Multi-field search: several filter types can be searched at once and share the 10-keyword limit; the user picks a field with a category button or by typing a prefix ($ = order-type IDs, @ = names, # = round/game/event IDs, remark, IP, email), which is inserted highlighted in blue; no prefix searches every attribute in the panel",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-013"],
        status: "flagged",
      },
      {
        id: "FR-3.1-017.01",
        prdRef: "FR-3.1-017",
        section: "3.1 Search / Reset",
        text: "Reset restores all filters to their default values",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-009", "TRK-042"],
        status: "flagged",
      },
      {
        id: "FR-3.1-017.02",
        prdRef: "FR-3.1-017",
        section: "3.1 Search / Reset",
        text: "Reset clears all validation messages",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-009"],
        status: "flagged",
      },
      {
        id: "FR-3.1-017.03",
        prdRef: "FR-3.1-017",
        section: "3.1 Search / Reset",
        text: "Reset does not automatically execute a search",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-009"],
        status: "flagged",
      },
      {
        id: "FR-3.1-018.01",
        prdRef: "FR-3.1-018",
        section: "3.1 Search / Validation",
        text: "Mandatory fields must contain valid values before the search button is enabled",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-022"],
        status: "flagged",
      },
      {
        id: "FR-3.1-018.02",
        prdRef: "FR-3.1-018",
        section: "3.1 Search / Validation",
        text: "Invalid mandatory fields are highlighted",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-018.03",
        prdRef: "FR-3.1-018",
        section: "3.1 Search / Validation",
        text: "Validation errors are shown immediately after input where applicable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-018.04",
        prdRef: "FR-3.1-018",
        section: "3.1 Search / Validation",
        text: "All filter values are validated before the request is submitted",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-018.05",
        prdRef: "FR-3.1-018",
        section: "3.1 Search / Validation",
        text: "Invalid filter combinations prevent search execution",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-022"],
        status: "flagged",
      },
      {
        id: "FR-3.1-018.06",
        prdRef: "FR-3.1-018",
        section: "3.1 Search / Validation",
        text: "Validation failures do not execute database queries",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-018.07",
        prdRef: "FR-3.1-018",
        section: "3.1 Search / Validation",
        text: "Validation messages identify the field causing the error",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-021"],
        status: "flagged",
      },
      {
        id: "FR-3.1-019.01",
        prdRef: "FR-3.1-019",
        section: "3.1 Search / Query date range",
        text: "The search period must not exceed the configured maximum query range",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-004", "TRK-005"],
        status: "flagged",
      },
      {
        id: "FR-3.1-019.02",
        prdRef: "FR-3.1-019",
        section: "3.1 Search / Query date range",
        text: "A period beyond the maximum blocks the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-004", "TRK-005"],
        status: "flagged",
      },
      {
        id: "FR-3.1-019.03",
        prdRef: "FR-3.1-019",
        section: "3.1 Search / Query date range",
        text: "The user is told the maximum permitted date range",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-004", "TRK-005", "TRK-021"],
        status: "flagged",
      },
      {
        id: "FR-3.1-020.01",
        prdRef: "FR-3.1-020",
        section: "3.1 Search / Permission validation",
        text: "Users may only search data within their authorised PID scope",
        scope: "main",
        layers: ["api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-020.02",
        prdRef: "FR-3.1-020",
        section: "3.1 Search / Permission validation",
        text: "Requests containing unauthorised filter values are rejected",
        scope: "main",
        layers: ["api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-020.03",
        prdRef: "FR-3.1-020",
        section: "3.1 Search / Permission validation",
        text: "Permission validation occurs before the query executes",
        scope: "main",
        layers: ["api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-021.01",
        prdRef: "FR-3.1-021",
        section: "3.1 Search / Search query",
        text: "Search is initiated by the Apply button (PRD also calls it 'Search' for Phase 1)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "FR-3.1-021.02",
        prdRef: "FR-3.1-021",
        section: "3.1 Search / Search query",
        text: "The button stays disabled while validation errors exist",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-021.03",
        prdRef: "FR-3.1-021",
        section: "3.1 Search / Search query",
        text: "Results replace any previously displayed results",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-021.04",
        prdRef: "FR-3.1-021",
        section: "3.1 Search / Search query",
        text: "Current criteria stay visible after the search completes",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-022.01",
        prdRef: "FR-3.1-022",
        section: "3.1 Search / No results",
        text: "No matching records: an empty state message is shown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-010", "TRK-021"],
        status: "flagged",
      },
      {
        id: "FR-3.1-022.02",
        prdRef: "FR-3.1-022",
        section: "3.1 Search / No results",
        text: "The applied criteria remain visible",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-010"],
        status: "flagged",
      },
      {
        id: "FR-3.1-022.03",
        prdRef: "FR-3.1-022",
        section: "3.1 Search / No results",
        text: "The user can change filters without refreshing the page",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-010"],
        status: "flagged",
      },
      {
        id: "FR-3.1-023.01",
        prdRef: "FR-3.1-023",
        section: "3.1 Search / Search failure",
        text: "A failed request shows an error message",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-021"],
        status: "flagged",
      },
      {
        id: "FR-3.1-023.02",
        prdRef: "FR-3.1-023",
        section: "3.1 Search / Search failure",
        text: "Existing criteria remain unchanged",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-023.03",
        prdRef: "FR-3.1-023",
        section: "3.1 Search / Search failure",
        text: "Previous results are not removed until a successful search completes",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.1-023.04",
        prdRef: "FR-3.1-023",
        section: "3.1 Search / Search failure",
        text: "The user can retry without re-entering criteria",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-001.01",
        prdRef: "FR-3.2-001",
        section: "3.2 Result table",
        text: "No result is displayed until the user clicks the search/apply button",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-010"],
        status: "flagged",
      },
      {
        id: "FR-3.2-001.02",
        prdRef: "FR-3.2-001",
        section: "3.2 Result table",
        text: "Search results are displayed in a table",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-001.03",
        prdRef: "FR-3.2-001",
        section: "3.2 Result table",
        text: "Each row represents a single record",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-001.04",
        prdRef: "FR-3.2-001",
        section: "3.2 Result table",
        text: "Only records returned by the search request are displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-001.05",
        prdRef: "FR-3.2-001",
        section: "3.2 Result table",
        text: "The table refreshes whenever a new search is executed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-001.06",
        prdRef: "FR-3.2-001",
        section: "3.2 Result table",
        text: "Previously displayed records are replaced after a successful search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-001.07",
        prdRef: "FR-3.2-001",
        section: "3.2 Result table",
        text: "The table supports pagination",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-001.08",
        prdRef: "FR-3.2-001",
        section: "3.2 Result table",
        text: "The table supports column sorting where applicable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.A01",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Bill Time' (primary, fixed width, frozen (pinned)): Betting time of the order (= end time for FH/OH)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-041", "TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A02",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Settle time' (secondary, fixed width, frozen (pinned), same column as billTime): Settle time of the order (= end time for FH/OH)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-027", "TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A03",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Order ID' (primary, fixed width, frozen (pinned)): Unique identifier of the order record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A04",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Status' (secondary, fixed width, frozen (pinned), same column as orderId): Settled / Unsettled (game in progress, not yet settled) / Cancelled",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-027", "TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A05",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Main Order ID' (primary, fixed width): Main Order ID of the SLOT order; column visible only when SLOT records exist",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-035", "TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A06",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Player name' (primary, dynamic width): Unique player identifier within a PID",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-040", "TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A07",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Betting IP' (secondary, dynamic width, same column as playerName): IP of the player",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-027", "TRK-040", "TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A08",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Original Currency' (primary, fixed width): Currency of the order record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A09",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Gross amount' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Player win/loss from gameplay only; positive = player wins, negative = player loses (excludes jackpot, events, tips). Gross = normal game payout - wagered",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A10",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Wagered' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Stake amount of the order",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A11",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Valid Wagered' (secondary, dynamic width, decimal-places setting applies, negative-value setting applies): Successful stake amount of the order (pairing not stated)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-027", "TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A12",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Jackpot settlement' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Difference between jackpot contribute and jackpot payout",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A13",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Jackpot contribute' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Amount of the order contributed to the jackpot prize",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A14",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Jackpot payout' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Amount paid to the player from the jackpot",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A15",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'PID' (primary, fixed width): Unique identifier of the operator or platform",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A16",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Platform Type' (primary, fixed width): Live, Slot, YoPlay, Fish Hunter or Ocean Hunter",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A17",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Game Type' (primary, fixed width): Game type under the game category definition (e.g. Baccarat, Roulette)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A18",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Play Type' (secondary, dynamic width): Betting type of the record (e.g. Banker, Player)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-040", "TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A19",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Round ID' (primary, fixed width): Unique identifier of the game round (= Scene ID for FH/OH)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A20",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Video ID / Room Number' (primary, dynamic width): Video ID = Live table; Room Number = FH/OH room",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.A21",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case A columns",
        text: "Column 'Device' (primary, fixed width): Device platform used (PC or Mobile)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-046"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.B01",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Start Time' (primary, fixed width, frozen (pinned)): Scene start time of the record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B02",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'End Time' (primary, fixed width, frozen (pinned)): Scene end time of the record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B03",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Scene ID' (primary, fixed width): Unique identifier of a Fish Hunter / Ocean Hunter scene record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B04",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Room Number' (primary, dynamic width): Room ID of the FH/OH game",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: ["TRK-040"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.B05",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Player name' (primary, dynamic width): Unique player identifier within a PID",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: ["TRK-040"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.B06",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Original Currency' (primary, fixed width): Currency of the order record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B07",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Wagered' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Stake amount",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B08",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Bullet Count' (primary, fixed width): Total bullets used in the scene (sorting table lists it as Secondary)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B09",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Gross Amount' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Player win/loss from gameplay only; positive = player wins, negative = player loses (excludes jackpot, events, tips). Gross = normal game payout - wagered",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B10",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Jackpot settlement' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Difference between jackpot contribute and jackpot payout",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B11",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Jackpot contribute' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Amount contributed to the jackpot prize",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B12",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Jackpot payout' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Amount paid from the jackpot",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B13",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'PID' (primary, fixed width): Unique identifier of the operator or platform",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-002.B14",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Game Type' (primary, dynamic width): Game type under the game category definition",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: ["TRK-040"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.B15",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Device' (primary, dynamic width): Device platform used (PC or Mobile)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: ["TRK-040"],
        status: "flagged",
      },
      {
        id: "FR-3.2-002.B16",
        prdRef: "FR-3.2-002",
        section: "3.2 Result table / Case B columns",
        text: "Column 'Game result' (primary, dynamic width): Hyperlink opening the Game result pop-up; no hyperlink if the 3rd-party API is not ready",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["B"],
        tbc: !1,
        tracker: ["TRK-007", "TRK-047"],
        status: "flagged",
      },
      {
        id: "FR-3.2-003.01",
        prdRef: "FR-3.2-003",
        section: "3.2 Result table",
        text: "The table refreshes after every successful search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-003.02",
        prdRef: "FR-3.2-003",
        section: "3.2 Result table",
        text: "Pagination resets to the first page after a new search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-003.03",
        prdRef: "FR-3.2-003",
        section: "3.2 Result table",
        text: "The selected sorting remains applied after a new search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-003.04",
        prdRef: "FR-3.2-003",
        section: "3.2 Result table",
        text: "Updated results replace the previous dataset",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-004.01",
        prdRef: "FR-3.2-004",
        section: "3.2 Result table",
        text: "Selecting a row does not modify data",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-004.02",
        prdRef: "FR-3.2-004",
        section: "3.2 Result table",
        text: "Rows are read-only",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-004.03",
        prdRef: "FR-3.2-004",
        section: "3.2 Result table",
        text: "Hyperlinks appear only on columns that support further detail",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-005.01",
        prdRef: "FR-3.2-005",
        section: "3.2 Result table",
        text: "The total number of matching records is displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-024"],
        status: "flagged",
      },
      {
        id: "FR-3.2-005.02",
        prdRef: "FR-3.2-005",
        section: "3.2 Result table",
        text: "The total counts only first-level rows and ignores 2nd and 3rd level",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-028"],
        status: "flagged",
      },
      {
        id: "FR-3.2-005.03",
        prdRef: "FR-3.2-005",
        section: "3.2 Result table",
        text: "The total represents the complete result set, not the current page",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-005.04",
        prdRef: "FR-3.2-005",
        section: "3.2 Result table",
        text: "The total updates after every successful search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-006.01",
        prdRef: "FR-3.2-006",
        section: "3.2 Result table / Display as",
        text: "Single-select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-024"],
        status: "flagged",
      },
      {
        id: "FR-3.2-006.02",
        prdRef: "FR-3.2-006",
        section: "3.2 Result table / Display as",
        text: "Default from the user preference in the Global User/Group/Role module; if none, CNY",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-020"],
        status: "flagged",
      },
      {
        id: "FR-3.2-006.03",
        prdRef: "FR-3.2-006",
        section: "3.2 Result table / Display as",
        text: "Options: CNY, USD, KRW, Original",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-032"],
        status: "flagged",
      },
      {
        id: "FR-3.2-006.04",
        prdRef: "FR-3.2-006",
        section: "3.2 Result table / Display as",
        text: "The option list must be configurable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-006.05",
        prdRef: "FR-3.2-006",
        section: "3.2 Result table / Display as",
        text: "The selection applies consistently throughout the search request",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-006.06",
        prdRef: "FR-3.2-006",
        section: "3.2 Result table / Display as",
        text: "The selection remains unchanged until modified",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.2-006.07",
        prdRef: "FR-3.2-006",
        section: "3.2 Result table / Display as",
        text: "Clicking outside closes the dropdown and keeps the selection (tagged LCBO-P2 only)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "flagged",
      },
      {
        id: "FR-3.2-006.08",
        prdRef: "FR-3.2-006",
        section: "3.2 Result table / Display as",
        text: "After selecting an option the dropdown closes and the value shows on the filter chip (tagged LCBO-P2 only)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "flagged",
      },
      {
        id: "FR-3.3-001.A01",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Bill Time' is sortable; default sort, latest to earliest (descending); secondary fallback sort 1st: descending",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: ["TRK-006"],
        status: "flagged",
      },
      {
        id: "FR-3.3-001.A02",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Settle time' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A03",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Order ID' is sortable; secondary fallback sort 2nd: ascending",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A04",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Status' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A05",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Main Order ID' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A06",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Player name' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A07",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Betting IP' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A08",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Original Currency' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A09",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Gross amount' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A10",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Wagered' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A11",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Valid Wagered' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A12",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Jackpot settlement' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A13",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Jackpot contribute' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A14",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Jackpot payout' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A15",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'PID' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A16",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Platform Type' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A17",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Game Type' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A18",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Play Type' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A19",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Round ID' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A20",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Video ID / Room Number' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.A21",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case A",
        text: "Column 'Device' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B01",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Start Time' is sortable; default sort, latest to earliest (descending); secondary fallback sort 1st: descending",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: ["TRK-006"],
        status: "flagged",
      },
      {
        id: "FR-3.3-001.B02",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'End Time' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B03",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Scene ID' is not sortable (no sort icon on hover); secondary fallback sort 2nd: ascending (printed on a non-sortable column) printed in the PRD",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: ["TRK-036"],
        status: "flagged",
      },
      {
        id: "FR-3.3-001.B04",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Room Number' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B05",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Player name' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B06",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Original Currency' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B07",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Wagered' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B08",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Bullet Count' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: ["TRK-036"],
        status: "flagged",
      },
      {
        id: "FR-3.3-001.B09",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Gross Amount' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B10",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Jackpot settlement' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B11",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Jackpot contribute' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B12",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Jackpot payout' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B13",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'PID' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B14",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Game Type' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B15",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Device' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.B16",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / Case B",
        text: "Column 'Game result' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.01",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Users can sort supported columns",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.02",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Each sortable column supports ascending and descending",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.03",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Clicking the column header toggles the sort direction",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-030"],
        status: "flagged",
      },
      {
        id: "FR-3.3-001.04",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Only one column is actively sorted at a time",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.05",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "The active sort column is visually indicated",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.06",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "The active sort direction is visually indicated",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.07",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Default sorting applies whenever no user-defined sorting exists",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.08",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Sorting is performed against the complete result set",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.09",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Sorting resets pagination to page 1",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.10",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Changing sorting does not modify search criteria",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.11",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Sorting stays active after subsequent searches until changed by the user",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.12",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Sorting does not affect exported data ordering unless the Export module says so",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.13",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "For tables with two or more row levels, sorting does not affect second-level or lower rows",
        scope: "excluded",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-028"],
        status: "excluded",
      },
      {
        id: "FR-3.3-001.14",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Hovering a column header shows the sort icon; click for ascending (up arrow), click again for descending (down arrow)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: ["TRK-030"],
        status: "flagged",
      },
      {
        id: "FR-3.3-001.15",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "No sort icon is shown when hovering a non-sortable column",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.3-001.16",
        prdRef: "FR-3.3-001",
        section: "3.3 Sorting / behaviour",
        text: "Equal values in the sorted column fall back to the 1st fallback sort; if the chosen column is the 1st fallback, the 2nd fallback applies; each fallback follows its designated direction",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["A", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.4-001.01",
        prdRef: "FR-3.4-001",
        section: "3.4 Data loading / Loading state",
        text: "A loading indicator is shown while results load (Phase 1)",
        scope: "excluded",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "excluded",
      },
      {
        id: "FR-3.4-001.02",
        prdRef: "FR-3.4-001",
        section: "3.4 Data loading / Loading state",
        text: "Users cannot perform conflicting actions during loading where applicable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.4-001.03",
        prdRef: "FR-3.4-001",
        section: "3.4 Data loading / Loading state",
        text: "The loading indicator disappears immediately after loading completes",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.4-001.04",
        prdRef: "FR-3.4-001",
        section: "3.4 Data loading / Loading state",
        text: "Loading behaviour complies with the Global UX Specification (not provided)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-018"],
        status: "flagged",
      },
      {
        id: "FR-3.4-001.05",
        prdRef: "FR-3.4-001",
        section: "3.4 Data loading / Loading state",
        text: "A skeleton loading state is displayed while page data is fetched",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.4-001.06",
        prdRef: "FR-3.4-001",
        section: "3.4 Data loading / Loading state",
        text: "The Exchange rate button is displayed during loading",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-023"],
        status: "flagged",
      },
      {
        id: "FR-3.4-001.07",
        prdRef: "FR-3.4-001",
        section: "3.4 Data loading / Loading state",
        text: "Display currency, Grand total and Export buttons are hidden while the table loads",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-023"],
        status: "flagged",
      },
      {
        id: "FR-3.4-002.01",
        prdRef: "FR-3.4-002",
        section: "3.4 Data loading / Incremental loading",
        text: "Only the data for the current page is retrieved, except where caching or prefetching is configured",
        scope: "main",
        layers: ["api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.4-002.02",
        prdRef: "FR-3.4-002",
        section: "3.4 Data loading / Incremental loading",
        text: "Adjacent pages may be preloaded to improve navigation",
        scope: "main",
        layers: ["api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.4-002.03",
        prdRef: "FR-3.4-002",
        section: "3.4 Data loading / Incremental loading",
        text: "Prefetching does not change the displayed dataset",
        scope: "main",
        layers: ["api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-3.4-002.04",
        prdRef: "FR-3.4-002",
        section: "3.4 Data loading / Incremental loading",
        text: "Prefetching is transparent to the user",
        scope: "main",
        layers: ["api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4-INTRO.01",
        prdRef: "FR-4",
        section: "4 Game result pop-up",
        text: "The pop-up opens from the player name / Game result hyperlink in the result table and is available only for Fish Hunter and Ocean Hunter records",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-007", "TRK-047"],
        status: "flagged",
      },
      {
        id: "FR-4.1-INTRO.01",
        prdRef: "FR-4.1",
        section: "4 Game result pop-up / 4.1 Search",
        text: "Pop-up search offers Player Name and Order ID, both shown by default and not mandatory; input is validated before search; criteria remain until modified or reset",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.01",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Text input search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.02",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Default selection: empty",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.03",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Maximum 10 keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.04",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Prefix Matching is inactive by default",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-014"],
        status: "flagged",
      },
      {
        id: "FR-4.1-001.05",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Prefix Matching inactive: exact match, case-insensitive (e.g. 'Dave' matches Dave, DAVE, daVe but not Dave123 or eezeDave)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.06",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Prefix Matching active: prefix match on the beginning characters, case-insensitive",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.07",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Keywords remain unchanged until modified by the user",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.08",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Characters $ @ # are not supported in keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.09",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Pressing Space converts the typed text into a tag pill; the user can enter further keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.10",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "At 10 keywords (limit includes other fields): informational message, text input disabled until a tag is removed; tags removable with Backspace/Delete or X on hover",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.11",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Condition dropdown: Match ANY (OR, default) or Match ALL (AND)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.12",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "'Clear' button clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.13",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Enter or click outside the search panel (marked TBC) collapses it; applied keywords shown, max 2 pills plus a +N badge, 256px ellipsis, click re-expands, X clears all",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-015"],
        status: "flagged",
      },
      {
        id: "FR-4.1-001.14",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Deleting keywords: hover X, or select with arrow keys/click then Backspace/Delete; tags cannot be edited",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-001.15",
        prdRef: "FR-4.1-001",
        section: "4 Game result pop-up / Player Name",
        text: "Multi-field search with category buttons and $ @ # prefixes as for the other search fields",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.01",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Text input search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.02",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Default selection: empty",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.03",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Maximum 10 keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.04",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Search logic: exact match, case-insensitive",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.05",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Keywords remain unchanged until modified by the user",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.06",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Characters $ @ # are not supported in keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.07",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Pressing Space converts the typed text into a tag pill; the user can enter further keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.08",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "At 10 keywords: limit shown with an informational message, text input disabled until a tag is removed; tags removable with Backspace/Delete or the X icon on hover",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.09",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Condition dropdown updates the query logic for active tags: Match ANY (OR, default) or Match ALL (AND)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.10",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "'Clear' button clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.11",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Enter or click outside the search panel collapses it and shows applied keywords: max 2 tag pills, the rest as a numeric badge (e.g. +8); a tag wider than 256px is truncated with an ellipsis; clicking the input bar re-expands the panel; X clears all keywords",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.12",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Deleting keywords: hover a tag and click X; or select a tag with the arrow keys or a click (solid block) and press Backspace/Delete; tags can be selected and deleted, not edited",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-002.13",
        prdRef: "FR-4.1-002",
        section: "4 Game result pop-up / Order ID",
        text: "Multi-field search: several filter types can be searched at once and share the 10-keyword limit; the user picks a field with a category button or by typing a prefix ($ = order-type IDs, @ = names, # = round/game/event IDs, remark, IP, email), which is inserted highlighted in blue; no prefix searches every attribute in the panel",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-003.01",
        prdRef: "FR-4.1-003",
        section: "4 Game result pop-up / Reset",
        text: "Reset restores all filters to default",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-009", "TRK-042"],
        status: "flagged",
      },
      {
        id: "FR-4.1-003.02",
        prdRef: "FR-4.1-003",
        section: "4 Game result pop-up / Reset",
        text: "Reset clears all validation messages",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-009"],
        status: "flagged",
      },
      {
        id: "FR-4.1-003.03",
        prdRef: "FR-4.1-003",
        section: "4 Game result pop-up / Reset",
        text: "Reset does not automatically execute a search",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-009"],
        status: "flagged",
      },
      {
        id: "FR-4.1-004.01",
        prdRef: "FR-4.1-004",
        section: "4 Game result pop-up / Validation",
        text: "Mandatory fields must contain valid values before search is enabled",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-004.02",
        prdRef: "FR-4.1-004",
        section: "4 Game result pop-up / Validation",
        text: "Invalid mandatory fields are highlighted",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-004.03",
        prdRef: "FR-4.1-004",
        section: "4 Game result pop-up / Validation",
        text: "Validation errors are shown immediately after input where applicable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-004.04",
        prdRef: "FR-4.1-004",
        section: "4 Game result pop-up / Validation",
        text: "All filter values are validated before submit",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-004.05",
        prdRef: "FR-4.1-004",
        section: "4 Game result pop-up / Validation",
        text: "Invalid filter combinations prevent search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-004.06",
        prdRef: "FR-4.1-004",
        section: "4 Game result pop-up / Validation",
        text: "Validation failures do not execute database queries",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-004.07",
        prdRef: "FR-4.1-004",
        section: "4 Game result pop-up / Validation",
        text: "Validation messages identify the field causing the error",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-005.01",
        prdRef: "FR-4.1-005",
        section: "4 Game result pop-up / Permission",
        text: "Users may only search data within their authorised PID scope",
        scope: "main",
        layers: ["api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-005.02",
        prdRef: "FR-4.1-005",
        section: "4 Game result pop-up / Permission",
        text: "Unauthorised filter values are rejected",
        scope: "main",
        layers: ["api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-005.03",
        prdRef: "FR-4.1-005",
        section: "4 Game result pop-up / Permission",
        text: "Permission validation occurs before the query executes",
        scope: "main",
        layers: ["api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-006.01",
        prdRef: "FR-4.1-006",
        section: "4 Game result pop-up / Search query",
        text: "Search is initiated by the Apply button (PRD also says 'Search' for Phase 1)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-006.02",
        prdRef: "FR-4.1-006",
        section: "4 Game result pop-up / Search query",
        text: "The button stays disabled while validation errors exist",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-006.03",
        prdRef: "FR-4.1-006",
        section: "4 Game result pop-up / Search query",
        text: "Results replace previously displayed results",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-006.04",
        prdRef: "FR-4.1-006",
        section: "4 Game result pop-up / Search query",
        text: "Criteria stay visible after the search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-007.01",
        prdRef: "FR-4.1-007",
        section: "4 Game result pop-up / No results",
        text: "No matching records: an empty state message is shown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-007.02",
        prdRef: "FR-4.1-007",
        section: "4 Game result pop-up / No results",
        text: "Applied criteria remain visible",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-007.03",
        prdRef: "FR-4.1-007",
        section: "4 Game result pop-up / No results",
        text: "The user can change filters without refreshing",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-008.01",
        prdRef: "FR-4.1-008",
        section: "4 Game result pop-up / Search failure",
        text: "A failed request shows an error message",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-008.02",
        prdRef: "FR-4.1-008",
        section: "4 Game result pop-up / Search failure",
        text: "Existing criteria remain unchanged",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-008.03",
        prdRef: "FR-4.1-008",
        section: "4 Game result pop-up / Search failure",
        text: "Previous results are not removed until a successful search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.1-008.04",
        prdRef: "FR-4.1-008",
        section: "4 Game result pop-up / Search failure",
        text: "The user can retry without re-entering criteria",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-001.01",
        prdRef: "FR-4.2-001",
        section: "4 Game result pop-up / 4.2 Result table",
        text: "By default the pop-up shows all related records in the selected scene",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-001.02",
        prdRef: "FR-4.2-001",
        section: "4 Game result pop-up / 4.2 Result table",
        text: "After a search the pop-up shows the matching search results",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-001.03",
        prdRef: "FR-4.2-001",
        section: "4 Game result pop-up / 4.2 Result table",
        text: "Each row represents a single record",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-001.04",
        prdRef: "FR-4.2-001",
        section: "4 Game result pop-up / 4.2 Result table",
        text: "The table refreshes whenever a new search is executed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-001.05",
        prdRef: "FR-4.2-001",
        section: "4 Game result pop-up / 4.2 Result table",
        text: "Previous records are replaced after a successful search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-001.06",
        prdRef: "FR-4.2-001",
        section: "4 Game result pop-up / 4.2 Result table",
        text: "The table supports pagination",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-026"],
        status: "flagged",
      },
      {
        id: "FR-4.2-001.07",
        prdRef: "FR-4.2-001",
        section: "4 Game result pop-up / 4.2 Result table",
        text: "'Jackpot details' and 'Weapon prize details' tables are not shown when they have no related records",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-026"],
        status: "flagged",
      },
      {
        id: "FR-4.2-002.G01",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Bill Time' (primary, fixed width, frozen (pinned)): Scene start time of the record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G02",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Order ID' (primary, fixed width, frozen (pinned)): Unique identifier of the order record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G03",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Scene ID' (primary, fixed width): Unique identifier of a FH/OH scene record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G04",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Room Number' (primary, dynamic width): Room ID of the FH/OH game",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G05",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Room Ratio' (primary, dynamic width): Ratio of return of the FH/OH game room",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G06",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Player name' (primary, dynamic width): Unique player identifier within a PID",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G07",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Prey Type' (primary, fixed width): Icon of the prey (= Fish Type for Ocean Hunter); icon source still to be sorted out",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G08",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Prey ID' (secondary, fixed width, same column as preyType): ID of the prey (= Fish Code for Ocean Hunter)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-027"],
        status: "flagged",
      },
      {
        id: "FR-4.2-002.G09",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Wagered' (primary, dynamic width, decimal-places setting applies): Stake amount of the order",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G10",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Gross Amount' (primary, dynamic width, decimal-places setting applies, negative-value setting applies): Player win/loss from gameplay only; positive = player wins, negative = player loses (excludes jackpot, events, tips). Gross = normal game payout - wagered",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G11",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Jackpot Commission' (primary, dynamic width, decimal-places setting applies): Amount contributed to the jackpot prize",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G12",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Jackpot Commission %' (primary, dynamic width, decimal-places setting applies): Percentage of the order contributed to the jackpot prize",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G13",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Jackpot payout' (primary, dynamic width, decimal-places setting applies): Amount paid from the jackpot",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G14",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Hit Status' (primary, fixed width): Whether the bullet hit the prey",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.G15",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / General order records",
        text: "Column 'Device' (primary, dynamic width): Device platform used (PC or Mobile)",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.J01",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Jackpot details",
        text: "Column 'Bill Time' (primary, fixed width, frozen (pinned)): Scene start time of the record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.J02",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Jackpot details",
        text: "Column 'Order ID' (primary, fixed width, frozen (pinned)): Unique identifier of the order record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.J03",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Jackpot details",
        text: "Column 'Scene ID' (primary, fixed width): Unique identifier of a FH/OH scene record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.J04",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Jackpot details",
        text: "Column 'Room Number' (primary, dynamic width): Room ID of the FH/OH game",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.J05",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Jackpot details",
        text: "Column 'Room Ratio' (primary, dynamic width): Ratio of return of the room",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.J06",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Jackpot details",
        text: "Column 'Player name' (primary, dynamic width): Unique player identifier within a PID",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.J07",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Jackpot details",
        text: "Column 'Jackpot Payout' (primary, dynamic width, decimal-places setting applies): Jackpot amount of the order",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.J08",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Jackpot details",
        text: "Column 'Prize Level' (primary, dynamic width): Jackpot level",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.W01",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Weapon prize details",
        text: "Column 'Bill Time' (primary, fixed width, frozen (pinned)): Scene start time of the record",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.W02",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Weapon prize details",
        text: "Column 'Room Number' (primary, dynamic width): Room ID of the FH/OH game",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.W03",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Weapon prize details",
        text: "Column 'Room Ratio' (primary, dynamic width): Ratio of return of the room",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.W04",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Weapon prize details",
        text: "Column 'Player name' (primary, dynamic width): Unique player identifier within a PID",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.W05",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Weapon prize details",
        text: "Column 'Weapon ID' (primary, fixed width): Unique weapon identifier",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.W06",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Weapon prize details",
        text: "Column 'Weapon Level' (secondary, fixed width, same column as weaponId): Level of the weapon",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-027"],
        status: "flagged",
      },
      {
        id: "FR-4.2-002.W07",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Weapon prize details",
        text: "Column 'Power' (primary, dynamic width): Multiplier compared with a normal bullet",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-002.W08",
        prdRef: "FR-4.2-002",
        section: "4 Game result pop-up / Weapon prize details",
        text: "Column 'Weapon Hunt Credit' (primary, dynamic width, decimal-places setting applies): Hunted value using the weapon prize",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-003.01",
        prdRef: "FR-4.2-003",
        section: "4 Game result pop-up",
        text: "The table refreshes after every successful search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-003.02",
        prdRef: "FR-4.2-003",
        section: "4 Game result pop-up",
        text: "Pagination resets to page 1 after a new search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-003.03",
        prdRef: "FR-4.2-003",
        section: "4 Game result pop-up",
        text: "The selected sorting remains after a new search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-003.04",
        prdRef: "FR-4.2-003",
        section: "4 Game result pop-up",
        text: "Updated results replace the previous dataset",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-004.01",
        prdRef: "FR-4.2-004",
        section: "4 Game result pop-up",
        text: "Selecting a row does not modify data",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-004.02",
        prdRef: "FR-4.2-004",
        section: "4 Game result pop-up",
        text: "Rows are read-only",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-004.03",
        prdRef: "FR-4.2-004",
        section: "4 Game result pop-up",
        text: "Hyperlinks only on columns that support further detail",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-005.01",
        prdRef: "FR-4.2-005",
        section: "4 Game result pop-up",
        text: "Total number of matching records is displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-026"],
        status: "flagged",
      },
      {
        id: "FR-4.2-005.02",
        prdRef: "FR-4.2-005",
        section: "4 Game result pop-up",
        text: "Total counts only first-level rows",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-005.03",
        prdRef: "FR-4.2-005",
        section: "4 Game result pop-up",
        text: "Total represents the complete result set, not the current page",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-005.04",
        prdRef: "FR-4.2-005",
        section: "4 Game result pop-up",
        text: "Total updates after every successful search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-006.01",
        prdRef: "FR-4.2-006",
        section: "4 Game result pop-up / Display as",
        text: "Single-select dropdown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-006.02",
        prdRef: "FR-4.2-006",
        section: "4 Game result pop-up / Display as",
        text: "Default from user preference; if none, CNY",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-006.03",
        prdRef: "FR-4.2-006",
        section: "4 Game result pop-up / Display as",
        text: "Options: CNY, USD, KRW, Original",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-006.04",
        prdRef: "FR-4.2-006",
        section: "4 Game result pop-up / Display as",
        text: "The option list must be configurable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-006.05",
        prdRef: "FR-4.2-006",
        section: "4 Game result pop-up / Display as",
        text: "The selection applies consistently throughout the search request",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-006.06",
        prdRef: "FR-4.2-006",
        section: "4 Game result pop-up / Display as",
        text: "The selection remains unchanged until modified",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-006.07",
        prdRef: "FR-4.2-006",
        section: "4 Game result pop-up / Display as",
        text: "Clicking outside closes the dropdown and keeps the selection (tagged LCBO-P2 only)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.2-006.08",
        prdRef: "FR-4.2-006",
        section: "4 Game result pop-up / Display as",
        text: "After selecting an option the dropdown closes and the value shows on the chip (tagged LCBO-P2 only)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G01",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Bill Time' is sortable; default sort, latest to earliest (descending); secondary fallback sort 1st: descending",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G02",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Order ID' is sortable; secondary fallback sort 2nd: ascending",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G03",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Scene ID' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G04",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Room Number' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G05",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Room Ratio' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G06",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Player name' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G07",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Prey Type' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G08",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Prey ID' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-036"],
        status: "flagged",
      },
      {
        id: "FR-4.3-001.G09",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Wagered' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G10",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Gross Amount' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G11",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Jackpot Commission' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G12",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Jackpot Commission %' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G13",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Jackpot payout' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G14",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Hit Status' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.G15",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 General order records",
        text: "Column 'Device' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.J01",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Jackpot details",
        text: "Column 'Bill Time' is sortable; default sort, latest to earliest (descending); secondary fallback sort 1st: descending",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.J02",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Jackpot details",
        text: "Column 'Order ID' is sortable; secondary fallback sort 2nd: ascending",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.J03",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Jackpot details",
        text: "Column 'Scene ID' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.J04",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Jackpot details",
        text: "Column 'Room Number' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.J05",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Jackpot details",
        text: "Column 'Room Ratio' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.J06",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Jackpot details",
        text: "Column 'Player name' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.J07",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Jackpot details",
        text: "Column 'Jackpot Payout' is sortable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.J08",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Jackpot details",
        text: "Column 'Prize Level' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.W01",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Weapon prize details",
        text: "Column 'Bill Time' is sortable; default sort, latest to earliest (descending); secondary fallback sort 1st: descending",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.W02",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Weapon prize details",
        text: "Column 'Room Number' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.W03",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Weapon prize details",
        text: "Column 'Room Ratio' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.W04",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Weapon prize details",
        text: "Column 'Player name' is not sortable (no sort icon on hover); secondary fallback sort 2nd: ascending (printed on a non-sortable column) printed in the PRD",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-036"],
        status: "flagged",
      },
      {
        id: "FR-4.3-001.W05",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Weapon prize details",
        text: "Column 'Weapon ID' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.W06",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Weapon prize details",
        text: "Column 'Weapon Level' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.W07",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Weapon prize details",
        text: "Column 'Power' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.W08",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 Weapon prize details",
        text: "Column 'Weapon Hunt Credit' is not sortable (no sort icon on hover)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.01",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Users can sort supported columns",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.02",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Each sortable column supports ascending and descending",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.03",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Clicking the column header toggles the sort direction",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.04",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Only one column is actively sorted at a time",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.05",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "The active sort column is visually indicated",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.06",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "The active sort direction is visually indicated",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.07",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Default sorting applies whenever no user-defined sorting exists",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.08",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Sorting is performed against the complete result set",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.09",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Sorting resets pagination to page 1",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.10",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Changing sorting does not modify search criteria",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.11",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Sorting stays active after subsequent searches until changed by the user",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.12",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Sorting does not affect exported data ordering unless the Export module says so",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.13",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "For tables with two or more row levels, sorting does not affect second-level or lower rows",
        scope: "excluded",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "excluded",
      },
      {
        id: "FR-4.3-001.14",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Hovering a column header shows the sort icon; click for ascending (up arrow), click again for descending (down arrow)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.15",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "No sort icon is shown when hovering a non-sortable column",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.3-001.16",
        prdRef: "FR-4.3-001",
        section: "4 Game result pop-up / 4.3 behaviour",
        text: "Equal values in the sorted column fall back to the 1st fallback sort; if the chosen column is the 1st fallback, the 2nd fallback applies; each fallback follows its designated direction",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.4-001.01",
        prdRef: "FR-4.4-001",
        section: "4 Game result pop-up / 4.4 Loading",
        text: "A loading indicator is shown while results load (Phase 1)",
        scope: "excluded",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "excluded",
      },
      {
        id: "FR-4.4-001.02",
        prdRef: "FR-4.4-001",
        section: "4 Game result pop-up / 4.4 Loading",
        text: "No conflicting actions during loading where applicable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.4-001.03",
        prdRef: "FR-4.4-001",
        section: "4 Game result pop-up / 4.4 Loading",
        text: "The loading indicator disappears immediately after loading",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.4-001.04",
        prdRef: "FR-4.4-001",
        section: "4 Game result pop-up / 4.4 Loading",
        text: "Loading complies with the Global UX Specification (not provided)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-018"],
        status: "flagged",
      },
      {
        id: "FR-4.4-001.05",
        prdRef: "FR-4.4-001",
        section: "4 Game result pop-up / 4.4 Loading",
        text: "A skeleton loading state is displayed while page data is fetched",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.4-001.06",
        prdRef: "FR-4.4-001",
        section: "4 Game result pop-up / 4.4 Loading",
        text: "The Exchange rate button is displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.4-001.07",
        prdRef: "FR-4.4-001",
        section: "4 Game result pop-up / 4.4 Loading",
        text: "Display currency, Grand total and Export buttons are hidden while loading (copied from the main page)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-4.4-002.01",
        prdRef: "FR-4.4-002",
        section:
          "4 Game result pop-up / 4.4 Incremental loading (PRD title repeats 'Loading State')",
        text: "Only the data for the current page is retrieved, except where caching or prefetching is configured",
        scope: "main",
        layers: ["api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.4-002.02",
        prdRef: "FR-4.4-002",
        section:
          "4 Game result pop-up / 4.4 Incremental loading (PRD title repeats 'Loading State')",
        text: "Adjacent pages may be preloaded",
        scope: "main",
        layers: ["api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.4-002.03",
        prdRef: "FR-4.4-002",
        section:
          "4 Game result pop-up / 4.4 Incremental loading (PRD title repeats 'Loading State')",
        text: "Prefetching does not change the displayed dataset",
        scope: "main",
        layers: ["api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.4-002.04",
        prdRef: "FR-4.4-002",
        section:
          "4 Game result pop-up / 4.4 Incremental loading (PRD title repeats 'Loading State')",
        text: "Prefetching is transparent to the user",
        scope: "main",
        layers: ["api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.5-001.01",
        prdRef: "FR-4.5-001",
        section: "4 Game result pop-up / 4.5 Pop-up behaviour",
        text: "The user can close the pop-up without refreshing the search result",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.5-001.02",
        prdRef: "FR-4.5-001",
        section: "4 Game result pop-up / 4.5 Pop-up behaviour",
        text: "Closing preserves search filters",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.5-001.03",
        prdRef: "FR-4.5-001",
        section: "4 Game result pop-up / 4.5 Pop-up behaviour",
        text: "Closing preserves pagination",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.5-001.04",
        prdRef: "FR-4.5-001",
        section: "4 Game result pop-up / 4.5 Pop-up behaviour",
        text: "Closing preserves sorting",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.5-001.05",
        prdRef: "FR-4.5-001",
        section: "4 Game result pop-up / 4.5 Pop-up behaviour",
        text: "Opening does not trigger another search request unless more data is required",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.5-001.06",
        prdRef: "FR-4.5-001",
        section: "4 Game result pop-up / 4.5 Pop-up behaviour",
        text: "Clicking outside the pop-up closes it",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-4.5-002.01",
        prdRef: "FR-4.5-002",
        section: "4 Game result pop-up / 4.5 Exit",
        text: "Exit button includes 'Done', 'Back' and 'X'",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-4.5-002.02",
        prdRef: "FR-4.5-002",
        section: "4 Game result pop-up / 4.5 Exit",
        text: "Exit returns the user to the Main Page",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-4.5-002.03",
        prdRef: "FR-4.5-002",
        section: "4 Game result pop-up / 4.5 Exit",
        text: "On Exit the system navigates back to the Main Page",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-4.5-002.04",
        prdRef: "FR-4.5-002",
        section: "4 Game result pop-up / 4.5 Exit",
        text: "The Main Page keeps the previously applied filter criteria",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-4.5-002.05",
        prdRef: "FR-4.5-002",
        section: "4 Game result pop-up / 4.5 Exit",
        text: "Retained filters are restored automatically on return",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-5-001.00",
        prdRef: "FR-5-001",
        section: "5 Exchange rate pop-up",
        text: "An Exchange Rate icon is displayed on the page; clicking it opens a pop-up with the applicable KRW, CNY and USD rates for a selectable date",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-001.01",
        prdRef: "FR-5-001",
        section: "5 Exchange rate pop-up",
        text: "Clicking the Exchange Rate icon displays the exchange rate table",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-001.02",
        prdRef: "FR-5-001",
        section: "5 Exchange rate pop-up",
        text: "Three columns: '1 KRW =', '1 CNY =', '1 USD =', showing the rate of each currency against the row currency",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-001.03",
        prdRef: "FR-5-001",
        section: "5 Exchange rate pop-up",
        text: "Row currencies come from the FCURRENCY table in the same fixed order as the Currency filter; KER is shown as KRW",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-001.04",
        prdRef: "FR-5-001",
        section: "5 Exchange rate pop-up",
        text: "Date dropdown: default Today; any date within the past two years can be selected",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: ["TRK-033"],
        status: "flagged",
      },
      {
        id: "FR-5-001.05",
        prdRef: "FR-5-001",
        section: "5 Exchange rate pop-up",
        text: "If today's rate is missing it is backfilled from the nearest historical rate; the daily_rate table keeps exactly one record per day",
        scope: "policy",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-001.06",
        prdRef: "FR-5-001",
        section: "5 Exchange rate pop-up",
        text: "The daily exchange rate from the 3rd party applies to this report's data",
        scope: "policy",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-001.07",
        prdRef: "FR-5-001",
        section: "5 Exchange rate pop-up",
        text: "Selecting a different date reloads the exchange rate matrix",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-001.08",
        prdRef: "FR-5-001",
        section: "5 Exchange rate pop-up",
        text: "Loading state: a skeleton is displayed while the table data refreshes",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-001.09",
        prdRef: "FR-5-001",
        section: "5 Exchange rate pop-up",
        text: "The displayed rates are not affected by the decimal-places user setting",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-002.01",
        prdRef: "FR-5-002",
        section: "5 Exchange rate pop-up / Pop-up behaviour",
        text: "The user can close the pop-up without refreshing the search result",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-002.02",
        prdRef: "FR-5-002",
        section: "5 Exchange rate pop-up / Pop-up behaviour",
        text: "Closing preserves search filters",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-002.03",
        prdRef: "FR-5-002",
        section: "5 Exchange rate pop-up / Pop-up behaviour",
        text: "Closing preserves pagination",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-002.04",
        prdRef: "FR-5-002",
        section: "5 Exchange rate pop-up / Pop-up behaviour",
        text: "Closing preserves sorting",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-002.05",
        prdRef: "FR-5-002",
        section: "5 Exchange rate pop-up / Pop-up behaviour",
        text: "Opening does not trigger another search request unless more data is required",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-002.06",
        prdRef: "FR-5-002",
        section: "5 Exchange rate pop-up / Pop-up behaviour",
        text: "Clicking outside the pop-up closes it",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-5-003.01",
        prdRef: "FR-5-003",
        section: "5 Exchange rate pop-up / Exit",
        text: "Exit button includes 'Done', 'Back' and 'X'",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["exchange"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-5-003.02",
        prdRef: "FR-5-003",
        section: "5 Exchange rate pop-up / Exit",
        text: "Exit returns the user to the Main Page",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["exchange"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-5-003.03",
        prdRef: "FR-5-003",
        section: "5 Exchange rate pop-up / Exit",
        text: "On Exit the system navigates back to the Main Page",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["exchange"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-5-003.04",
        prdRef: "FR-5-003",
        section: "5 Exchange rate pop-up / Exit",
        text: "The Main Page keeps the previously applied filter criteria",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["exchange"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-5-003.05",
        prdRef: "FR-5-003",
        section: "5 Exchange rate pop-up / Exit",
        text: "Retained filters are restored automatically on return",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["exchange"],
        tbc: !1,
        tracker: ["TRK-025"],
        status: "flagged",
      },
      {
        id: "FR-6-001.00",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up",
        text: "The pop-up shows the grand total and a total per currency for key performance items",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: ["TRK-031"],
        status: "flagged",
      },
      {
        id: "FR-6-001.A01",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case A items",
        text: "Case A item 1: Gross amount (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.A02",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case A items",
        text: "Case A item 2: Valid wagered (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.A03",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case A items",
        text: "Case A item 3: Wagered (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.A04",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case A items",
        text: "Case A item 4: Jackpot settlement (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.A05",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case A items",
        text: "Case A item 5: Jackpot contribute (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.A06",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case A items",
        text: "Case A item 6: Jackpot payout (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "A"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.B01",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case B items",
        text: "Case B item 1: Gross amount (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.B02",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case B items",
        text: "Case B item 2: Wagered (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.B03",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case B items",
        text: "Case B item 3: Jackpot settlement (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.B04",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case B items",
        text: "Case B item 4: Jackpot contribute (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.B05",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Case B items",
        text: "Case B item 5: Jackpot payout (decimal-places and negative-value settings apply)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "B"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.01",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "The per-currency breakdown is based on the selection in the Currency filter",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.02",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "If CNY, USD or KRW is selected in 'Display as', a Total is shown and includes all values of the selected currency portions (affected by the Currency filter, e.g. only GBP selected means the total covers GBP only); if Original is selected the Total is not shown",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.03",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "Columns appear in the order defined above",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.04",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "Column visibility respects user permissions",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.05",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "Financial data supports up to 13 digits and 4 decimals, is displayed in the 'Display as' currency, headers carry the currency label, 'Original' shows the label ORD, decimals are configurable",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: ["TRK-032"],
        status: "flagged",
      },
      {
        id: "FR-6-001.06",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "Numeric data supports up to 13 digits",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-001.07",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "Empty value format (Phase 1 wording; superseded for GDC by row 8)",
        scope: "excluded",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: [],
        status: "excluded",
      },
      {
        id: "FR-6-001.08",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "Display markers: empty = '-', null = 'null', not applicable = 'N/A', restricted = '******'",
        scope: "main",
        layers: ["ui", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: ["TRK-029"],
        status: "flagged",
      },
      {
        id: "FR-6-001.09",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "The user can select the decimal places displayed (SBLC-1338)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: ["TRK-020"],
        status: "flagged",
      },
      {
        id: "FR-6-001.10",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "The user can select the display colour for negative values (SBLC-1337)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: ["TRK-020"],
        status: "flagged",
      },
      {
        id: "FR-6-001.11",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "The user can select the negative format, () or -",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: ["TRK-020"],
        status: "flagged",
      },
      {
        id: "FR-6-001.12",
        prdRef: "FR-6-001",
        section: "6 Grand total pop-up / Behaviour",
        text: "Values between -1 and 1 are shown per the decimal-places and negative-format settings using the '~' rounding table (e.g. 0.0008 at 0 decimals shows ~1; -0.0005 at 4 decimals with () shows (0.0005))",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal", "main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-002.01",
        prdRef: "FR-6-002",
        section:
          "6 Grand total pop-up / Pop-up behaviour (printed ID FR-6-002)",
        text: "The user can close the pop-up without refreshing the search result",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-002.02",
        prdRef: "FR-6-002",
        section:
          "6 Grand total pop-up / Pop-up behaviour (printed ID FR-6-002)",
        text: "Closing preserves search filters",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-002.03",
        prdRef: "FR-6-002",
        section:
          "6 Grand total pop-up / Pop-up behaviour (printed ID FR-6-002)",
        text: "Closing preserves pagination",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-002.04",
        prdRef: "FR-6-002",
        section:
          "6 Grand total pop-up / Pop-up behaviour (printed ID FR-6-002)",
        text: "Closing preserves sorting",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-002.05",
        prdRef: "FR-6-002",
        section:
          "6 Grand total pop-up / Pop-up behaviour (printed ID FR-6-002)",
        text: "Opening does not trigger another search request unless more data is required",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-002.06",
        prdRef: "FR-6-002",
        section:
          "6 Grand total pop-up / Pop-up behaviour (printed ID FR-6-002)",
        text: "Clicking outside the pop-up closes it",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-6-003.01",
        prdRef: "FR-6-002",
        section: "6 Grand total pop-up / Exit (printed ID FR-6-002, duplicate)",
        text: "Exit button includes 'Done', 'Back' and 'X'",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: ["TRK-025", "TRK-038"],
        status: "flagged",
      },
      {
        id: "FR-6-003.02",
        prdRef: "FR-6-002",
        section: "6 Grand total pop-up / Exit (printed ID FR-6-002, duplicate)",
        text: "Exit returns the user to the Main Page",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: ["TRK-025", "TRK-038"],
        status: "flagged",
      },
      {
        id: "FR-6-003.03",
        prdRef: "FR-6-002",
        section: "6 Grand total pop-up / Exit (printed ID FR-6-002, duplicate)",
        text: "On Exit the system navigates back to the Main Page",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: ["TRK-025", "TRK-038"],
        status: "flagged",
      },
      {
        id: "FR-6-003.04",
        prdRef: "FR-6-002",
        section: "6 Grand total pop-up / Exit (printed ID FR-6-002, duplicate)",
        text: "The Main Page keeps the previously applied filter criteria",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: ["TRK-025", "TRK-038"],
        status: "flagged",
      },
      {
        id: "FR-6-003.05",
        prdRef: "FR-6-002",
        section: "6 Grand total pop-up / Exit (printed ID FR-6-002, duplicate)",
        text: "Retained filters are restored automatically on return",
        scope: "main",
        layers: ["ui", "state"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: ["TRK-025", "TRK-038"],
        status: "flagged",
      },
      {
        id: "FR-7-001.01",
        prdRef: "FR-7-001",
        section: "7 Pagination",
        text: "Search results are paginated",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-7-001.02",
        prdRef: "FR-7-001",
        section: "7 Pagination",
        text: "Pagination controls are displayed below the table",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-7-001.03",
        prdRef: "FR-7-001",
        section: "7 Pagination",
        text: "The current page is clearly indicated",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-7-001.04",
        prdRef: "FR-7-001",
        section: "7 Pagination",
        text: "Users can navigate to any available page",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-7-001.05",
        prdRef: "FR-7-001",
        section: "7 Pagination",
        text: "Previous and Next navigation is supported",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-7-001.06",
        prdRef: "FR-7-001",
        section: "7 Pagination",
        text: "First and Last page navigation is supported where the UI framework provides it",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-7-001.07",
        prdRef: "FR-7-001",
        section: "7 Pagination",
        text: "Floating pagination, sticky at the bottom centre of the viewport; hides on scroll down and reappears on scroll up or at the bottom of the page (Phase 2)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-044"],
        status: "flagged",
      },
      {
        id: "FR-7-001.08",
        prdRef: "FR-7-001",
        section: "7 Pagination",
        text: "Pagination is not displayed when there is only one page of results (Phase 2)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-7-002.01",
        prdRef: "FR-7-002",
        section: "7 Pagination / Page size",
        text: "Users can select rows per page: default 100, options 25/50/100/200 (LCBO-P1 only)",
        scope: "excluded",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "excluded",
      },
      {
        id: "FR-7-002.02",
        prdRef: "FR-7-002",
        section: "7 Pagination / Page size",
        text: "Changing page size returns to the first page (LCBO-P1 only)",
        scope: "excluded",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "excluded",
      },
      {
        id: "FR-7-002.03",
        prdRef: "FR-7-002",
        section: "7 Pagination / Page size",
        text: "Page size selection persists (LCBO-P1 only)",
        scope: "excluded",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "excluded",
      },
      {
        id: "FR-7-002.04",
        prdRef: "FR-7-002",
        section: "7 Pagination / Page size",
        text: "Rows per page is fixed at 100 (GDC)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "flagged",
      },
      {
        id: "FR-7-003.01",
        prdRef: "FR-7-003",
        section: "7 Pagination",
        text: "Total number of matching records is displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-024"],
        status: "flagged",
      },
      {
        id: "FR-7-003.02",
        prdRef: "FR-7-003",
        section: "7 Pagination",
        text: "Total counts only first-level rows",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-7-003.03",
        prdRef: "FR-7-003",
        section: "7 Pagination",
        text: "Total represents the complete result set, not the current page",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-7-003.04",
        prdRef: "FR-7-003",
        section: "7 Pagination",
        text: "Total updates after every successful search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-8.1-001.01",
        prdRef: "FR-8.1-001",
        section: "8 Error handling and security / Empty state",
        text: "If no records are returned, the table displays an empty state",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-021"],
        status: "flagged",
      },
      {
        id: "FR-8.1-001.02",
        prdRef: "FR-8.1-001",
        section: "8 Error handling and security / Empty state",
        text: "Pagination controls are hidden or disabled when no records exist",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-8.1-001.03",
        prdRef: "FR-8.1-001",
        section: "8 Error handling and security / Empty state",
        text: "Search filters remain available for refinement",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-8.2-001.01",
        prdRef: "FR-8.2-001",
        section: "8 Error handling and security / Error state",
        text: "If table data cannot be loaded, an error message is displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: ["TRK-021"],
        status: "flagged",
      },
      {
        id: "FR-8.2-001.02",
        prdRef: "FR-8.2-001",
        section: "8 Error handling and security / Error state",
        text: "Users can retry without re-entering search criteria",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-8.2-001.03",
        prdRef: "FR-8.2-001",
        section: "8 Error handling and security / Error state",
        text: "Previously displayed results remain visible until a successful refresh, where technically feasible",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-8.2-001.04",
        prdRef: "FR-8.2-001",
        section: "8 Error handling and security / Error state",
        text: "System errors are logged per organisational standards",
        scope: "policy",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-8.3-001.01",
        prdRef: "FR-8.3-001",
        section: "8 Error handling and security / Table security",
        text: "Only records within the user's authorised data scope are displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-8.3-001.02",
        prdRef: "FR-8.3-001",
        section: "8 Error handling and security / Table security",
        text: "Columns the user is not authorised to view are not displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-8.3-001.03",
        prdRef: "FR-8.3-001",
        section: "8 Error handling and security / Table security",
        text: "Sorting is only available on visible columns",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-8.3-001.04",
        prdRef: "FR-8.3-001",
        section: "8 Error handling and security / Table security",
        text: "Pagination operates only on authorised records",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.01",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "The system provides an Export CSV action",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.02",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "Export uses the current search criteria",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.03",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "Export includes only authorised records",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.04",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "Export uses the selected timezone",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.05",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "Export includes all matching records, not only the current page, unless system limits require otherwise",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.06",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "CSV columns correspond to the configured export template",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.07",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "Exported timestamps use the selected timezone",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.08",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "Exported values match those displayed in the application",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.09",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "Exported data preserves source-system precision",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.10",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "Export excludes hidden or unauthorised columns",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-001.11",
        prdRef: "FR-9-001",
        section: "9 CSV export",
        text: "Column order in the CSV matches the UI table",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-002.01",
        prdRef: "FR-9-002",
        section: "9 CSV export",
        text: "Only one CSV export is processed at a time per user",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-002.02",
        prdRef: "FR-9-002",
        section: "9 CSV export",
        text: "Further export requests are rejected while one is in progress",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-002.03",
        prdRef: "FR-9-002",
        section: "9 CSV export",
        text: "The user is informed when an export cannot start",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-002.04",
        prdRef: "FR-9-002",
        section: "9 CSV export",
        text: "Export does not block normal searching",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-002.05",
        prdRef: "FR-9-002",
        section: "9 CSV export",
        text: "Export generation is asynchronous where the architecture supports it",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-003.01",
        prdRef: "FR-9-003",
        section: "9 CSV export (PRD title: 'Export Competition')",
        text: "Users are notified when export generation completes",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-003.02",
        prdRef: "FR-9-003",
        section: "9 CSV export (PRD title: 'Export Competition')",
        text: "Users are informed if generation fails",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-9-003.03",
        prdRef: "FR-9-003",
        section: "9 CSV export (PRD title: 'Export Competition')",
        text: "Failed exports do not affect search results",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["main"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-10-001.01",
        prdRef: "FR-10-001",
        section: "10 Translation",
        text: "English, Simplified Chinese, Traditional Chinese and Korean are supported",
        scope: "stub",
        layers: ["cfg"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-10-001.02",
        prdRef: "FR-10-001",
        section: "10 Translation",
        text: "Default language from user preference; otherwise English",
        scope: "stub",
        layers: ["cfg"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-10-001.03",
        prdRef: "FR-10-001",
        section: "10 Translation",
        text: "Every page element has a translation key",
        scope: "stub",
        layers: ["cfg"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-10-001.04",
        prdRef: "FR-10-001",
        section: "10 Translation",
        text: "Existing keys are reused unless a new one is necessary (consult product)",
        scope: "stub",
        layers: ["cfg"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-10-001.05",
        prdRef: "FR-10-001",
        section: "10 Translation",
        text: "Display values follow the Translation Table; English is the fallback",
        scope: "stub",
        layers: ["cfg"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-10-001.06",
        prdRef: "FR-10-001",
        section: "10 Translation",
        text: "Translation applies to the web page and the exported CSV",
        scope: "stub",
        layers: ["cfg"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-11-001.01",
        prdRef: "FR-11-001",
        section: "11 UI style by brand",
        text: "Lucky, Eeze and PT brands supported (LCBO)",
        scope: "excluded",
        layers: ["ui"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "excluded",
      },
      {
        id: "FR-11-001.02",
        prdRef: "FR-11-001",
        section: "11 UI style by brand",
        text: "UI style follows each environment's brand configuration (LCBO)",
        scope: "excluded",
        layers: ["ui"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "excluded",
      },
      {
        id: "FR-11-001.03",
        prdRef: "FR-11-001",
        section: "11 UI style by brand",
        text: "PT theme is the default when a brand configuration is missing (LCBO)",
        scope: "excluded",
        layers: ["ui"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "excluded",
      },
      {
        id: "FR-11-001.04",
        prdRef: "FR-11-001",
        section: "11 UI style by brand",
        text: "GDC: the same UI applies across all brands",
        scope: "main",
        layers: ["ui"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-037"],
        status: "flagged",
      },
      {
        id: "FR-12-001.01",
        prdRef: "FR-12-001",
        section: "12 Permission",
        text: "Available permissions per page are defined with Permission Key and Scope (BE reference)",
        scope: "policy",
        layers: ["cfg"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-018"],
        status: "flagged",
      },
      {
        id: "FR-12-001.02",
        prdRef: "FR-12-001",
        section: "12 Permission",
        text: "Authorised users (e.g. Root) manage users via Role Management and User Management override (FE reference)",
        scope: "policy",
        layers: ["cfg"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-018"],
        status: "flagged",
      },
      {
        id: "FR-12-002.01",
        prdRef: "FR-012-002",
        section: "12 Permission / Module access",
        text: "Only authenticated users can access",
        scope: "stub",
        layers: ["state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-12-002.02",
        prdRef: "FR-012-002",
        section: "12 Permission / Module access",
        text: "Users without permission are denied access",
        scope: "stub",
        layers: ["state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-12-002.03",
        prdRef: "FR-012-002",
        section: "12 Permission / Module access",
        text: "Access control is validated before page data loads",
        scope: "stub",
        layers: ["state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-12-003.01",
        prdRef: "FR-12-003",
        section: "12 Permission / Data scope",
        text: "Users only view records within their authorised PID scope",
        scope: "main",
        layers: ["api", "ui"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-12-003.02",
        prdRef: "FR-12-003",
        section: "12 Permission / Data scope",
        text: "Search results exclude unauthorised records",
        scope: "main",
        layers: ["api", "ui"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-12-003.03",
        prdRef: "FR-12-003",
        section: "12 Permission / Data scope",
        text: "CSV exports exclude unauthorised records",
        scope: "main",
        layers: ["api", "ui"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-12-003.04",
        prdRef: "FR-12-003",
        section: "12 Permission / Data scope",
        text: "Dropdown values are filtered by authorised PID scope",
        scope: "main",
        layers: ["api", "ui"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "FR-12-004.01",
        prdRef: "FR-12-004",
        section:
          "12 Permission / Search parameter (PRD text repeats module access)",
        text: "Only authenticated users can access",
        scope: "stub",
        layers: ["state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "FR-12-004.02",
        prdRef: "FR-12-004",
        section:
          "12 Permission / Search parameter (PRD text repeats module access)",
        text: "Users without permission are denied access",
        scope: "stub",
        layers: ["state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "FR-12-004.03",
        prdRef: "FR-12-004",
        section:
          "12 Permission / Search parameter (PRD text repeats module access)",
        text: "Access control is validated before page data loads",
        scope: "stub",
        layers: ["state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "AC-001.01",
        prdRef: "AC-001",
        section: "13 Acceptance criteria / Search",
        text: "Given valid criteria, when search executes, matching records (main page and game details page) are displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-001.02",
        prdRef: "AC-001",
        section: "13 Acceptance criteria / Search",
        text: "Given invalid criteria, when search is attempted, validation errors are shown and no search executes",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-001.03",
        prdRef: "AC-001",
        section: "13 Acceptance criteria / Search",
        text: "Given no matching records, when search completes, an empty state is displayed",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-002.01",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by PID",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-002.02",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by start and end time in the selected timezone",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-002.03",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by Game Category",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-002.04",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by Game Type",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !0,
        tracker: ["TRK-001"],
        status: "flagged",
      },
      {
        id: "AC-002.05",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by Device",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-002.06",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by Currency",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-002.07",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by Status",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-002.08",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by YOPLAY Data Category",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-002.09",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by Apply Prod Stat time range",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !0,
        tracker: ["TRK-002"],
        status: "flagged",
      },
      {
        id: "AC-002.10",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by Slot type",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !0,
        tracker: ["TRK-003"],
        status: "flagged",
      },
      {
        id: "AC-002.11",
        prdRef: "AC-002",
        section: "13 Acceptance criteria / Filtering",
        text: "Filter by Order ID, Player Name, Round ID, Betting IP, Main Bill No. and Scene ID independently or across all filters at once",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-003.01",
        prdRef: "AC-003",
        section: "13 Acceptance criteria / Sorting",
        text: "Default sorting is 'Start Time Descending' (conflicts with Case A default, Bill Time)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-006"],
        status: "flagged",
      },
      {
        id: "AC-003.02",
        prdRef: "AC-003",
        section: "13 Acceptance criteria / Sorting",
        text: "Users can change sorting on supported columns",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-003.03",
        prdRef: "AC-003",
        section: "13 Acceptance criteria / Sorting",
        text: "Sorting remains after executing another search",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-004.01",
        prdRef: "AC-004",
        section: "13 Acceptance criteria / Pagination",
        text: "Users can navigate between pages",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-004.02",
        prdRef: "AC-004",
        section: "13 Acceptance criteria / Pagination",
        text: "Users can change page size (Phase 1 only)",
        scope: "excluded",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "excluded",
      },
      {
        id: "AC-004.03",
        prdRef: "AC-004",
        section: "13 Acceptance criteria / Pagination",
        text: "Total record count is displayed correctly",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-005.01",
        prdRef: "AC-005",
        section: "13 Acceptance criteria / Game result pop-up",
        text: "The user can open the pop-up by clicking the game result in the result table",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-007", "TRK-047"],
        status: "flagged",
      },
      {
        id: "AC-005.02",
        prdRef: "AC-005",
        section: "13 Acceptance criteria / Game result pop-up",
        text: "Pop-up information matches source data",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
      {
        id: "AC-005.03",
        prdRef: "AC-005",
        section: "13 Acceptance criteria / Game result pop-up",
        text: "Presentation format follows Game Type and Play Type (no spec exists for this)",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["popup"],
        tbc: !1,
        tracker: ["TRK-008"],
        status: "flagged",
      },
      {
        id: "AC-006a.01",
        prdRef: "AC-006",
        section: "13 Acceptance criteria / Exchange rate pop-up",
        text: "The user can open the pop-up from the exchange rate button",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "AC-006a.02",
        prdRef: "AC-006",
        section: "13 Acceptance criteria / Exchange rate pop-up",
        text: "Information matches source data",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["exchange"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "AC-006b.01",
        prdRef: "AC-006",
        section: "13 Acceptance criteria / Grand total pop-up",
        text: "The user can open the pop-up from the grand total button",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "AC-006b.02",
        prdRef: "AC-006",
        section: "13 Acceptance criteria / Grand total pop-up",
        text: "Information matches source data",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "AC-006b.03",
        prdRef: "AC-006",
        section: "13 Acceptance criteria / Grand total pop-up",
        text: "The per-currency portions follow the Currency filter selection",
        scope: "main",
        layers: ["ui", "state", "api"],
        applies: ["grandtotal"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "AC-006c.01",
        prdRef: "AC-006",
        section: "13 Acceptance criteria / CSV export",
        text: "Export contains the same dataset as the search result",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "AC-006c.02",
        prdRef: "AC-006",
        section: "13 Acceptance criteria / CSV export",
        text: "Export uses the selected timezone and filters",
        scope: "stub",
        layers: ["ui", "state", "api"],
        applies: ["global"],
        tbc: !1,
        tracker: ["TRK-038"],
        status: "flagged",
      },
      {
        id: "AC-007.01",
        prdRef: "AC-007",
        section: "13 Acceptance criteria / Permission",
        text: "Users only access authorised records",
        scope: "main",
        layers: ["api", "ui"],
        applies: ["global"],
        tbc: !1,
        tracker: [],
        status: "clear",
      },
    ],
  };
  var ga = [
    {
      id: "TRK-001",
      type: "PRD gap (TBC)",
      severity: "High",
      title: "Game Type options undefined",
      detail:
        "PRD lists three options (Plan A SBO game-type management, Plan B table res_gametypedescript, Plan C per-brand config) and marks the filter TBC.",
      prototypeAssumption:
        "Mock list shaped like Plan B: two levels (category, then games) with an inactive flag. Switchable in the overlay.",
      proposedResolution: "PM picks A, B or C and fills in the option list.",
      requirements: ["FR-3.1-004.03", "AC-002.04", "BR-006"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-002",
      type: "PRD gap (TBC)",
      severity: "Medium",
      title: "Apply Prod Stat time range has no spec",
      detail:
        "Listed as a Yoplay-only filter and marked TBC (needs stakeholder confirmation). No control type, values or behaviour.",
      prototypeAssumption:
        "Disabled placeholder control labelled 'TBC' when YoPlay is selected; no effect on mock results.",
      proposedResolution:
        "Stakeholders confirm whether the filter is needed and define it.",
      requirements: ["FR-3.1-013*", "FR-3.1-TBL.15", "AC-002.09"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-003",
      type: "PRD gap (TBC)",
      severity: "Medium",
      title: "Slot type options undefined",
      detail:
        "Options 'need to be extracted from a table' that is not yet named.",
      prototypeAssumption: "Mock list of eight slot types.",
      proposedResolution: "Data owner names the source table and the list.",
      requirements: ["FR-3.1-014.03", "AC-002.10"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-004",
      type: "PRD conflict",
      severity: "High",
      title: "Query limit vs Last 30 days quick option",
      detail:
        "Data Availability doc (V1.41) gives GDC Order History 168h (7 days) when the search panel is inactive, and 168h or 744h (31 days) when active, with a note to keep 7 days because of data-warehouse issue SBLC-1160 and move to 31 days when fixed. The quick option 'Last 30 days (only active when the search panel is active)' exceeds 7 days, and its label says 30 while the limit says 31.",
      prototypeAssumption:
        "Removed entirely. 'Last 30 days' no longer appears among the Date filter's quick options; the quick list is Today, Last 24 hours, Yesterday, Last 3 days, Last 7 days, Custom date range.",
      proposedResolution:
        "PM removes the 'Last 30 days' quick option from the PRD's Data & time quick-option list (FR-3.1-002.03 / FR-3.1-002.17), rather than reconciling its label or enabling it above the 7-day limit.",
      requirements: ["FR-3.1-002.03", "FR-3.1-002.17", "FR-3.1-019*"],
      status: "Agreed",
      raisedFrom: "TC decision, 2026-11-25",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-005",
      type: "PRD gap",
      severity: "Medium",
      title: "'Search panel active' is not defined",
      detail:
        "The doc uses 'search panel active' to switch query limits and enable Last 30 days; the PRD never defines it.",
      prototypeAssumption:
        "Active means at least one keyword tag exists in any search field.",
      proposedResolution: "PM defines the condition.",
      requirements: ["FR-3.1-002.17", "FR-3.1-019*"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-006",
      type: "PRD conflict",
      severity: "Medium",
      title: "Default sort named differently in AC-003",
      detail:
        "AC-003.01 says 'Start Time Descending'. FR-3.3-001 sets Bill Time descending for Case A and Start Time descending for Case B.",
      prototypeAssumption: "Follow FR-3.3-001 per case.",
      proposedResolution: "PM aligns AC-003 with FR-3.3-001.",
      requirements: ["AC-003.01", "FR-3.3-001.A01", "FR-3.3-001.B01"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-007",
      type: "PRD conflict",
      severity: "High",
      title: "What opens the Game result pop-up",
      detail:
        "Section 4 says the player name or the Game result hyperlink opens it. Only Case B has a Game result column; Case A has none although FH/OH records can appear in mixed results. AC-005 says only the game result.",
      prototypeAssumption:
        "Only the Game result link in Case B opens the pop-up. An overlay toggle also makes the player name of FH/OH rows open it. Case A mixed results give no access.",
      proposedResolution: "PM confirms the trigger and Case A behaviour.",
      requirements: ["FR-4-INTRO.01", "AC-005.01", "FR-3.2-002.B16"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-008",
      type: "PRD conflict",
      severity: "Medium",
      title: "Game Type / Play Type presentation has no spec",
      detail:
        "AC-005.03 says the pop-up presentation follows Game Type and Play Type, but the pop-up spec only describes three FH/OH tables.",
      prototypeAssumption: "Ignored; pop-up follows section 4 only.",
      proposedResolution: "PM removes or specifies AC-005.03.",
      requirements: ["AC-005.03"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-009",
      type: "PRD gap",
      severity: "Medium",
      title: "Reset button placement and effect on results",
      detail:
        "Reset behaviour is defined but not where the button sits or what happens to displayed results. FR-3.1-017 is missing from the table of contents.",
      prototypeAssumption:
        "Reset button beside Apply in the filter bar. Results stay until the next Apply.",
      proposedResolution:
        "Design confirms placement; PM confirms results behaviour.",
      requirements: ["FR-3.1-017*", "FR-4.1-003*"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-010",
      type: "PRD gap",
      severity: "Medium",
      title: "Initial (pre-search) state is not described",
      detail:
        "Results are not shown until the user clicks the button, but the content of the page before the first search is not defined, and it differs from the empty-result state.",
      prototypeAssumption:
        "Placeholder panel 'Apply filters to view results'. No automatic first search.",
      proposedResolution: "Design/PM confirm.",
      requirements: ["FR-3.2-001.01", "FR-3.1-022*"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-011",
      type: "PRD gap",
      severity: "Medium",
      title: "Scope of the Match ANY / ALL condition",
      detail:
        "Every search field repeats the condition dropdown, but the multi-field search shares one panel.",
      prototypeAssumption:
        "One condition dropdown for the whole search panel applies to all tags.",
      proposedResolution: "PM confirms global or per-field.",
      requirements: [
        "FR-3.1-008.09",
        "FR-3.1-009.11",
        "FR-3.1-010.09",
        "FR-3.1-015.09",
        "FR-3.1-016.09",
      ],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-012",
      type: "PRD gap",
      severity: "Medium",
      title: "Betting IP does not follow the tag-search pattern",
      detail:
        "Betting IP has no tags, keyword limit or prefix rules, but the # prefix list includes IP Address and the limit is shared across fields.",
      prototypeAssumption:
        "Betting IP uses the same tag input under # and counts toward the shared limit of 10. Invalid characters are flagged.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-3.1-011*"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-013",
      type: "PRD gap",
      severity: "Low",
      title: "Prefix mapping for Main Bill No. and Scene ID",
      detail:
        "$ @ # lists name generic fields; Main Bill No. and Scene ID are not listed.",
      prototypeAssumption: "Main Bill No. under $; Scene ID under #.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-3.1-015.13", "FR-3.1-016.13"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-014",
      type: "PRD gap",
      severity: "Medium",
      title: "Prefix Matching toggle has no UI",
      detail:
        "Player Name search supports a Prefix Matching mode (default off) but the control is not described. Pop-up search repeats it.",
      prototypeAssumption:
        "Follows the GDC-BO notes (255:86039, 255:86041, 255:86042): 'Player name prefix search' checkbox at the bottom right of the search panel; off and disabled until a Player name tag exists; typing @ turns it on; the user can switch it off and on once available; affects @ tags only (off = exact match, on = starts with).",
      proposedResolution:
        "PM to confirm the behaviour shown in the GDC-BO notes; PRD to add the control. Open: the disabled state is drawn with a grey tick in the frames but described as 'off'.",
      requirements: ["FR-3.1-009.04", "FR-3.1-009.06", "FR-4.1-001.04"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-015",
      type: "PRD gap (TBC)",
      severity: "Low",
      title: "Player Name panel collapse trigger marked TBC",
      detail:
        "Outside-click collapse is marked TBC for Player Name and not for the other fields.",
      prototypeAssumption:
        "Collapse on outside click, same as the other fields.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-3.1-009.13", "FR-4.1-001.13"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-016",
      type: "PRD gap",
      severity: "Medium",
      title: "YoPlay / Slot type visibility under the default selection",
      detail:
        "These filters appear only when YoPlay or Slots is selected. By default nothing is displayed as selected while all categories apply.",
      prototypeAssumption:
        "Shown only when the category is explicitly selected.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-3.1-012.07", "FR-3.1-014.14"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-017",
      type: "PRD gap",
      severity: "Medium",
      title: "Case B hides filters that match its columns",
      detail:
        "In Case B Device, Currency, Status, Round ID and Betting IP filters are unavailable, yet the Case B table has Device and Original Currency columns.",
      prototypeAssumption: "Follow the availability table literally.",
      proposedResolution: "PM confirms it is intended.",
      requirements: [
        "FR-3.1-TBL.05",
        "FR-3.1-TBL.06",
        "FR-3.1-TBL.07",
        "FR-3.1-TBL.10",
        "FR-3.1-TBL.11",
      ],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-018",
      type: "PRD gap",
      severity: "High",
      title: "Referenced documents not available",
      detail:
        "Data Requirement, Data Schema, Permission spec, Brand configuration and Global Report UX / UX Specification links are referenced but not provided.",
      prototypeAssumption:
        "Mock schema is derived only from PRD column names and descriptions; field types, formats and enums are assumptions. Loading and validation follow the PRD text only.",
      proposedResolution:
        "Data owner shares the schema; PM shares the UX standard.",
      requirements: ["BR-013", "FR-3.4-001.04", "FR-4.4-001.04", "FR-12-001*"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-019",
      type: "PRD gap",
      severity: "Medium",
      title: "Timezone source and default",
      detail:
        "The page uses 'the selected timezone', but selection lives in Global Settings.",
      prototypeAssumption:
        "Timezone selector in the prototype toolbar, default GMT+8.",
      proposedResolution: "PM confirms the default.",
      requirements: ["BR-005", "FR-3.1-002.06"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-020",
      type: "PRD gap",
      severity: "Medium",
      title: "User preference settings have no UI here",
      detail:
        "Decimal places, negative colour and negative format (SBLC-1337/1338) and the default display currency come from user preferences with no UI in this module.",
      prototypeAssumption:
        "Prototype-only preferences panel in the overlay: decimals 0 to 4, negative colour, - or (), default display currency (CNY).",
      proposedResolution: "None; confirms scope.",
      requirements: [
        "FR-6-001.09",
        "FR-6-001.10",
        "FR-6-001.11",
        "FR-3.2-006.02",
      ],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-021",
      type: "PRD gap",
      severity: "Low",
      title: "Validation, error, empty and limit message copy missing",
      detail:
        "No wording is given for validation messages, limit message, empty state or error state.",
      prototypeAssumption: "Placeholder copy tagged [copy TBC].",
      proposedResolution: "Content owner supplies copy.",
      requirements: [
        "FR-3.1-018.07",
        "FR-3.1-019.03",
        "FR-3.1-022.01",
        "FR-3.1-023.01",
        "FR-8.1-001.01",
        "FR-8.2-001.01",
      ],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-022",
      type: "PRD gap",
      severity: "Medium",
      title: "What can actually fail validation",
      detail:
        "Mandatory filters all default to 'all', so invalid states come only from time range, manual time, keyword characters, Betting IP characters or permissions.",
      prototypeAssumption:
        "Validation scenarios: range over limit, invalid time, start after end, bad characters, unauthorised value.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-3.1-018.01", "FR-3.1-018.05"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-023",
      type: "PRD gap",
      severity: "Medium",
      title: "Toolbar buttons in pre-search, empty and error states",
      detail:
        "Exchange rate stays during loading; Display as, Grand total and Export are hidden while loading. Other states are not specified.",
      prototypeAssumption:
        "Exchange rate always shown; the other three only when results are shown.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-3.4-001.06", "FR-3.4-001.07"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-024",
      type: "Design decision",
      severity: "Medium",
      title: "Toolbar layout and total-count position",
      detail:
        "No layout is given for total count, Exchange rate, Display as, Grand total and Export.",
      prototypeAssumption:
        "Left: total count. Right: Exchange rate, Display as, Grand total, Export.",
      proposedResolution: "Design confirms.",
      requirements: ["FR-3.2-005.01", "FR-3.2-006.01", "FR-7-003.01"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-025",
      type: "PRD conflict",
      severity: "Medium",
      title: "Pop-up copies main-page loading and exit text",
      detail:
        "Pop-up loading hides Display currency, Grand total and Export (main-page text). Exit lists 'Done, Back, X' and 'navigate back to the Main Page' although it is a modal.",
      prototypeAssumption:
        "Pop-up has X and Done; Display currency in the pop-up; no Grand total or Export in the pop-up.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-4.4-001.07", "FR-4.5-002*", "FR-5-003*", "FR-6-003*"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-026",
      type: "PRD gap",
      severity: "Medium",
      title: "Pop-up paging, page size and totals per table",
      detail:
        "The pop-up has three tables; pagination, page size, total count and sorting per table are not stated.",
      prototypeAssumption:
        "Each table has own pagination (100 rows), total count and sort.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-4.2-001.06", "FR-4.2-001.07", "FR-4.2-005.01"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-027",
      type: "Design decision",
      severity: "Medium",
      title: "Column pairing, width and pinning",
      detail:
        "'Designer, please work out how to pair columns'. Fixed vs dynamic width and freeze behaviour are not defined. Valid Wagered is Secondary with no stated pair.",
      prototypeAssumption:
        "Secondary values stacked in the primary cell as a second line (Valid Wagered under Wagered). Width per TC rule: fixed for data values, dynamic for financial data (see the width-rule row). Frozen columns pinned left.",
      proposedResolution: "Design confirms.",
      requirements: [
        "FR-3.2-002.A02",
        "FR-3.2-002.A04",
        "FR-3.2-002.A07",
        "FR-3.2-002.A11",
        "FR-4.2-002.G08",
        "FR-4.2-002.W06",
      ],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-028",
      type: "PRD conflict",
      severity: "Low",
      title: "Multi-level rows referenced but not present",
      detail:
        "Total count and sorting text mention 2nd and 3rd level rows, but this module has single-level rows.",
      prototypeAssumption: "Single-level rows.",
      proposedResolution: "PM removes the wording or confirms.",
      requirements: ["FR-3.2-005.02", "FR-3.3-001.13"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-029",
      type: "PRD gap",
      severity: "Medium",
      title: "Which marker applies to which empty cell",
      detail:
        "Four markers exist ('-', null, N/A, '******') but no column-by-column mapping.",
      prototypeAssumption:
        "'-' for zero financial value; 'N/A' where a column does not apply (Main Order ID on non-slot rows, Play Type and Video ID on FH/OH); 'null' only in a 'cell failed to load' scenario; '******' for restricted.",
      proposedResolution: "PM confirms per column.",
      requirements: ["FR-6-001.08"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-030",
      type: "PRD gap",
      severity: "Low",
      title: "Sort click cycle",
      detail:
        "Click gives ascending, second click descending; a third click is not defined, and whether the default sort shows as active is not stated.",
      prototypeAssumption:
        "Toggles ascending/descending only; the default sort shows as active.",
      proposedResolution: "Design confirms.",
      requirements: ["FR-3.3-001.03", "FR-3.3-001.14"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-031",
      type: "Design decision",
      severity: "Medium",
      title: "Grand total layout",
      detail: "Items and rules are given but not the arrangement.",
      prototypeAssumption:
        "Table with a row per currency plus a Total row (when Display as is CNY/USD/KRW); metrics in listed order as columns.",
      proposedResolution: "Design confirms.",
      requirements: ["FR-6-001.00"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-032",
      type: "PRD gap",
      severity: "Low",
      title: "Naming of the original-currency option",
      detail:
        "'Original', 'Order CCY', 'ORD' and 'Player Currency' are used for the same idea.",
      prototypeAssumption:
        "Option label 'Original'; column header label 'ORD'; filter named 'Currency'.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-3.2-006.03", "FR-6-001.05"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-033",
      type: "PRD gap",
      severity: "Low",
      title: "Exchange rate date range",
      detail:
        "'Any date within the past two years' vs 24 months data availability; backfill rule is back-end.",
      prototypeAssumption:
        "Today back to the same date 24 months ago; default today.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-5-001.04"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-034",
      type: "PRD gap",
      severity: "Medium",
      title: "Behaviour at 1024, 1440 and 1920 wide",
      detail:
        "Three key dimensions are required but layout behaviour at each is not described.",
      prototypeAssumption:
        "Built at 1440, checked at 1024 and 1920; differences logged as known deviations.",
      proposedResolution: "Design confirms.",
      requirements: ["ENV-1.9.02"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-035",
      type: "PRD gap",
      severity: "Low",
      title: "Main Order ID column visibility rule",
      detail:
        "Column shows only when there are SLOT records; unclear whether this refers to the whole result or the current page.",
      prototypeAssumption: "Based on a mock API flag for the whole result set.",
      proposedResolution: "PM confirms.",
      requirements: ["FR-3.2-002.A05"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-036",
      type: "PRD conflict",
      severity: "Low",
      title: "Sorting fallback and level inconsistencies",
      detail:
        "Weapon prize: 2nd fallback on Player name though only Bill Time is sortable. Case B: Scene ID has a fallback but is not sortable. Pop-up: Prey ID sortable but Prey Type not. Bullet Count is Primary in columns and Secondary in sorting.",
      prototypeAssumption: "Implemented as printed.",
      proposedResolution: "PM reviews.",
      requirements: [
        "FR-3.3-001.B03",
        "FR-4.3-001.W04",
        "FR-4.3-001.G08",
        "FR-3.3-001.B08",
      ],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-037",
      type: "PRD conflict",
      severity: "Low",
      title: "Phase tags missing for GDC",
      detail:
        "Device behaviours (FR-3.1-005 rows 8 to 12) and Display as dropdown close behaviour (FR-3.2-006 and FR-4.2-006 rows 7, 8) are tagged LCBO-P2 only. Also FR-3.4-001.01 is Phase 1; FR-7-002 rows 1 to 3 are LCBO-P1; FR-11-001 rows 1 to 3 are LCBO.",
      prototypeAssumption:
        "Phase 2 behaviours apply to GDC; Phase 1 and LCBO-only rows are excluded.",
      proposedResolution: "PM confirms tags.",
      requirements: [
        "FR-3.1-005.08",
        "FR-3.1-005.09",
        "FR-3.1-005.10",
        "FR-3.1-005.11",
        "FR-3.1-005.12",
        "FR-3.2-006.07",
        "FR-3.2-006.08",
        "FR-3.4-001.01",
        "FR-7-002*",
        "FR-11-001*",
      ],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-038",
      type: "PRD conflict",
      severity: "Low",
      title: "Editorial issues",
      detail:
        "BR-003 and the section 12 intro say 'Game Result module / operator report data'. FR-3.1-004 row 4 says 'PIDs'. FR-12-004 repeats FR-12-002. Duplicate IDs: FR-6-002 (twice), AC-006 (three times); FR-4.4-002 is titled 'Loading State' twice; FR-9-003 is titled 'Export Competition'. Button is 'Search' (Phase 1) and 'Apply' (Phase 2).",
      prototypeAssumption:
        "Config IDs: FR-6-003 for the second FR-6-002, AC-006a/b/c. Button named Apply.",
      proposedResolution: "PM tidies.",
      requirements: [
        "BR-003",
        "FR-3.1-004.04",
        "FR-12-004*",
        "FR-6-003*",
        "AC-006*",
        "FR-3.1-021.01",
      ],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-039",
      type: "PRD gap",
      severity: "Low",
      title: "PRD version not bumped",
      detail:
        "Version table still shows v1.0 (21 Oct 2026) while the page shows 'Updated Nov 04'. The first pasted copy was shorter than the second.",
      prototypeAssumption: "Baseline recorded as v1.0 using the Nov 04 text.",
      proposedResolution: "PM confirms or bumps the version.",
      requirements: ["BR-008"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-040",
      type: "PRD conflict",
      severity: "Medium",
      title: "Column width rule differs from PRD Fixed/Dynamic marks",
      detail:
        "TC rule: fixed width for data values, dynamic width for financial data and long-text attributes. The PRD marks several non-financial columns Dynamic: mainA/Player name (PRD Dynamic, rule Fixed); mainA/Betting IP (PRD Dynamic, rule Fixed); mainA/Play Type (PRD Dynamic, rule Fixed); mainB/Room Number (PRD Dynamic, rule Fixed); mainB/Player name (PRD Dynamic, rule Fixed); mainB/Game Type (PRD Dynamic, rule Fixed); mainB/Device (PRD Dynamic, rule Fixed); popupGeneral/Room Number (PRD Dynamic, rule Fixed); popupGeneral/Room Ratio (PRD Dynamic, rule Fixed); popupGeneral/Player name (PRD Dynamic, rule Fixed); popupGeneral/Device (PRD Dynamic, rule Fixed); popupJackpot/Room Number (PRD Dynamic, rule Fixed); popupJackpot/Room Ratio (PRD Dynamic, rule Fixed); popupJackpot/Player name (PRD Dynamic, rule Fixed); popupJackpot/Prize Level (PRD Dynamic, rule Fixed); popupWeapon/Room Number (PRD Dynamic, rule Fixed); popupWeapon/Room Ratio (PRD Dynamic, rule Fixed); popupWeapon/Player name (PRD Dynamic, rule Fixed); popupWeapon/Power (PRD Dynamic, rule Fixed).",
      prototypeAssumption:
        "Follow the TC rule: financial columns (decimal-places setting) and long-text columns (Game result, Video ID / Room Number) are dynamic, everything else fixed. Widths for GDC-only attributes are proposals.",
      proposedResolution:
        "PM updates the PRD Fixed/Dynamic column or confirms the PRD mark is intended.",
      requirements: [
        "FR-3.2-002.A06",
        "FR-3.2-002.A07",
        "FR-3.2-002.A18",
        "FR-3.2-002.B04",
        "FR-3.2-002.B05",
        "FR-3.2-002.B14",
        "FR-3.2-002.B15",
      ],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-041",
      type: "Janus request",
      severity: "Low",
      title: "text/subdued differs between Janus and LCBO",
      detail:
        "Janus nodes return text/subdued #3b3d42; the LCBO table header cell returns #505258 (Janus icon/subdued is #505258).",
      prototypeAssumption:
        "Prototype uses the Janus value #3b3d42 and lists it in known deviations (KD-001).",
      proposedResolution:
        "Design confirms which value is correct; Janus or LCBO is updated.",
      requirements: ["FR-3.2-002.A01"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-042",
      type: "PRD conflict",
      severity: "Medium",
      title: "Reset removed; filter close (X) clears the selection",
      detail:
        "Agreed with PM (reported by TC, 2026-11-24): no Reset button. When an option is selected, the chip's close (X) clears it. FR-3.1-017 (Reset) and FR-4.1-003 (pop-up Reset) are superseded. The keyword 'Clear' and the search bar X stay because the PRD defines them separately (FR-3.1-008 row 10).",
      prototypeAssumption:
        "No Reset button in the main page or in the Game result pop-up. Each selected chip shows an X.",
      proposedResolution:
        "PM updates FR-3.1-017 and FR-4.1-003 in the next PRD version.",
      requirements: ["FR-3.1-017.01", "FR-4.1-003.01"],
      status: "Agreed",
      raisedFrom: "Agreed with PM (reported by TC, 2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-043",
      type: "PRD gap",
      severity: "Medium",
      title: "Mandatory filter set conflicts with the PRD Mandatory column",
      detail:
        "The PRD marks PID, Date & time and Game Category as Mandatory. TC's LCBO convention is that only PID and start/end date are mandatory (default chips); all other filters are optional chips with a divider after the default chips.",
      prototypeAssumption:
        "Game category is a mandatory filter: third Default chip (gamepad icon, default value All) before the divider, with PID and Date & time.",
      proposedResolution: "PM confirms the mandatory set for GDC.",
      requirements: [
        "FR-3.1-001.01",
        "FR-3.1-002.01",
        "FR-3.1-003.01",
        "FR-3.1-TBL.01",
        "FR-3.1-TBL.02",
        "FR-3.1-TBL.03",
      ],
      status: "Agreed",
      raisedFrom: "TC decision, 2026-11-25 (GDC-BO filter grouping 254:113621)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-044",
      type: "PRD gap",
      severity: "Low",
      title: "Sticky filter bar is not in the PRD",
      detail:
        "The PRD makes only the floating pagination bar sticky (FR-7-001 row 7, Phase 2). Search and filters scroll with the page.",
      prototypeAssumption:
        "Search and filters scroll away with the page. Not sticky.",
      proposedResolution:
        "PM or TC decides whether the filter bar should stick; the prototype changes in one line.",
      requirements: ["FR-7-001.07"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-045",
      type: "Design decision",
      severity: "Medium",
      title: "Navigation follows the GDC-BO IA file",
      detail:
        "Left navigation from the GDC-BO IA file (67:272): a 52 px icon rail and a 320 px expanded panel. Groups: Order History (Order history, Transaction history), Finance Management, System Management, then Setting and Other portal. Bottom: Language and profile block (name, scope, role, Log out) and version 1.0.10. The logo in the IA is a PlayTech asset; GDC brand logo not supplied.",
      prototypeAssumption:
        "Expanded panel open by default; the rail toggles it. Only Order history is live; other items show a stub message. Logo is a text placeholder.",
      proposedResolution:
        "Design supplies the GDC logo asset; PM confirms the group labels and order.",
      requirements: ["ENV-1.9.01"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-046",
      type: "PRD conflict",
      severity: "High",
      title: "Case A table columns follow the wireframe (100:23733)",
      detail:
        "TC decision: the GDC wireframe decides the Case A columns; the PRD covers everything else. The wireframe shows Time, Order ID (status), Player name (IP), Gross amount, Wagered, Original currency, PID, Game type (play type), Round ID, Video ID, Game result and Device. It omits PRD Case A columns: Settle time, Main Order ID, Valid Wagered, Jackpot settlement, Jackpot contribute, Jackpot payout and Platform type. Those columns stay in the config for the Grand total pop-up.",
      prototypeAssumption:
        "Prototype Case A table shows the wireframe's 12 columns only.",
      proposedResolution:
        "PM updates the PRD Case A column table to match the wireframe.",
      requirements: [
        "FR-3.2-002.A01",
        "FR-3.2-002.A02",
        "FR-3.2-002.A03",
        "FR-3.2-002.A04",
        "FR-3.2-002.A05",
        "FR-3.2-002.A06",
        "FR-3.2-002.A07",
        "FR-3.2-002.A08",
        "FR-3.2-002.A09",
        "FR-3.2-002.A10",
        "FR-3.2-002.A11",
        "FR-3.2-002.A12",
        "FR-3.2-002.A13",
        "FR-3.2-002.A14",
        "FR-3.2-002.A15",
        "FR-3.2-002.A16",
        "FR-3.2-002.A17",
        "FR-3.2-002.A18",
        "FR-3.2-002.A19",
        "FR-3.2-002.A20",
        "FR-3.2-002.A21",
        "FR-3.2-002.A22",
      ],
      status: "Agreed",
      raisedFrom: "TC decision (wireframe 100:23733), 2026-11-24",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-047",
      type: "PRD conflict",
      severity: "Medium",
      title: "Game result column in Case A (wireframe)",
      detail:
        "The PRD makes Game result a Case B column only. The wireframe shows Game result in Case A as a link on Live rows. The Game result pop-up is Fish Hunter and Ocean Hunter only (PRD section 4), so a Live link has no pop-up.",
      prototypeAssumption:
        "Case A shows Game result as text links on Live rows only; clicking them does nothing (pop-up not available for Live).",
      proposedResolution:
        "PM confirms the Live link behaviour and whether Case A should open a pop-up.",
      requirements: ["FR-3.2-002.B16", "FR-4-INTRO.01", "AC-005.01"],
      status: "Open",
      raisedFrom: "PRD v1.0 review (2026-11-24)",
      owner: "",
      pmDecisionDate: "",
      prdVersionLanded: "",
    },
    {
      id: "TRK-048",
      type: "Design decision",
      severity: "Low",
      title: "Exchange rate date picker reuses LCBO (GDC-29)",
      detail:
        "Board GDC-29 says reuse the LCBO Exchange rate pop-up as is. The LCBO version uses a YYYY/MM/DD date chip with a calendar popover, which also matches the PRD dropdown wording. The prototype previously used a native date input.",
      prototypeAssumption:
        "Exchange rate pop-up uses the LCBO date chip and calendar popover (400px), with dates outside the 24-month range disabled.",
      proposedResolution:
        "Designers confirm. Tweak if the LCBO calendar does not suit GDC data.",
      requirements: null,
      status: "Agreed",
      raisedFrom: null,
      owner: "TC",
      pmDecisionDate: null,
      prdVersionLanded: null,
    },
  ];
  var xc = `<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<use xlink:href="#stroke0_110_2892" fill="url(#paint0_linear_110_2892)"/>
<mask id="stroke1_110_2892" fill="white">
<use xlink:href="#stroke0_110_2892"/>
</mask>
<path d="M17.4852 40.7148C22.8646 47.1064 32.7167 58.4756 46.5414 68.8116C47.8048 69.756 48.6338 71.2996 48.7737 73.0078C50.3311 92.0354 51.7579 105.034 52.5154 111.432C52.9128 114.789 56.6337 117.37 59.7001 115.202C64.8509 111.559 74.4736 107.476 75.7451 100.69C76.5327 96.4866 77.7982 88.1776 79.1706 73.0078C79.3238 71.3152 80.1499 69.7893 81.4032 68.853C95.256 58.5039 105.128 47.1146 110.515 40.7148C112.18 38.7363 112.726 37.2884 113.054 34.7378C114.177 26.0045 114.739 21.6378 112.178 18.8189C109.617 16 105.089 16 96.0315 16H31.9685C22.9113 16 18.3828 16 15.822 18.8189C13.2612 21.6378 13.8229 26.0045 14.9463 34.7378C15.2743 37.2883 15.82 38.7363 17.4852 40.7148Z" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" stroke="url(#paint1_linear_110_2892)" mask="url(#stroke1_110_2892)"/>
<g clip-path="url(#paint2_angular_110_2892_clip_path)" data-figma-skip-parse="true"><g transform="matrix(-0.003 -0.022 0.022 -0.003 57 39.5)"><foreignObject x="-2663.19" y="-2663.19" width="5326.37" height="5326.37"><div xmlns="http://www.w3.org/1999/xhtml" style="background:conic-gradient(from 90deg,rgba(240, 241, 242, 1) 0deg,rgba(221, 222, 225, 1) 137.029deg,rgba(240, 241, 242, 1) 360deg);height:100%;width:100%;opacity:1"></div></foreignObject></g></g><path d="M96.0312 16C105.088 16 109.617 16.0004 112.178 18.8193C112.51 19.1847 112.788 19.5765 113.021 20C112.788 20.4235 112.51 20.8153 112.178 21.1807C109.617 23.9996 105.088 24 96.0312 24H31.9688C22.9116 24 18.3831 23.9996 15.8223 21.1807C15.4903 20.8152 15.2111 20.4236 14.9785 20C15.2111 19.5764 15.4903 19.1848 15.8223 18.8193C18.3831 16.0004 22.9116 16 31.9688 16H96.0312Z"/>
<mask id="stroke3_110_2892" fill="white">
<use xlink:href="#stroke2_110_2892"/>
</mask>
<path d="M96.0312 16C105.088 16 109.617 16.0004 112.178 18.8193C112.51 19.1847 112.788 19.5765 113.021 20C112.788 20.4235 112.51 20.8153 112.178 21.1807C109.617 23.9996 105.088 24 96.0312 24H31.9688C22.9116 24 18.3831 23.9996 15.8223 21.1807C15.4903 20.8152 15.2111 20.4236 14.9785 20C15.2111 19.5764 15.4903 19.1848 15.8223 18.8193C18.3831 16.0004 22.9116 16 31.9688 16H96.0312Z" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" stroke="url(#paint3_linear_110_2892)" mask="url(#stroke3_110_2892)"/>
<foreignObject x="34" y="3" width="114" height="114"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(20px);clip-path:url(#bgblur_0_110_2892_clip_path);height:100%;width:100%"></div></foreignObject><g data-figma-bg-blur-radius="40">
<path d="M108 60C108 50.6112 100.389 43 91 43C81.6112 43 74 50.6112 74 60C74 69.3888 81.6112 77 91 77C100.389 77 108 69.3888 108 60Z" fill="#2ABB7F"/>
<mask id="stroke4_110_2892" fill="white">
<path d="M108 60C108 50.6112 100.389 43 91 43C81.6112 43 74 50.6112 74 60C74 69.3888 81.6112 77 91 77C100.389 77 108 69.3888 108 60Z"/>
</mask>
<path d="M108 60C108 50.6112 100.389 43 91 43C81.6112 43 74 50.6112 74 60C74 69.3888 81.6112 77 91 77C100.389 77 108 69.3888 108 60Z" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke="url(#paint4_linear_110_2892)" mask="url(#stroke4_110_2892)"/>
</g>
<path d="M89 70V62H81C79.8954 62 79 61.1046 79 60C79 58.8954 79.8954 58 81 58H89V50C89 48.8954 89.8954 48 91 48C92.1046 48 93 48.8954 93 50V58H101C102.105 58 103 58.8954 103 60C103 61.1046 102.105 62 101 62H93V70C93 71.1046 92.1046 72 91 72C89.8954 72 89 71.1046 89 70Z" fill="white" stroke-width="0.4" stroke-linecap="round" stroke-linejoin="round" stroke="url(#paint5_linear_110_2892)"/>
<defs>
<clipPath id="paint2_angular_110_2892_clip_path"><path d="M96.0312 16C105.088 16 109.617 16.0004 112.178 18.8193C112.51 19.1847 112.788 19.5765 113.021 20C112.788 20.4235 112.51 20.8153 112.178 21.1807C109.617 23.9996 105.088 24 96.0312 24H31.9688C22.9116 24 18.3831 23.9996 15.8223 21.1807C15.4903 20.8152 15.2111 20.4236 14.9785 20C15.2111 19.5764 15.4903 19.1848 15.8223 18.8193C18.3831 16.0004 22.9116 16 31.9688 16H96.0312Z"/></clipPath><clipPath id="bgblur_0_110_2892_clip_path" transform="translate(-34 -3)"><path d="M91 76.7002C100.223 76.7002 107.7 69.2232 107.7 60C107.7 50.7768 100.223 43.2998 91 43.2998C81.7768 43.2998 74.2998 50.7768 74.2998 60C74.2998 69.2232 81.7768 76.7002 91 76.7002Z"/>
</clipPath><linearGradient id="paint0_linear_110_2892" x1="64" y1="16" x2="64" y2="116" gradientUnits="userSpaceOnUse">
<stop stop-color="#DDDEE1"/>
<stop offset="1" stop-color="#F0F1F2"/>
</linearGradient>
<linearGradient id="paint1_linear_110_2892" x1="25" y1="16" x2="89.5" y2="109.5" gradientUnits="userSpaceOnUse">
<stop offset="0.45" stop-color="white"/>
<stop offset="1" stop-color="#B7B9BE"/>
</linearGradient>
<linearGradient id="paint3_linear_110_2892" x1="68" y1="16" x2="69.5" y2="31" gradientUnits="userSpaceOnUse">
<stop offset="0.25" stop-color="white"/>
<stop offset="1" stop-color="#B7B9BE"/>
</linearGradient>
<linearGradient id="paint4_linear_110_2892" x1="91" y1="77" x2="91" y2="43" gradientUnits="userSpaceOnUse">
<stop stop-color="#B7B9BE"/>
<stop offset="1" stop-color="white" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint5_linear_110_2892" x1="91" y1="48" x2="91" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#B7B9BE"/>
<stop offset="1" stop-color="white" stop-opacity="0"/>
</linearGradient>
<path id="stroke0_110_2892" d="M46.5414 68.8116C32.7167 58.4756 22.8646 47.1064 17.4852 40.7148C15.82 38.7363 15.2743 37.2883 14.9463 34.7378C13.8229 26.0045 13.2612 21.6378 15.822 18.8189C18.3828 16 22.9113 16 31.9685 16H96.0315C105.089 16 109.617 16 112.178 18.8189C114.739 21.6378 114.177 26.0045 113.054 34.7378C112.726 37.2884 112.18 38.7363 110.515 40.7148C105.128 47.1146 95.256 58.5039 81.4032 68.853C80.1499 69.7893 79.3238 71.3152 79.1706 73.0078C77.7982 88.1776 76.5327 96.4866 75.7451 100.69C74.4736 107.476 64.8509 111.559 59.7001 115.202C56.6337 117.37 52.9128 114.789 52.5154 111.432C51.7579 105.034 50.3311 92.0354 48.7737 73.0078C48.6338 71.2996 47.8048 69.756 46.5414 68.8116Z"/>
<path id="stroke2_110_2892" d="M96.0312 16C105.088 16 109.617 16.0004 112.178 18.8193C112.51 19.1847 112.788 19.5765 113.021 20C112.788 20.4235 112.51 20.8153 112.178 21.1807C109.617 23.9996 105.088 24 96.0312 24H31.9688C22.9116 24 18.3831 23.9996 15.8223 21.1807C15.4903 20.8152 15.2111 20.4236 14.9785 20C15.2111 19.5764 15.4903 19.1848 15.8223 18.8193C18.3831 16.0004 22.9116 16 31.9688 16H96.0312Z"/>
</defs>
</svg>`,
    y1 = `<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g clip-path="url(#clip0_680_37811)">
<use xlink:href="#stroke0_680_37811" fill="url(#paint0_linear_680_37811)"/>
<mask id="stroke1_680_37811" fill="white">
<use xlink:href="#stroke0_680_37811"/>
</mask>
<path d="M38.8667 116.011L81.5334 116.011C93.3154 116.011 102.867 106.46 102.867 94.6775L102.867 30.6775C102.867 18.8954 93.3154 9.34413 81.5334 9.34413L38.8667 9.34413C27.0846 9.34413 17.5334 18.8954 17.5334 30.6775L17.5334 94.6775C17.5334 106.46 27.0846 116.011 38.8667 116.011Z" stroke-width="0.8" stroke="url(#paint1_linear_680_37811)" mask="url(#stroke1_680_37811)"/>
<use xlink:href="#stroke2_680_37811" fill="#DDDEE1"/>
<mask id="stroke3_680_37811" fill="white">
<use xlink:href="#stroke2_680_37811"/>
</mask>
<path d="M30.8693 84.0086H73.536C75.0087 84.0086 76.2026 82.8147 76.2026 81.342C76.2026 79.8692 75.0087 78.6753 73.536 78.6753L30.8693 78.6753C29.3965 78.6753 28.2026 79.8692 28.2026 81.342C28.2026 82.8147 29.3965 84.0086 30.8693 84.0086Z" stroke-width="0.8" stroke="url(#paint2_linear_680_37811)" mask="url(#stroke3_680_37811)"/>
<use xlink:href="#stroke4_680_37811" fill="#DDDEE1"/>
<mask id="stroke5_680_37811" fill="white">
<use xlink:href="#stroke4_680_37811"/>
</mask>
<path d="M30.8713 100.008H89.5379C91.0107 100.008 92.2046 98.8142 92.2046 97.3415C92.2046 95.8687 91.0107 94.6748 89.5379 94.6748L30.8713 94.6748C29.3985 94.6748 28.2046 95.8687 28.2046 97.3415C28.2046 98.8142 29.3985 100.008 30.8713 100.008Z" stroke-width="0.8" stroke="url(#paint3_linear_680_37811)" mask="url(#stroke5_680_37811)"/>
<use xlink:href="#stroke6_680_37811" fill="#DDDEE1"/>
<mask id="stroke7_680_37811" fill="white">
<use xlink:href="#stroke6_680_37811"/>
</mask>
<path d="M30.8698 68.0086H52.2031C53.6759 68.0086 54.8698 66.8147 54.8698 65.342C54.8698 63.8692 53.6759 62.6753 52.2031 62.6753L30.8698 62.6753C29.397 62.6753 28.2031 63.8692 28.2031 65.342C28.2031 66.8147 29.397 68.0086 30.8698 68.0086Z" stroke-width="0.8" stroke="url(#paint4_linear_680_37811)" mask="url(#stroke7_680_37811)"/>
<g filter="url(#filter0_d_680_37811)">
<path d="M90.0899 57.7174C90.8765 56.9419 92.1425 56.9509 92.918 57.7374L102.185 67.1367C102.96 67.9233 102.951 69.1893 102.165 69.9648C101.378 70.7403 100.112 70.7313 99.3368 69.9447L90.0699 60.5454C89.2944 59.7589 89.3034 58.4929 90.0899 57.7174Z" fill="url(#paint5_linear_680_37811)"/>
<foreignObject x="55.6465" y="23.4146" width="93.9946" height="94.0757"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(20px);clip-path:url(#bgblur_1_680_37811_clip_path);height:100%;width:100%"></div></foreignObject><path data-figma-bg-blur-radius="40" d="M96.8421 70.4819C95.2321 68.8489 95.2508 66.22 96.8838 64.61C98.5167 63 101.146 63.0187 102.756 64.6516L108.446 70.4229C110.056 72.0558 110.037 74.6848 108.404 76.2948C106.771 77.9048 104.142 77.8861 102.532 76.2531L96.8421 70.4819Z" fill="#0B0C0E" fill-opacity="0.48"/>
<path d="M93.8136 43.7174C93.8827 33.9705 86.0376 26.0124 76.2907 25.943C66.5437 25.8739 58.5854 33.72 58.5163 43.4671C58.4475 53.2139 66.2935 61.1711 76.0404 61.2403C85.787 61.3091 93.7441 53.464 93.8136 43.7174ZM97.8135 43.7458C97.7284 55.7015 87.9678 65.3246 76.0121 65.2402C64.0561 65.1554 54.4319 55.3946 54.5164 43.4387C54.6012 31.4826 64.3629 21.8583 76.3191 21.9431C88.275 22.0282 97.8983 31.7898 97.8135 43.7458Z" fill="white"/>
<path d="M81.8228 35.9018C82.6094 35.1263 83.8754 35.1353 84.6509 35.9218C85.4264 36.7084 85.4174 37.9744 84.6308 38.7499L79.3411 43.9651L84.5563 49.2548C85.3318 50.0414 85.3228 51.3074 84.5363 52.0829C83.7497 52.8584 82.4837 52.8494 81.7082 52.0628L76.493 46.7731L71.2033 51.9883C70.4167 52.7638 69.1507 52.7548 68.3752 51.9683C67.5997 51.1817 67.6087 49.9157 68.3953 49.1402L73.685 43.925L68.4698 38.6353C67.6943 37.8487 67.7033 36.5827 68.4898 35.8072C69.2764 35.0317 70.5424 35.0407 71.3179 35.8273L76.5331 41.117L81.8228 35.9018Z" fill="#E2483D"/>
</g>
</g>
<defs>
<filter id="filter0_d_680_37811" x="24.5156" y="-4.05762" width="123.125" height="123.548" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feMorphology radius="2" operator="dilate" in="SourceAlpha" result="effect1_dropShadow_680_37811"/>
<feOffset dx="4" dy="8"/>
<feGaussianBlur stdDeviation="16"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.313726 0 0 0 0 0.321569 0 0 0 0 0.345098 0 0 0 0.2 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_680_37811"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_680_37811" result="shape"/>
</filter>
<clipPath id="bgblur_1_680_37811_clip_path" transform="translate(-55.6465 -23.4146)"><path d="M96.8421 70.4819C95.2321 68.8489 95.2508 66.22 96.8838 64.61C98.5167 63 101.146 63.0187 102.756 64.6516L108.446 70.4229C110.056 72.0558 110.037 74.6848 108.404 76.2948C106.771 77.9048 104.142 77.8861 102.532 76.2531L96.8421 70.4819Z"/>
</clipPath><linearGradient id="paint0_linear_680_37811" x1="60.9461" y1="-2.77851" x2="62.0719" y2="114.92" gradientUnits="userSpaceOnUse">
<stop stop-color="#DDDEE1"/>
<stop offset="1" stop-color="#F0F1F2"/>
</linearGradient>
<linearGradient id="paint1_linear_680_37811" x1="29.501" y1="13.0005" x2="66.001" y2="139" gradientUnits="userSpaceOnUse">
<stop offset="0.25" stop-color="white"/>
<stop offset="1" stop-color="#B7B9BE"/>
</linearGradient>
<linearGradient id="paint2_linear_680_37811" x1="50.9976" y1="78.9995" x2="50.9976" y2="83.9995" gradientUnits="userSpaceOnUse">
<stop stop-color="#B7B9BE"/>
<stop offset="1" stop-color="white"/>
</linearGradient>
<linearGradient id="paint3_linear_680_37811" x1="50.9995" y1="94.999" x2="50.9995" y2="99.499" gradientUnits="userSpaceOnUse">
<stop stop-color="#B7B9BE"/>
<stop offset="1" stop-color="white"/>
</linearGradient>
<linearGradient id="paint4_linear_680_37811" x1="50.998" y1="62.9995" x2="50.998" y2="67.9995" gradientUnits="userSpaceOnUse">
<stop stop-color="#B7B9BE"/>
<stop offset="1" stop-color="white"/>
</linearGradient>
<linearGradient id="paint5_linear_680_37811" x1="95.8309" y1="60.8274" x2="92.9709" y2="63.9964" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="0.6" stop-color="#F0F1F2"/>
<stop offset="1" stop-color="white"/>
</linearGradient>
<clipPath id="clip0_680_37811">
<rect width="128" height="128" fill="white"/>
</clipPath>
<path id="stroke0_680_37811" d="M17.5334 30.6775C17.5334 18.8954 27.0846 9.34413 38.8667 9.34413L81.5334 9.34413C93.3154 9.34413 102.867 18.8954 102.867 30.6775L102.867 94.6775C102.867 106.46 93.3154 116.011 81.5334 116.011L38.8667 116.011C27.0846 116.011 17.5334 106.46 17.5334 94.6775L17.5334 30.6775Z"/>
<path id="stroke2_680_37811" d="M28.2026 81.342C28.2026 79.8692 29.3965 78.6753 30.8693 78.6753L73.536 78.6753C75.0087 78.6753 76.2026 79.8692 76.2026 81.342C76.2026 82.8147 75.0087 84.0086 73.536 84.0086H30.8693C29.3965 84.0086 28.2026 82.8147 28.2026 81.342Z"/>
<path id="stroke4_680_37811" d="M28.2046 97.3415C28.2046 95.8687 29.3985 94.6748 30.8713 94.6748L89.5379 94.6748C91.0107 94.6748 92.2046 95.8687 92.2046 97.3415C92.2046 98.8142 91.0107 100.008 89.5379 100.008H30.8713C29.3985 100.008 28.2046 98.8142 28.2046 97.3415Z"/>
<path id="stroke6_680_37811" d="M28.2031 65.342C28.2031 63.8692 29.397 62.6753 30.8698 62.6753L52.2031 62.6753C53.6759 62.6753 54.8698 63.8692 54.8698 65.342C54.8698 66.8147 53.6759 68.0086 52.2031 68.0086H30.8698C29.397 68.0086 28.2031 66.8147 28.2031 65.342Z"/>
</defs>
</svg>`,
    g1 = y1.replace(/680_37811/g, "6821_105179").replace(
      /<path d="M81\.8228 35\.9018[^>]*fill="#E2483D"\/>/,
      `<path d="M76.5 49.0005C77.8807 49.0005 79 50.1198 79 51.5005C79 52.8812 77.8807 54.0005 76.5 54.0005C75.1193 54.0005 74 52.8812 74 51.5005C74 50.1198 75.1193 49.0005 76.5 49.0005Z" fill="#E2483D"/>
<path d="M76.5 45.6672C75.5795 45.6672 74.8333 44.921 74.8333 44.0005L74.8333 35.6672C74.8333 34.7467 75.5795 34.0005 76.5 34.0005C77.4205 34.0005 78.1667 34.7467 78.1667 35.6672L78.1667 44.0005C78.1667 44.921 77.4205 45.6672 76.5 45.6672Z" fill="#E2483D"/>`,
    );
  var tr = {
    prd: {
      current: "v1.0",
      history: [
        {
          version: "v1.0",
          date: "2026-10-21",
          change: "New release",
          configHash: "aa7dc9b4fff0",
        },
      ],
      wip: [
        "FR-3.1-004 Game Type",
        "FR-3.1-013 Apply Prod Stat time range",
        "FR-3.1-014 Slot type",
      ],
      pageLastUpdated: "2026-11-04",
    },
    dataAvailabilityDoc: {
      current: "V1.41",
      history: [
        {
          version: "V1.41",
          date: "2026-11-02",
          change: "Event Report default must meet the end-date rule",
        },
        {
          version: "V1.4",
          date: "2026-10-15",
          change: "LCBO Order/Transaction History limits and default; add GDC",
        },
        { version: "V1.3", date: "2026-09-17", change: "Update Event Report" },
        {
          version: "V1.2",
          date: "2026-08-28",
          change: "Add Hedge Bet Detection",
        },
        {
          version: "V1.1",
          date: "2026-08-17",
          change:
            "Order and Transaction History template search by PID: 1 day to 168 hours",
        },
      ],
    },
    rule: "Each new PRD version is diffed against the previous one; the requirements config and traceability table update from that diff.",
  };
  var Fc = [
    {
      id: "KD-001",
      area: "Token",
      item: "text/subdued",
      detail:
        "Janus nodes give #3b3d42; the LCBO table header cell gives #505258. The prototype uses the Janus value.",
      triage: "Janus request (verify)",
      node: "LCBO 676:497454 vs Janus 28722:31701",
    },
    {
      id: "KD-002",
      area: "Assets",
      item: "Icons",
      detail:
        "The sandbox cannot download Figma-hosted assets, so icons are redrawn with a generic set, not the Janus icons. Needs an icon export from the team.",
      triage: "Prototype fix",
      node: "all icons",
    },
    {
      id: "KD-003",
      area: "Janus UAT",
      item: "Disabled colour tokens",
      detail:
        "Storybook UAT note: disabled uses the wrong tokens (should be border/secondary, text/disable). Prototype uses Janus tokens as designed.",
      triage: "Janus request",
      node: "Janus 29209:32718",
    },
    {
      id: "KD-004",
      area: "Janus UAT",
      item: "Focus ring",
      detail:
        "Janus spec: outline 3px, offset 4px. Prototype follows the spec, not Storybook.",
      triage: "Prototype fix",
      node: "Janus 29209:32718",
    },
    {
      id: "KD-005",
      area: "Layout",
      item: "GDC-only columns",
      detail:
        "Widths for attributes not in LCBO (Platform Type, Bullet Count, Prey Type, Room Ratio and others) are proposals.",
      triage: "Design decision (TRK-027)",
      node: "-",
    },
  ];
  var Ns = [
      "CNY",
      "USD",
      "KRW",
      "VND",
      "VND2",
      "MYR",
      "THB",
      "IDR",
      "IDR2",
      "INR",
      "JPY",
      "MMK",
      "MMK2",
      "AUD",
      "EUR",
      "GBP",
      "SGD",
      "CAD",
      "HKD",
      "BRL",
      "ARS",
      "BTC",
      "ETH",
      "PHP",
      "RUB",
      "TRY",
      "USDT",
    ],
    ne = {
      "GMT+8": { label: "UTC+8", min: 480 },
      UTC: { label: "UTC", min: 0 },
      "UTC-4": { label: "UTC-4", min: -240 },
    },
    Sc = (e) => ({ minimumFractionDigits: e, maximumFractionDigits: e });
  function Dc(e, { decimals: t = 4, neg: a = "-" } = {}) {
    if (e == null) return "null";
    if (e === 0) return "-";
    let r = Math.abs(e),
      i = e < 0,
      s = Math.pow(10, -t),
      n,
      o = "";
    return (
      r < 1 && Math.round(r / s) === 0
        ? ((o = "~"), (n = s.toFixed(t)))
        : (n = r.toLocaleString("en-US", Sc(t))),
      i ? (a === "()" ? `${o}(${n})` : `${o}-${n}`) : o + n
    );
  }
  var Tc = (e, t = 4) => (e == null ? "null" : `${e.toFixed(t)}%`),
    Lc = (e) =>
      e >= 1e3
        ? e.toLocaleString("en-US", Sc(2))
        : e >= 1e-4
          ? e.toFixed(4)
          : e.toExponential(2),
    ai = (e) => e.toLocaleString("en-US"),
    Ca = (e) => String(e).padStart(2, "0");
  function As(e, t) {
    let a = new Date(e + t * 6e4);
    return {
      y: a.getUTCFullYear(),
      m: a.getUTCMonth() + 1,
      d: a.getUTCDate(),
      h: a.getUTCHours(),
      mi: a.getUTCMinutes(),
      s: a.getUTCSeconds(),
      dow: a.getUTCDay(),
    };
  }
  var Bs = (e, t) => {
      let a = As(e, t);
      return `${a.y}/${Ca(a.m)}/${Ca(a.d)}`;
    },
    Ms = (e, t, a = !0) => {
      let r = As(e, t);
      return `${Ca(r.h)}:${Ca(r.mi)}${a ? ":" + Ca(r.s) : ""}`;
    },
    ar = (e, t) => `${Bs(e, t)} ${Ms(e, t, !1)}`;
  function Qe(e, t) {
    let a = As(e, t);
    return Date.UTC(a.y, a.m - 1, a.d) - t * 6e4;
  }
  var ie = 864e5,
    ri = (e, t) => {
      let a = As(e, t);
      return `${a.y}-${Ca(a.m)}-${Ca(a.d)}`;
    };
  function C1(e, t, a, r) {
    let [i, s, n] = e.split("-").map(Number),
      [o, p] = t.split(":").map(Number);
    return Date.UTC(i, s - 1, n, o, p, r) - a * 6e4;
  }
  var va = (e) => /^([01]\d|2[0-3]):[0-5]\d$/.test(e);
  var pe = { queryMs: 7 * ie, availMs: 730 * ie, pageSize: 100, maxTags: 10 },
    Ac = ["Live", "Slots", "YoPlay", "Fish Hunter", "Ocean Hunter"],
    x1 = {
      Live: ["Baccarat", "Dragon Tiger", "Roulette"],
      Slots: ["Spooky Kabuki"],
      YoPlay: ["YoPlay game (TBC)"],
      "Fish Hunter": ["Fish Hunter game (TBC)"],
      "Ocean Hunter": ["Ocean Hunter game (TBC)"],
    },
    Bc = ["Slot type A", "Slot type B", "Slot type C"],
    v1 = [
      "TST",
      "PT01",
      "PT02",
      "EZ01",
      "EZ02",
      "LK01",
      "LK02",
      "GD01",
      "GD02",
      "GD03",
      "AS01",
      "AS02",
      "AS03",
      "EU01",
      "EU02",
      "NA01",
      "NA02",
      "SA01",
    ],
    pt = {
      root: { label: "Root (internal administrator)", pids: v1 },
      cs: { label: "Customer service (admin)", pids: v1.slice(0, 9) },
      operator: { label: "Game operator", pids: ["TST", "PT01"] },
    },
    R1 = {
      CNY: 1,
      USD: 7.2,
      KRW: 0.0052,
      VND: 29e-5,
      VND2: 29e-5,
      MYR: 1.55,
      THB: 0.2,
      IDR: 45e-5,
      IDR2: 45e-5,
      INR: 0.086,
      JPY: 0.047,
      MMK: 0.0034,
      MMK2: 0.0034,
      AUD: 4.7,
      EUR: 7.8,
      GBP: 9.1,
      SGD: 5.3,
      CAD: 5.2,
      HKD: 0.92,
      BRL: 1.3,
      ARS: 0.0072,
      BTC: 65e4,
      ETH: 24e3,
      PHP: 0.13,
      RUB: 0.078,
      TRY: 0.21,
      USDT: 7.2,
    },
    Mc = [
      "CNY",
      "USD",
      "KRW",
      "VND",
      "MYR",
      "THB",
      "IDR",
      "JPY",
      "EUR",
      "GBP",
      "SGD",
      "HKD",
    ],
    Oc = [0.3, 0.18, 0.1, 0.06, 0.06, 0.06, 0.05, 0.05, 0.04, 0.03, 0.03, 0.04];
  function Yd(e) {
    return () => {
      ((e |= 0), (e = (e + 1831565813) | 0));
      let t = Math.imul(e ^ (e >>> 15), 1 | e);
      return (
        (t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
        ((t ^ (t >>> 14)) >>> 0) / 4294967296
      );
    };
  }
  var O = Yd(20261124),
    Nt = (e) => e[Math.floor(O() * e.length)],
    ii = (e, t) => {
      let a = O(),
        r = 0;
      for (let i = 0; i < e.length; i++) if (((r += t[i]), a < r)) return e[i];
      return e[e.length - 1];
    },
    yt = (e) => {
      let t = "";
      for (let a = 0; a < e; a++) t += Math.floor(O() * 10);
      return t;
    },
    qd = (e) => {
      let t = "";
      for (let a = 0; a < e; a++)
        t += String.fromCharCode(65 + Math.floor(O() * 26));
      return t;
    },
    ge = (e) => Math.round(e * 1e4) / 1e4,
    gt = Date.now(),
    Os = gt - 21 * ie,
    Es = Qe(gt, 480),
    k1 = ["Dave", "DAVE", "daVe", "Dave123", "eezeDave"];
  for (let e = 0; e < 300; e++) k1.push("u" + yt(4));
  var Ec = () => (O() < 0.08 ? Nt(k1.slice(0, 5)) : Nt(k1.slice(5))),
    Ic = () => ii(v1, [0.22, ...Array(17).fill(0.78 / 17)]),
    _c = () =>
      O() < 0.05
        ? `2001:db8::${Math.floor(O() * 65535).toString(16)}`
        : `${1 + Math.floor(O() * 222)}.${Math.floor(O() * 256)}.${Math.floor(O() * 256)}.${Math.floor(O() * 254)}`,
    Jd = (e) => 1 / R1[e],
    b1 = (e, t) => ge(t * Jd(e)),
    Qd = {
      Baccarat: ["Banker", "Player", "Tie", "Banker pair"],
      Roulette: ["Red", "Black", "Straight", "Odd"],
      "Dragon Tiger": ["Dragon", "Tiger", "Tie"],
      "Sic Bo": ["Big", "Small", "Triple"],
      Blackjack: ["Main", "Pair"],
      "Bull Bull": ["Banker", "Player"],
    };
  var Xd = [
      "Shark",
      "Crab",
      "Turtle",
      "Dragon",
      "Jellyfish",
      "Squid",
      "Golden toad",
    ],
    e3 = ["Mini", "Minor", "Major", "Grand"],
    Gc = [],
    Is = [];
  for (let e = 0; e < 14e3; e++) {
    let t = ii(["Live", "Slots", "YoPlay"], [0.55, 0.3, 0.15]),
      a = Nt(x1[t]),
      r = ii(Mc, Oc),
      i =
        O() < 0.7
          ? Es + Math.floor(O() * (gt - Es))
          : Os + Math.floor(O() * (gt - Os)),
      s = ii(["Settled", "Unsettled", "Cancelled"], [0.82, 0.09, 0.09]),
      n = b1(r, Math.exp(3 + O() * 5)),
      o = O() < 0.46,
      p = s === "Settled" ? ge(o ? n * (0.5 + O() * 7) : -n) : 0,
      u = t !== "Live" || O() < 0.1,
      f = s === "Settled" && u ? ge(n * 0.01) : 0,
      m = s === "Settled" && u && O() < 0.006 ? ge(n * (50 + O() * 400)) : 0;
    Gc.push({
      kind: "order",
      category: t,
      gameType: a,
      originalCurrency: r,
      billTime: i,
      status: s,
      settleTime:
        s === "Settled" ? i + (20 + Math.floor(O() * 70)) * 1e3 : null,
      orderId: "26" + yt(13),
      mainOrderId: t === "Slots" ? "26" + yt(13) : null,
      playerName: Ec(),
      bettingIp: _c(),
      pid: Ic(),
      device: O() < 0.55 ? "Mobile" : "PC",
      grossAmount: p,
      wagered: n,
      validWagered: s === "Settled" ? ge(n * (0.6 + O() * 0.4)) : 0,
      jackpotContribute: f,
      jackpotPayout: m,
      jackpotSettlement: ge(f - m),
      platformType: t,
      playType:
        t === "Live"
          ? Nt(Qd[a])
          : t === "Slots"
            ? Nt(["Base Game", "Buy Free Game"])
            : null,
      roundId: "GD0" + yt(8) + qd(2),
      videoRoom: t === "Live" ? yt(50) : null,
      slotType: t === "Slots" ? Nt(Bc) : null,
      yoplayJackpot: t === "YoPlay" ? O() < 0.3 : !1,
    });
  }
  for (let e = 0; e < 2400; e++) {
    let t = O() < 0.6 ? "Fish Hunter" : "Ocean Hunter",
      a = ii(Mc, Oc),
      r =
        O() < 0.7
          ? Es + Math.floor(O() * (gt - 3e5 - Es))
          : Os + Math.floor(O() * (gt - Os - 3e5)),
      i = r + (30 + Math.floor(O() * 210)) * 1e3,
      s = 3 + Math.floor(O() * 6),
      n = [];
    for (let m = 0; m < s; m++) {
      let g = b1(a, 5 + O() * 120),
        C = O() < 0.35,
        b = C ? ge(g * (1 + O() * 29)) : 0,
        w = O() < 0.03 ? ge(g * 100) : 0;
      n.push({
        orderId: "26" + yt(13),
        billTime: r + Math.floor(O() * (i - r)),
        preyType: Nt(Xd),
        preyId: "P" + yt(3),
        wagered: g,
        grossAmount: ge(b - g),
        jackpotCommission: ge(g * 0.01),
        jackpotCommissionPct: 1,
        jackpotPayout: w,
        prizeLevel: w ? Nt(e3) : null,
        hitStatus: C ? "Hit" : "Miss",
      });
    }
    n.sort((m, g) => m.billTime - g.billTime);
    let o = (m) => ge(n.reduce((g, C) => g + C[m], 0)),
      p = o("jackpotCommission"),
      u = o("jackpotPayout"),
      f =
        O() < 0.25
          ? Array.from({ length: 1 + Math.floor(O() * 2) }, () => ({
              weaponId: "W" + yt(4),
              weaponLevel: 1 + Math.floor(O() * 5),
              power: 2 + Math.floor(O() * 9),
              weaponHuntCredit: b1(a, 20 + O() * 400),
            }))
          : [];
    Is.push({
      kind: "scene",
      category: t,
      gameType: Nt(x1[t]),
      originalCurrency: a,
      startTime: r,
      endTime: i,
      sceneId: "SC" + yt(9),
      roomNumber: yt(50),
      roomRatio: ge(0.92 + O() * 0.06),
      playerName: Ec(),
      bettingIp: _c(),
      pid: Ic(),
      device: O() < 0.55 ? "Mobile" : "PC",
      bulletCount: s,
      wagered: o("wagered"),
      grossAmount: o("grossAmount"),
      jackpotContribute: p,
      jackpotPayout: u,
      jackpotSettlement: ge(p - u),
      bullets: n,
      weapons: f,
    });
  }
  var t3 = (e) => ({
      kind: "scene",
      category: e.category,
      platformType: e.category,
      gameType: e.gameType,
      originalCurrency: e.originalCurrency,
      billTime: e.startTime,
      settleTime: e.endTime,
      status: null,
      orderId: null,
      mainOrderId: null,
      playerName: e.playerName,
      bettingIp: e.bettingIp,
      pid: e.pid,
      device: e.device,
      grossAmount: e.grossAmount,
      wagered: e.wagered,
      validWagered: e.wagered,
      jackpotContribute: e.jackpotContribute,
      jackpotPayout: e.jackpotPayout,
      jackpotSettlement: e.jackpotSettlement,
      playType: null,
      roundId: e.sceneId,
      sceneId: e.sceneId,
      videoRoom: e.roomNumber,
      slotType: null,
      yoplayJackpot: !1,
    }),
    a3 = Gc.concat(Is.map(t3)),
    Y = { failSearch: 0, failPopup: 0, failTable: 0, thirdParty: !0, speed: "normal" },
    r3 = { fast: 120, normal: 650, slow: 3500 },
    si = () =>
      new Promise((e) => setTimeout(e, r3[Y.speed] + Math.random() * 120)),
    Oe = class extends Error {
      constructor(t, a, r) {
        (super(a), (this.code = t), (this.field = r));
      }
    };
  function _s(e, t, a = 0) {
    if (e === t) return 1;
    let r = (i) => 1 + 0.015 * Math.sin(a / 3 + i.charCodeAt(0));
    return (R1[e] * r(e)) / (R1[t] * r(t));
  }
  async function Hc(e, t) {
    if ((await si(), Y.failPopup > 0))
      throw (Y.failPopup--, new Oe(500, "Exchange rates could not be loaded"));
    let a = Math.round(
      (Qe(gt, t) - Date.parse(e + "T00:00:00Z") + t * 6e4) / ie,
    );
    return {
      date: e,
      columns: ["KRW", "CNY", "USD"],
      rows: Ns.map((r) => ({
        currency: r === "KER" ? "KRW" : r,
        values: ["KRW", "CNY", "USD"].map((i) => _s(i, r, a)),
      })),
    };
  }
  async function zc(e) {
    return (
      await si(),
      {
        pids: (pt[e] || pt.root).pids,
        categories: Ac,
        gameTree: x1,
        currencies: Ns,
        statuses: ["Settled", "Unsettled", "Cancelled"],
        devices: ["Mobile", "PC"],
        slotTypes: Bc,
        yoplayCategories: ["All", "Jackpot"],
        displayCurrencies: ["CNY", "USD", "KRW", "Original"],
        limits: pe,
      }
    );
  }
  var Wc = {
      billTime: (e) => e.billTime,
      settleTime: (e) => {
        var t;
        return (t = e.settleTime) != null ? t : -1;
      },
      mainOrderId: (e) => e.mainOrderId || "",
      orderId: (e) => e.orderId,
      playerName: (e) => e.playerName.toLowerCase(),
      originalCurrency: (e) => e.originalCurrency,
      grossAmount: (e) => e._d.grossAmount,
      wagered: (e) => e._d.wagered,
      validWagered: (e) => e._d.validWagered,
      pid: (e) => e.pid,
      gameType: (e) => e.gameType,
    },
    Vc = {
      startTime: (e) => e.startTime,
      playerName: (e) => e.playerName.toLowerCase(),
      originalCurrency: (e) => e.originalCurrency,
      wagered: (e) => e._d.wagered,
      grossAmount: (e) => e._d.grossAmount,
      pid: (e) => e.pid,
    },
    Pc = {
      A: { key: "billTime", dir: "desc" },
      B: { key: "startTime", dir: "desc" },
    },
    i3 = {
      A: [
        ["billTime", "desc"],
        ["orderId", "asc"],
      ],
      B: [
        ["startTime", "desc"],
        ["sceneId", "asc"],
      ],
    },
    Nc = ["settleTime"],
    Kc = {
      A: Object.keys(Wc).filter((e) => !Nc.includes(e)),
      B: Object.keys(Vc).filter((e) => !Nc.includes(e)),
    };
  function rr(e) {
    let t = e || [];
    return t.length > 0 &&
      t.every((a) => a === "Fish Hunter" || a === "Ocean Hunter")
      ? "B"
      : "A";
  }
  function s3(e, t, a) {
    let r = e.time || {};
    if (!r.start || !r.end)
      throw new Oe(422, "Date & time is required", "time");
    if (r.end < r.start)
      throw new Oe(422, "End time must be after start time", "time");
    if (r.end - r.start > pe.queryMs)
      throw new Oe(
        422,
        "The selected period exceeds the maximum range of 7 days",
        "time",
      );
    if (r.end > Qe(gt, t) + ie)
      throw new Oe(422, "End date must not exceed today", "time");
    if (r.start < gt - pe.availMs)
      throw new Oe(
        422,
        "Start date is outside the 24 months of available data",
        "time",
      );
    let i = (e.pids || []).filter((s) => !a.includes(s));
    if (i.length)
      throw new Oe(
        403,
        `You do not have permission to search PID ${i.join(", ")}`,
        "pids",
      );
  }
  function w1(e, t, a, r) {
    let i = e.value.toLowerCase(),
      s = (u) => u != null && String(u).toLowerCase() === i,
      n = (u) => (r ? String(u).toLowerCase().startsWith(i) : s(u)),
      o = e.field,
      p = a === "B" ? t.bullets.some((u) => s(u.orderId)) : s(t.orderId);
    return o === "orderId"
      ? p
      : o === "playerName"
        ? n(t.playerName)
        : o === "roundId"
          ? s(t.roundId)
          : o === "bettingIp"
            ? s(t.bettingIp)
            : o === "mainBillNo"
              ? s(t.mainOrderId)
              : o === "sceneId"
                ? s(t.sceneId)
                : p ||
                  s(t.playerName) ||
                  s(t.roundId) ||
                  s(t.bettingIp) ||
                  s(t.mainOrderId) ||
                  s(t.sceneId);
  }
  function n3(e, t) {
    let a = t === "Original" ? 1 : _s(e.originalCurrency, t),
      r = (i) => (i == null ? i : ge(i * a));
    return {
      grossAmount: r(e.grossAmount),
      wagered: r(e.wagered),
      validWagered: r(e.validWagered),
      jackpotSettlement: r(e.jackpotSettlement),
      jackpotContribute: r(e.jackpotContribute),
      jackpotPayout: r(e.jackpotPayout),
    };
  }
  function Uc(e, t, a) {
    var m, g, C, b, w, T, h, d, y;
    s3(e, t, a);
    let r = (m = e.categories) != null && m.length ? e.categories : Ac,
      i = rr(e.categories),
      s = (g = e.pids) != null && g.length ? e.pids : a,
      n =
        (C = e.gameTypes) != null && C.length
          ? new Set(e.gameTypes.map((v) => v.split("|")[1]))
          : null,
      o = e.tags || [],
      p = (v) =>
        e.condition === "ALL"
          ? o.every((F) => w1(F, v, i, e.prefix))
          : o.some((F) => w1(F, v, i, e.prefix)),
      u;
    (i === "B"
      ? (u = Is.filter(
          (v) =>
            r.includes(v.category) &&
            v.startTime >= e.time.start &&
            v.startTime <= e.time.end,
        ))
      : (u = a3.filter(
          (v) =>
            r.includes(v.category) &&
            v.billTime >= e.time.start &&
            v.billTime <= e.time.end,
        )),
      (u = u.filter((v) => s.includes(v.pid))),
      n && (u = u.filter((v) => n.has(v.gameType))),
      i === "A" &&
        ((b = e.devices) != null &&
          b.length &&
          (u = u.filter((v) => e.devices.includes(v.device))),
        (w = e.currencies) != null &&
          w.length &&
          (u = u.filter((v) => e.currencies.includes(v.originalCurrency))),
        (T = e.statuses) != null &&
          T.length &&
          (u = u.filter((v) => e.statuses.includes(v.status))),
        (h = e.slotTypes) != null &&
          h.length &&
          r.includes("Slots") &&
          (d = e.categories) != null &&
          d.includes("Slots") &&
          (u = u.filter(
            (v) => v.category !== "Slots" || e.slotTypes.includes(v.slotType),
          )),
        e.yoplay === "Jackpot" &&
          (y = e.categories) != null &&
          y.includes("YoPlay") &&
          (u = u.filter((v) => v.category !== "YoPlay" || v.yoplayJackpot))));
    let f = u;
    return (o.length && (u = u.filter(p)), { rows: u, caseKey: i, base: f });
  }
  function jc(e, t, a, r) {
    let i = a(e),
      s = a(t),
      n = i < s ? -1 : i > s ? 1 : 0;
    return r === "desc" ? -n : n;
  }
  async function Zc(e, t) {
    var k;
    if ((await si(), Y.failSearch > 0))
      throw (Y.failSearch--, new Oe(500, "The search service did not respond"));
    let a = (pt[t.role] || pt.root).pids,
      r = t.tz,
      { rows: i, caseKey: s, base: n } = Uc(e, r, a),
      o = e.displayAs || "CNY",
      p = i.map((R) => Object.assign({}, R, { _d: n3(R, o) })),
      u = s === "B" ? Vc : Wc,
      f =
        s === "A" &&
        (!((k = e.categories) != null && k.length) ||
          e.categories.includes("Slots")),
      m = e.sort && u[e.sort.key] ? e.sort : Pc[s];
    m.key === "mainOrderId" && !f && (m = Pc[s]);
    let g = { ...u, orderId: (R) => R.orderId, sceneId: (R) => R.sceneId },
      C = [[m.key, m.dir]];
    (i3[s].forEach(([R, x]) => {
      C.some((P) => P[0] === R) || C.push([R, x]);
    }),
      p.sort((R, x) => {
        for (let [P, S] of C) {
          let G = jc(R, x, g[P] || u[P], S);
          if (G) return G;
        }
        return 0;
      }));
    let b = p.length,
      w = Math.max(1, Math.ceil(b / pe.pageSize)),
      T = Math.min(Math.max(1, e.page || 1), w),
      h = p.slice((T - 1) * pe.pageSize, T * pe.pageSize),
      d = e.tags || [],
      y =
        b > 0 && d.length
          ? d
              .filter((R) => !n.some((x) => w1(R, x, s, e.prefix)))
              .map((R) => R.value)
          : [],
      v = (R) => {
        let x = R.orderId.replace(/\D/g, ""),
          P = (parseInt(x.slice(-2), 10) % 12) + 1,
          S = (parseInt(x.slice(-3, -1), 10) % 12) + 1;
        return R.playType === "Banker"
          ? `Banker ${P}pt, Player ${S}pt`
          : `Player ${S}pt, Banker ${P}pt`;
      },
      F = h.map((R) => ({
        ...R,
        display: {
          ...R._d,
          currency: o === "Original" ? R.originalCurrency : o,
        },
        _d: void 0,
        bullets: void 0,
        weapons: void 0,
        gameResult:
          s === "B" ? Y.thirdParty : R.category === "Live" ? v(R) : null,
      }));
    return {
      meta: {
        case: s,
        total: b,
        page: T,
        pages: w,
        pageSize: pe.pageSize,
        showMainOrderId: f,
        unmatched: y,
        displayAs: o,
        sort: m,
        tz: r,
      },
      rows: F,
    };
  }
  async function $c(e, t) {
    if ((await si(), Y.failPopup > 0))
      throw (Y.failPopup--, new Oe(500, "Grand total could not be loaded"));
    let a = (pt[t.role] || pt.root).pids,
      { rows: r, caseKey: i } = Uc(e, t.tz, a),
      s =
        i === "B"
          ? [
              "grossAmount",
              "wagered",
              "jackpotSettlement",
              "jackpotContribute",
              "jackpotPayout",
            ]
          : [
              "grossAmount",
              "validWagered",
              "wagered",
              "jackpotSettlement",
              "jackpotContribute",
              "jackpotPayout",
            ],
      n = {};
    r.forEach((m) => {
      let g = m.originalCurrency;
      ((n[g] = n[g] || Object.fromEntries(s.map((C) => [C, 0]))),
        s.forEach((C) => {
          n[g][C] += C === "validWagered" && m.kind === "scene" ? 0 : m[C];
        }));
    });
    let o = e.displayAs || "CNY",
      p = Ns.filter((m) => n[m]),
      u = p.map((m) => ({
        currency: m,
        values: Object.fromEntries(s.map((g) => [g, ge(n[m][g])])),
      })),
      f = null;
    return (
      o !== "Original" &&
        (f = Object.fromEntries(
          s.map((m) => [m, ge(p.reduce((g, C) => g + n[C][m] * _s(C, o), 0))]),
        )),
      {
        case: i,
        mixed:
          i === "A" &&
          r.some(
            (m) =>
              m.platformType === "Fish Hunter" ||
              m.platformType === "Ocean Hunter",
          ),
        keys: s,
        portions: u,
        total: f,
        displayAs: o,
        records: r.length,
      }
    );
  }
  var l3 = {
      billTime: (e) => e.billTime,
      orderId: (e) => e.orderId,
      preyId: (e) => e.preyId,
      wagered: (e) => e._d.wagered,
      grossAmount: (e) => e._d.grossAmount,
      jackpotCommission: (e) => e._d.jackpotCommission,
      jackpotCommissionPct: (e) => e.jackpotCommissionPct,
      jackpotPayout: (e) => e._d.jackpotPayout,
    },
    o3 = {
      billTime: (e) => e.billTime,
      orderId: (e) => e.orderId,
      jackpotPayout: (e) => e._d.jackpotPayout,
    },
    p3 = { billTime: (e) => e.billTime };
  async function Yc(e, t) {
    let r = await Yc0(e, t);
    if (Y.failTable && !e.only) {
      let k = ["weapon", "jackpot", "general"].find(
        (x) => x === "general" || r[x].total > 0,
      );
      ((Y.failTable = 0),
        (r = { ...r, [k]: { ...r[k], rows: [] }, failed: { [k]: !0 } }));
    }
    return r;
  }
  async function Yc0(e, t) {
    var b, w, T, h, d, y;
    if ((await si(), Y.failPopup > 0))
      throw (Y.failPopup--, new Oe(500, "Game result could not be loaded"));
    let a = Is.find((v) => v.sceneId === e.sceneId);
    if (!a) throw new Oe(404, "Scene not found");
    if (!(pt[t.role] || pt.root).pids.includes(a.pid))
      throw new Oe(403, `You do not have permission for PID ${a.pid}`);
    let r = e.displayAs || "CNY",
      i = r === "Original" ? 1 : _s(a.originalCurrency, r),
      s = (v) => (v == null ? v : ge(v * i)),
      n = e.tags || [],
      o = (v, F) => {
        let k = v.value.toLowerCase();
        return v.field === "orderId"
          ? F.orderId.toLowerCase() === k
          : v.field === "playerName"
            ? e.prefix
              ? a.playerName.toLowerCase().startsWith(k)
              : a.playerName.toLowerCase() === k
            : F.orderId.toLowerCase() === k || a.playerName.toLowerCase() === k;
      },
      p = (v) =>
        n.length
          ? e.condition === "ALL"
            ? n.every((F) => o(F, v))
            : n.some((F) => o(F, v))
          : !0,
      u = a.bullets
        .map((v) => ({
          ...v,
          sceneId: a.sceneId,
          roomNumber: a.roomNumber,
          roomRatio: a.roomRatio,
          playerName: a.playerName,
          device: a.device,
          _d: {
            wagered: s(v.wagered),
            grossAmount: s(v.grossAmount),
            jackpotCommission: s(v.jackpotCommission),
            jackpotPayout: s(v.jackpotPayout),
            jackpotCommissionPct: v.jackpotCommissionPct,
          },
        }))
        .filter(p),
      f = (v, F, k, R, x) => {
        let P = k && F[k.key] ? k : { key: "billTime", dir: "desc" },
          S = [
            [P.key, P.dir],
            ["billTime", "desc"],
            ["orderId", "asc"],
          ],
          G = new Set(),
          z = S.filter(([et]) => (G.has(et) ? !1 : G.add(et))),
          H = v;
        H.sort((et, Xt) => {
          for (let [wa, ea] of z) {
            let lr = F[wa] || ((W) => W[wa]),
              B = jc(et, Xt, lr, ea);
            if (B) return B;
          }
          return 0;
        });
        let I = Math.max(1, Math.ceil(H.length / pe.pageSize)),
          Ee = Math.min(Math.max(1, R || 1), I);
        return {
          total: H.length,
          page: Ee,
          pages: I,
          sort: P,
          rows: H.slice((Ee - 1) * pe.pageSize, Ee * pe.pageSize).map((et) => ({
            ...et,
            display: et._d,
            _d: void 0,
          })),
        };
      },
      m = u
        .filter((v) => v.jackpotPayout > 0)
        .map((v) => ({ ...v, prizeLevel: v.prizeLevel })),
      g = a.weapons.map((v, F) => ({
        ...v,
        billTime: a.startTime + F * 1e3,
        roomNumber: a.roomNumber,
        roomRatio: a.roomRatio,
        playerName: a.playerName,
        _d: { weaponHuntCredit: s(v.weaponHuntCredit) },
      })),
      C = e.tables || {};
    return {
      scene: {
        sceneId: a.sceneId,
        pid: a.pid,
        category: a.category,
        currency: a.originalCurrency,
        displayAs: r,
        roomNumber: a.roomNumber,
        roomRatio: a.roomRatio,
        startTime: a.startTime,
      },
      general: f(
        u,
        l3,
        (b = C.general) == null ? void 0 : b.sort,
        (w = C.general) == null ? void 0 : w.page,
      ),
      jackpot: f(
        m,
        o3,
        (T = C.jackpot) == null ? void 0 : T.sort,
        (h = C.jackpot) == null ? void 0 : h.page,
      ),
      weapon: f(
        g,
        p3,
        (d = C.weapon) == null ? void 0 : d.sort,
        (y = C.weapon) == null ? void 0 : y.page,
      ),
    };
  }
  var Xe = gt;
  var Gs = {
      Mobile: {
        vb: "0 0 20 20",
        body: '<path fill="#505258" d="M11.25 1.04199C12.2143 1.04199 13.0005 1.04088 13.6191 1.12402C14.2556 1.20962 14.8075 1.39454 15.248 1.83496C15.6886 2.27554 15.8744 2.82822 15.96 3.46484C16.043 4.0833 16.042 4.86914 16.042 5.83301V14.167C16.042 15.1311 16.0431 15.9176 15.96 16.5361C15.8743 17.1726 15.6885 17.7246 15.248 18.165C14.8075 18.6055 14.2556 18.7904 13.6191 18.876C13.0005 18.9591 12.2143 18.958 11.25 18.958H8.75C7.7857 18.958 6.99947 18.9591 6.38086 18.876C5.74439 18.7904 5.19246 18.6055 4.75195 18.165C4.3115 17.7246 4.12664 17.1725 4.04102 16.5361C3.95788 15.9176 3.95801 15.1311 3.95801 14.167V5.83301C3.95801 4.86907 3.95794 4.08332 4.04102 3.46484C4.12661 2.82822 4.31138 2.27554 4.75195 1.83496C5.19246 1.39454 5.74439 1.20962 6.38086 1.12402C6.99947 1.04088 7.7857 1.04199 8.75 1.04199H11.25ZM8.75 2.29199C7.75024 2.29199 7.06287 2.29293 6.54688 2.3623C6.04929 2.42925 5.80531 2.54927 5.63574 2.71875C5.46616 2.88834 5.34626 3.13302 5.2793 3.63086C5.20999 4.14675 5.20801 4.83372 5.20801 5.83301V14.167C5.20801 15.1666 5.20993 15.8542 5.2793 16.3701C5.34627 16.8676 5.46621 17.1117 5.63574 17.2812C5.80531 17.4507 6.04929 17.5707 6.54688 17.6377C7.06287 17.7071 7.75024 17.708 8.75 17.708H11.25C12.2498 17.708 12.9371 17.7071 13.4531 17.6377C13.9507 17.5707 14.1947 17.4507 14.3643 17.2812C14.5338 17.1117 14.6537 16.8676 14.7207 16.3701C14.7901 15.8542 14.792 15.1666 14.792 14.167V5.83301C14.792 4.83372 14.79 4.14675 14.7207 3.63086C14.6537 3.13302 14.5338 2.88834 14.3643 2.71875C14.1947 2.54927 13.9507 2.42925 13.4531 2.3623C12.9371 2.29293 12.2498 2.29199 11.25 2.29199H8.75ZM10.0078 15C10.4679 15 10.8416 15.3729 10.8418 15.833C10.8418 16.2932 10.4681 16.667 10.0078 16.667H10C9.53976 16.667 9.16699 16.2932 9.16699 15.833C9.16717 15.3729 9.53987 15 10 15H10.0078Z"/>',
      },
      PC: {
        vb: "0 0 20 20",
        body: '<path fill="#505258" d="M13.333 1.875C14.4938 1.875 15.4281 1.87327 16.1602 1.97168C16.91 2.07255 17.5415 2.28952 18.043 2.79102C18.5443 3.29256 18.7605 3.9239 18.8613 4.67383C18.9597 5.40589 18.958 6.33931 18.958 7.5V9.16699C18.958 10.3276 18.9597 11.2611 18.8613 11.9932C18.7605 12.7431 18.5444 13.3744 18.043 13.876C17.5415 14.3775 16.9101 14.5944 16.1602 14.6953C15.4281 14.7937 14.4938 14.792 13.333 14.792H11.042V16.25C11.042 16.5952 11.3218 16.875 11.667 16.875H13.333C13.6782 16.875 13.958 17.1548 13.958 17.5C13.958 17.8452 13.6782 18.125 13.333 18.125H6.66699C6.32181 18.125 6.04199 17.8452 6.04199 17.5C6.04199 17.1548 6.32182 16.875 6.66699 16.875H8.33301C8.67819 16.875 8.95801 16.5952 8.95801 16.25V14.792H6.66699C5.50652 14.792 4.57283 14.7936 3.84082 14.6953C3.09073 14.5945 2.45863 14.3776 1.95703 13.876C1.45559 13.3744 1.23952 12.7431 1.13867 11.9932C1.04027 11.2611 1.04199 10.3276 1.04199 9.16699V7.5C1.04199 6.33931 1.04028 5.40589 1.13867 4.67383C1.2395 3.9239 1.45567 3.29256 1.95703 2.79102C2.45863 2.28942 3.09073 2.07253 3.84082 1.97168C4.57283 1.87334 5.5065 1.875 6.66699 1.875H13.333ZM6.66699 3.125C5.47103 3.125 4.63625 3.12636 4.00684 3.21094C3.39554 3.29316 3.07142 3.4442 2.84082 3.6748C2.61037 3.90542 2.4601 4.22963 2.37793 4.84082C2.29339 5.4702 2.29199 6.30424 2.29199 7.5V9.16699C2.29199 10.3628 2.29336 11.1968 2.37793 11.8262C2.46012 12.4375 2.61028 12.7616 2.84082 12.9922C3.07141 13.2228 3.39559 13.3729 4.00684 13.4551C4.63625 13.5397 5.47103 13.542 6.66699 13.542H13.333C14.529 13.542 15.3637 13.5397 15.9932 13.4551C16.6044 13.3729 16.9286 13.2228 17.1592 12.9922C17.3897 12.7616 17.5399 12.4375 17.6221 11.8262C17.7066 11.1968 17.708 10.3628 17.708 9.16699V7.5C17.708 6.30424 17.7066 5.4702 17.6221 4.84082C17.5399 4.22962 17.3896 3.90542 17.1592 3.6748C16.9286 3.4442 16.6045 3.29316 15.9932 3.21094C15.3637 3.12636 14.529 3.125 13.333 3.125H6.66699Z"/>',
      },
      Settled: {
        vb: "0 0 20 20",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="#2ABB7F" d="M10 1.25C5.16751 1.25 1.25 5.16751 1.25 10C1.25 14.8325 5.16751 18.75 10 18.75C14.8325 18.75 18.75 14.8325 18.75 10C18.75 5.16751 14.8325 1.25 10 1.25Z"/><path fill="#fff" d="M15.4667 6.52353C15.102 6.15882 14.5107 6.15882 14.146 6.52353L8.54673 12.1228L6.17824 9.7543C5.81353 9.38959 5.22222 9.38959 4.85752 9.7543C4.49281 10.119 4.49281 10.7103 4.85752 11.075L7.88636 14.1039C8.25107 14.4686 8.84238 14.4686 9.20709 14.1039L15.4667 7.84426C15.8314 7.47955 15.8314 6.88824 15.4667 6.52353Z"/>',
      },
      Unsettled: {
        vb: "0 0 20 20",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="#4688EC" d="M10 18.75C14.8325 18.75 18.75 14.8325 18.75 10C18.75 5.16751 14.8325 1.25 10 1.25C5.16751 1.25 1.25 5.16751 1.25 10C1.25 14.8325 5.16751 18.75 10 18.75Z"/><path fill="#fff" d="M10.4688 7.5C10.9865 7.5 11.4062 7.08027 11.4062 6.5625C11.4062 6.04473 10.9865 5.625 10.4688 5.625C9.95098 5.625 9.53125 6.04473 9.53125 6.5625C9.53125 7.08027 9.95098 7.5 10.4688 7.5Z"/><path fill="#fff" d="M8.59375 9.375C8.59375 9.72018 8.87357 10 9.21875 10L9.84375 10V13.75C9.84375 14.0952 10.1236 14.375 10.4688 14.375C10.8139 14.375 11.0938 14.0952 11.0938 13.75V9.375C11.0938 9.02982 10.8139 8.75 10.4688 8.75L9.21875 8.75C8.87357 8.75 8.59375 9.02982 8.59375 9.375Z"/>',
      },
      Cancelled: {
        vb: "0 0 20 20",
        body: '<path fill="#DDB30E" d="M1.25 10C1.25 5.87521 1.25 3.81282 2.53141 2.53141C3.81282 1.25 5.87521 1.25 10 1.25C14.1248 1.25 16.1872 1.25 17.4686 2.53141C18.75 3.81282 18.75 5.87521 18.75 10C18.75 14.1248 18.75 16.1872 17.4686 17.4686C16.1872 18.75 14.1248 18.75 10 18.75C5.87521 18.75 3.81282 18.75 2.53141 17.4686C1.25 16.1872 1.25 14.1248 1.25 10Z"/><path fill="#292A2E" d="M10.0008 13.5417C10.5186 13.5417 10.9383 13.9614 10.9383 14.4792C10.9383 14.9969 10.5186 15.4167 10.0008 15.4167C9.48305 15.4167 9.06331 14.9969 9.06331 14.4792C9.06331 13.9614 9.48305 13.5417 10.0008 13.5417Z"/><path fill="#292A2E" d="M10.0008 12.2917C9.65564 12.2917 9.37581 12.0118 9.37581 11.6667L9.37581 5.20833C9.37581 4.86316 9.65564 4.58333 10.0008 4.58333C10.346 4.58333 10.6258 4.86316 10.6258 5.20833L10.6258 11.6667C10.6258 12.0118 10.346 12.2917 10.0008 12.2917Z"/>',
      },
    },
    F1 = {
      $: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.7228 6.79069C14.7228 6.11921 14.3006 5.42607 13.4419 4.87093C12.5895 4.31992 11.3744 3.95866 10.0003 3.95866C8.6262 3.95866 7.41118 4.31992 6.55876 4.87093C5.70003 5.42607 5.27783 6.11921 5.27783 6.79069C5.27786 7.18796 5.35333 7.50555 5.49186 7.76318C5.62886 8.01791 5.84671 8.2489 6.18604 8.44922C6.88944 8.86438 8.08779 9.12874 10.0003 9.12874C11.9725 9.12874 13.5671 9.37432 14.6854 10.0133C15.2571 10.3401 15.7102 10.7729 16.016 11.326C16.3203 11.8767 16.4586 12.5102 16.4587 13.21C16.4587 14.7214 15.6341 15.7769 14.416 16.418C13.2327 17.0406 11.6585 17.292 10.0003 17.292C8.29714 17.292 6.72465 16.8844 5.55697 16.1925C4.40294 15.5087 3.54199 14.4742 3.54199 13.21C3.54212 12.8649 3.82189 12.585 4.16699 12.585C4.51209 12.585 4.79186 12.8649 4.79199 13.21C4.79199 13.8549 5.23698 14.5495 6.19417 15.1167C7.13772 15.6758 8.48194 16.042 10.0003 16.042C11.5637 16.042 12.9062 15.7995 13.8341 15.3112C14.7272 14.8411 15.2087 14.1676 15.2087 13.21C15.2086 12.6754 15.1039 12.2595 14.9222 11.9307C14.7418 11.6043 14.4657 11.327 14.0653 11.0981C13.2391 10.6261 11.917 10.3787 10.0003 10.3787C8.02397 10.3787 6.54844 10.1149 5.55046 9.52588C5.03944 9.22421 4.6495 8.83438 4.3916 8.35482C4.13523 7.87803 4.02786 7.34778 4.02783 6.79069C4.02783 5.55304 4.80346 4.5171 5.88005 3.82113C6.96291 3.12113 8.4214 2.70866 10.0003 2.70866C11.5793 2.70866 13.0377 3.12113 14.1206 3.82113C15.1972 4.5171 15.9728 5.55304 15.9728 6.79069C15.9727 7.13567 15.6928 7.41554 15.3478 7.41569C15.0027 7.41569 14.7229 7.13576 14.7228 6.79069Z" fill="#292A2E"/><path d="M9.37533 18.3337V1.66699C9.37533 1.32181 9.65515 1.04199 10.0003 1.04199C10.3455 1.04199 10.6253 1.32181 10.6253 1.66699V18.3337C10.6253 18.6788 10.3455 18.9587 10.0003 18.9587C9.65515 18.9587 9.37533 18.6788 9.37533 18.3337Z" fill="#292A2E"/></svg>',
      "@": '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 6.37533C10.9086 6.37533 11.7385 6.71013 12.3747 7.26237V7.00033C12.3747 6.65526 12.6546 6.3755 12.9997 6.37533C13.3449 6.37533 13.6247 6.65515 13.6247 7.00033V10.7503C13.6247 11.6477 14.3525 12.3754 15.2498 12.3755C16.1473 12.3755 16.875 11.6478 16.875 10.7503V10C16.875 6.20304 13.797 3.125 10 3.125C6.20304 3.125 3.125 6.20304 3.125 10C3.125 13.797 6.20304 16.875 10 16.875C11.5486 16.875 12.9761 16.3637 14.1252 15.5005C14.4011 15.2932 14.7935 15.3483 15.0008 15.6242C15.2081 15.9001 15.1523 16.2925 14.8763 16.4998C13.5182 17.5202 11.8287 18.125 10 18.125C5.51269 18.125 1.875 14.4873 1.875 10C1.875 5.51269 5.51269 1.875 10 1.875C14.4873 1.875 18.125 5.51269 18.125 10V10.7503C18.125 12.3381 16.8376 13.6255 15.2498 13.6255C14.2246 13.6254 13.3255 13.088 12.8166 12.2803C12.152 13.1003 11.1377 13.6255 10 13.6255C7.99797 13.6255 6.37533 12.002 6.37533 10C6.37547 7.99809 7.99806 6.37533 10 6.37533ZM7.62533 10C7.62533 11.3117 8.68832 12.3755 10 12.3755C11.3117 12.3755 12.3747 11.3117 12.3747 10C12.3745 8.68845 11.3116 7.62533 10 7.62533C8.68841 7.62533 7.62547 8.68845 7.62533 10Z" fill="#292A2E"/></svg>',
      "#": '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.0413 6.25021C16.3865 6.25021 16.6663 6.53003 16.6663 6.87521C16.6663 7.22039 16.3865 7.50021 16.0413 7.50021H4.79134C4.44616 7.50021 4.16634 7.22039 4.16634 6.87521C4.16634 6.53003 4.44616 6.25021 4.79134 6.25021H16.0413Z" fill="#292A2E"/><path d="M15.208 12.0835C15.5532 12.0835 15.833 12.3634 15.833 12.7085C15.833 13.0537 15.5532 13.3335 15.208 13.3335H3.95801C3.61283 13.3335 3.33301 13.0537 3.33301 12.7085C3.33301 12.3634 3.61283 12.0835 3.95801 12.0835H15.208Z" fill="#292A2E"/><path d="M8.13607 2.38058C8.20209 2.04192 8.53057 1.82074 8.8693 1.8866C9.20796 1.95263 9.42915 2.28111 9.36328 2.61984L6.44661 17.6198C6.38059 17.9585 6.05211 18.1797 5.71338 18.1138C5.37472 18.0478 5.15354 17.7193 5.2194 17.3806L8.13607 2.38058ZM13.5527 2.38058C13.6188 2.04192 13.9472 1.82074 14.286 1.8866C14.6246 1.95263 14.8458 2.28111 14.7799 2.61984L11.8633 17.6198C11.7973 17.9585 11.4688 18.1797 11.13 18.1138C10.7914 18.0478 10.5702 17.7193 10.6361 17.3806L13.5527 2.38058Z" fill="#292A2E"/></svg>',
    },
    S1 =
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 1.875C5.51269 1.875 1.875 5.51269 1.875 10C1.875 14.4873 5.51269 18.125 10 18.125C14.4873 18.125 18.125 14.4873 18.125 10C18.125 5.51269 14.4873 1.875 10 1.875ZM7.85041 6.52459C7.4843 6.15847 6.8907 6.15847 6.52459 6.52459C6.15847 6.8907 6.15847 7.4843 6.52459 7.85041L8.67418 10L6.52459 12.1496C6.15847 12.5157 6.15847 13.1093 6.52459 13.4754C6.8907 13.8415 7.4843 13.8415 7.85041 13.4754L10 11.3258L12.1496 13.4754C12.5157 13.8415 13.1093 13.8415 13.4754 13.4754C13.8415 13.1093 13.8415 12.5157 13.4754 12.1496L11.3258 10L13.4754 7.85041C13.8415 7.4843 13.8415 6.8907 13.4754 6.52459C13.1093 6.15847 12.5157 6.15847 12.1496 6.52459L10 8.67418L7.85041 6.52459Z" fill-rule="evenodd" clip-rule="evenodd" fill="#505258"/></svg>',
    qc =
      "M14.553 6.14366C14.9698 5.72685 15.6456 5.72685 16.0624 6.14366C16.4792 6.56047 16.4792 7.23625 16.0624 7.65306L8.90855 14.8069C8.49174 15.2237 7.81596 15.2237 7.39915 14.8069L3.93761 11.3454C3.5208 10.9286 3.5208 10.2528 3.93761 9.83597C4.35442 9.41916 5.0302 9.41916 5.44701 9.83597L8.15385 12.5428L14.553 6.14366Z",
    Jc =
      "M4.92227 9.33865C5.03125 9.16155 5.21489 9 5.46154 9L14.5385 9C14.7851 9 14.9687 9.16155 15.0777 9.33865C15.1892 9.51979 15.25 9.75425 15.25 10C15.25 10.2458 15.1892 10.4802 15.0777 10.6614C14.9687 10.8385 14.7851 11 14.5385 11L5.46154 11C5.21489 11 5.03125 10.8385 4.92227 10.6614C4.81079 10.4802 4.75 10.2458 4.75 10C4.75 9.75424 4.81079 9.51979 4.92227 9.33865Z",
    Qc =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.25 12C15.25 10.2051 13.7949 8.75 12 8.75H6C4.20507 8.75 2.75 10.2051 2.75 12V18C2.75 19.7949 4.20507 21.25 6 21.25H12C13.7949 21.25 15.25 19.7949 15.25 18V12ZM16.75 15.25H18C19.7949 15.25 21.25 13.7949 21.25 12V6C21.25 4.20507 19.7949 2.75 18 2.75H12C10.2051 2.75 8.75 4.20507 8.75 6V7.25H12C14.6234 7.25 16.75 9.37665 16.75 12V15.25ZM22.75 12C22.75 14.6234 20.6234 16.75 18 16.75H16.75V18C16.75 20.6234 14.6234 22.75 12 22.75H6C3.37665 22.75 1.25 20.6234 1.25 18V12C1.25 9.37665 3.37665 7.25 6 7.25H7.25V6C7.25 3.37665 9.37665 1.25 12 1.25H18C20.6234 1.25 22.75 3.37665 22.75 6V12Z" fill="#292A2E"/></svg>',
    Hs =
      '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.55125 11.2168C8.43507 11.3925 8.22581 11.5 8 11.5C7.77419 11.5 7.56493 11.3925 7.44875 11.2168L3.59161 5.38346C3.47245 5.20325 3.46933 4.97881 3.58344 4.79593C3.69755 4.61305 3.91125 4.5 4.14286 4.5H11.8571C12.0887 4.5 12.3024 4.61305 12.4166 4.79593C12.5307 4.97881 12.5275 5.20325 12.4084 5.38346L8.55125 11.2168Z" fill="#505258"/></svg>',
    Xc =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.8252 11.1731C17.0887 11.3474 17.25 11.6613 17.25 12C17.25 12.3387 17.0887 12.6526 16.8252 12.8269L8.07518 18.6126C7.80487 18.7913 7.46821 18.796 7.19389 18.6248C6.91957 18.4537 6.75 18.1331 6.75 17.7857L6.75 6.21429C6.75 5.86688 6.91957 5.54633 7.19389 5.37516C7.46821 5.204 7.80487 5.20868 8.07519 5.38742L16.8252 11.1731Z" fill="#505258"/></svg>',
    eu =
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.6912 5.17982C16.2123 4.65881 17.057 4.65881 17.578 5.17982C18.099 5.70083 18.099 6.54556 17.578 7.06657L8.63568 16.0089C8.11467 16.5299 7.26994 16.5299 6.74893 16.0089L2.42201 11.682C1.901 11.1609 1.901 10.3162 2.42201 9.79521C2.94302 9.27419 3.78775 9.27419 4.30876 9.79521L7.69231 13.1788L15.6912 5.17982Z" fill="#216E4E"/></svg>',
    D1 =
      '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.44876 4.78321C7.56493 4.60751 7.77419 4.5 8 4.5C8.22581 4.5 8.43507 4.60751 8.55125 4.78321L12.4084 10.6165C12.5275 10.7968 12.5307 11.0212 12.4166 11.2041C12.3024 11.387 12.0887 11.5 11.8571 11.5L4.14286 11.5C3.91125 11.5 3.69755 11.387 3.58344 11.2041C3.46933 11.0212 3.47245 10.7968 3.59161 10.6165L7.44876 4.78321Z" fill="#505258"/></svg>',
    T1 = {
      pid: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.583 10.208C15.3503 10.208 15.977 10.2075 16.4775 10.2617C16.9894 10.3172 17.4439 10.4366 17.8418 10.7256C18.0717 10.8926 18.2734 11.0953 18.4404 11.3252C18.7296 11.7232 18.8488 12.1774 18.9043 12.6895C18.9585 13.1899 18.958 13.8159 18.958 14.583C18.958 15.3503 18.9585 15.977 18.9043 16.4775C18.8488 16.9894 18.7295 17.4439 18.4404 17.8418C18.2735 18.0715 18.0715 18.2735 17.8418 18.4404C17.4439 18.7295 16.9894 18.8488 16.4775 18.9043C15.977 18.9585 15.3503 18.958 14.583 18.958H10.417C9.64995 18.958 9.02389 18.9585 8.52344 18.9043C8.01133 18.8488 7.55625 18.7296 7.1582 18.4404C6.92845 18.2735 6.72653 18.0715 6.55957 17.8418C6.27047 17.4439 6.15124 16.9894 6.0957 16.4775C6.04147 15.977 6.04199 15.3503 6.04199 14.583C6.04199 13.8159 6.04148 13.1899 6.0957 12.6895C6.15122 12.1774 6.27044 11.7232 6.55957 11.3252C6.72659 11.0953 6.92834 10.8926 7.1582 10.7256C7.55621 10.4365 8.01139 10.3172 8.52344 10.2617C9.02388 10.2075 9.64998 10.208 10.417 10.208H14.583ZM10.417 11.458C9.62207 11.458 9.07574 11.4597 8.6582 11.5049C8.25299 11.5488 8.04303 11.628 7.89355 11.7363C7.76984 11.8262 7.66023 11.9359 7.57031 12.0596C7.46178 12.2091 7.38184 12.4196 7.33789 12.8252C7.29273 13.2426 7.29199 13.7885 7.29199 14.583C7.29199 15.3779 7.29269 15.9243 7.33789 16.3418C7.38184 16.7474 7.46178 16.9579 7.57031 17.1074C7.6602 17.231 7.76991 17.3399 7.89355 17.4297C8.04305 17.5382 8.25271 17.6182 8.6582 17.6621C9.07573 17.7073 9.62209 17.708 10.417 17.708H14.583C15.3779 17.708 15.9243 17.7073 16.3418 17.6621C16.7474 17.6182 16.9579 17.5382 17.1074 17.4297C17.2309 17.3399 17.3399 17.2309 17.4297 17.1074C17.5382 16.9579 17.6182 16.7474 17.6621 16.3418C17.7073 15.9243 17.708 15.3779 17.708 14.583C17.708 13.7885 17.7073 13.2426 17.6621 12.8252C17.6182 12.4196 17.5382 12.2091 17.4297 12.0596C17.3398 11.9359 17.2311 11.8262 17.1074 11.7363C16.9579 11.6278 16.7474 11.5488 16.3418 11.5049C15.9243 11.4597 15.3779 11.458 14.583 11.458H10.417ZM10.8428 12.8594C11.1042 12.6346 11.4985 12.6645 11.7236 12.9258C11.9484 13.1871 11.9192 13.5814 11.6582 13.8066L10.8916 14.4678C10.8411 14.5113 10.7973 14.5492 10.7588 14.583C10.7973 14.6168 10.841 14.6556 10.8916 14.6992L11.6582 15.3594C11.9194 15.5847 11.9487 15.9798 11.7236 16.2412C11.4984 16.5023 11.1042 16.5315 10.8428 16.3066L10.0762 15.6465C9.92896 15.5196 9.76763 15.3832 9.65234 15.2529C9.52881 15.1134 9.375 14.8913 9.375 14.583C9.37506 14.2747 9.52882 14.0526 9.65234 13.9131C9.76762 13.7829 9.929 13.6474 10.0762 13.5205L10.8428 12.8594ZM13.2764 12.9258C13.5016 12.6644 13.8967 12.6343 14.1582 12.8594L14.9248 13.5205C15.0719 13.6473 15.2325 13.783 15.3477 13.9131C15.4712 14.0526 15.6249 14.2747 15.625 14.583C15.625 14.8913 15.4712 15.1134 15.3477 15.2529C15.2324 15.3832 15.072 15.5196 14.9248 15.6465L14.1582 16.3066C13.8968 16.5317 13.5017 16.5024 13.2764 16.2412C13.0513 15.9797 13.0814 15.5846 13.3428 15.3594L14.1094 14.6992C14.16 14.6556 14.2027 14.6168 14.2412 14.583C14.2028 14.5493 14.1598 14.5112 14.1094 14.4678L13.3428 13.8066C13.0815 13.5814 13.0515 13.1872 13.2764 12.9258ZM10 1.04199C11.5532 1.04199 12.7824 1.03983 13.7422 1.1709C14.7207 1.3046 15.5126 1.58683 16.1357 2.21973C16.7575 2.85146 17.0331 3.65204 17.1641 4.6416C17.2928 5.61437 17.292 6.86137 17.292 8.44043C17.2917 8.78528 17.0119 9.06525 16.667 9.06543C16.322 9.06543 16.0423 8.78538 16.042 8.44043C16.042 7.28769 16.0404 6.37172 15.998 5.625H2.33496C2.29263 6.37172 2.29199 7.2877 2.29199 8.44043C2.29199 10.054 2.29288 11.2026 2.4082 12.0742C2.52131 12.9288 2.73445 13.4231 3.08887 13.7832C3.37415 14.0729 3.74084 14.2656 4.30176 14.3896C4.63861 14.4642 4.85163 14.7979 4.77734 15.1348C4.70276 15.4717 4.36825 15.6849 4.03125 15.6104C3.30181 15.449 2.69449 15.1653 2.19727 14.6602C1.57559 14.0284 1.3009 13.2278 1.16992 12.2383C1.04122 11.2656 1.04199 10.0192 1.04199 8.44043C1.04199 6.86137 1.0412 5.61436 1.16992 4.6416C1.30091 3.65208 1.57554 2.85144 2.19727 2.21973C2.82046 1.58665 3.61304 1.3046 4.5918 1.1709C5.55147 1.03989 6.78012 1.04199 8.33301 1.04199H10ZM8.33301 2.29199C6.74415 2.29199 5.61622 2.29335 4.76074 2.41016C3.92427 2.52442 3.44194 2.73897 3.08887 3.09766C2.79887 3.39237 2.6048 3.77669 2.48145 4.375H15.8516C15.7282 3.7769 15.535 3.39233 15.2451 3.09766C14.892 2.73891 14.4088 2.52443 13.5723 2.41016C12.7168 2.29338 11.5889 2.29199 10 2.29199H8.33301Z" fill="#505258"/></svg>',
      date: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.333 1.04199C13.6782 1.04199 13.958 1.32181 13.958 1.66699V2.77344C14.1747 2.78996 14.38 2.80983 14.5742 2.83594C15.5511 2.96731 16.3422 3.24457 16.9658 3.86816C17.5891 4.49167 17.8657 5.28212 17.9971 6.25879C18.0722 6.81757 18.1005 7.46799 18.1133 8.2207C18.1199 8.25722 18.125 8.29457 18.125 8.33301C18.125 8.36152 18.1199 8.38949 18.1162 8.41699C18.1224 8.90264 18.125 9.42936 18.125 10V11.667C18.125 13.2203 18.1259 14.4483 17.9971 15.4072C17.8657 16.3841 17.5893 17.1753 16.9658 17.7988C16.3422 18.4224 15.5511 18.6987 14.5742 18.8301C13.6152 18.959 12.3866 18.958 10.833 18.958H9.16699C7.61336 18.958 6.38481 18.959 5.42578 18.8301C4.44903 18.6987 3.6587 18.4222 3.03516 17.7988C2.41157 17.1752 2.1343 16.3841 2.00293 15.4072C1.87406 14.4483 1.875 13.2203 1.875 11.667V10C1.875 9.42936 1.87662 8.90263 1.88281 8.41699C1.87913 8.38953 1.875 8.36148 1.875 8.33301C1.87502 8.29463 1.8791 8.25717 1.88574 8.2207C1.8985 7.46798 1.9278 6.81758 2.00293 6.25879C2.13431 5.28195 2.4116 4.49172 3.03516 3.86816C3.65872 3.24469 4.44895 2.96729 5.42578 2.83594C5.61996 2.80983 5.82526 2.78996 6.04199 2.77344V1.66699C6.04199 1.32181 6.32181 1.04199 6.66699 1.04199C7.01202 1.04217 7.29199 1.32192 7.29199 1.66699V2.71973C7.85653 2.70884 8.48012 2.70801 9.16699 2.70801H10.833C11.5199 2.70801 12.1435 2.70884 12.708 2.71973V1.66699C12.708 1.32192 12.988 1.04217 13.333 1.04199ZM3.12695 8.95801C3.12537 9.28176 3.125 9.62829 3.125 10V11.667C3.125 13.2558 3.12609 14.3849 3.24121 15.2412C3.35394 16.0794 3.56631 16.5624 3.91895 16.915C4.27159 17.2675 4.75462 17.4791 5.59277 17.5918C6.44911 17.7069 7.57821 17.708 9.16699 17.708H10.833C12.4218 17.708 13.5509 17.7069 14.4072 17.5918C15.2456 17.4791 15.7294 17.2677 16.082 16.915C16.4346 16.5624 16.6461 16.0793 16.7588 15.2412C16.8739 14.3849 16.875 13.2558 16.875 11.667V10C16.875 9.62829 16.8746 9.28176 16.873 8.95801H3.12695ZM9.16699 3.95801C8.45544 3.95801 7.83586 3.96009 7.29199 3.9707V5C7.29199 5.34507 7.01202 5.62482 6.66699 5.625C6.32181 5.625 6.04199 5.34518 6.04199 5V4.02734C5.8842 4.04068 5.73473 4.05612 5.59277 4.0752C4.75449 4.1879 4.27161 4.39938 3.91895 4.75195C3.56627 5.10463 3.35393 5.58737 3.24121 6.42578C3.19132 6.79691 3.16374 7.21926 3.14746 7.70801H16.8525C16.8363 7.21926 16.8087 6.79691 16.7588 6.42578C16.6461 5.58763 16.4345 5.1046 16.082 4.75195C15.7294 4.39928 15.2456 4.18792 14.4072 4.0752C14.2653 4.05612 14.1158 4.04068 13.958 4.02734V5C13.958 5.34518 13.6782 5.625 13.333 5.625C12.988 5.62482 12.708 5.34507 12.708 5V3.9707C12.1641 3.96009 11.5446 3.95801 10.833 3.95801H9.16699Z" fill="#505258"/></svg>',
      game: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.958 5C15.8705 5.00015 17.5359 6.30408 18.0059 8.1543V8.15723L19.0225 12.2227L19.0615 12.3994C19.4069 14.2205 18.0139 15.9413 16.125 15.9414C15.3771 15.9414 14.6632 15.6518 14.1191 15.1494L14.0117 15.0469L12.7373 13.75H7.26172L5.9873 15.0469C5.4319 15.6125 4.67258 15.9413 3.875 15.9414C1.92507 15.9413 0.502851 14.1075 0.976562 12.2227L1.99316 8.15723L1.99414 8.1543C2.46416 6.30398 4.12939 5 6.04199 5H13.958ZM6.04199 6.25C4.70555 6.25 3.53699 7.16175 3.20605 8.45996L2.18945 12.5273L2.15039 12.7334C2.01845 13.7552 2.81288 14.6913 3.875 14.6914C4.32687 14.6913 4.76801 14.5047 5.0957 14.1709V14.1699L6.55469 12.6875L6.64941 12.6074C6.75199 12.538 6.8743 12.5 7 12.5H13L13.123 12.5127C13.2445 12.5372 13.3572 12.5979 13.4453 12.6875L14.9043 14.1709C15.2321 14.5047 15.673 14.6914 16.125 14.6914C17.2581 14.6913 18.0865 13.6256 17.8105 12.5273L16.7939 8.46191C16.4638 7.16261 15.2951 6.25015 13.958 6.25H6.04199ZM6.25 7.5C6.59508 7.50011 6.875 7.77989 6.875 8.125V9.16699H7.91602C8.26119 9.16699 8.54102 9.44681 8.54102 9.79199C8.54084 10.137 8.26109 10.417 7.91602 10.417H6.875V11.458C6.875 11.8031 6.59508 12.0829 6.25 12.083C5.90482 12.083 5.625 11.8032 5.625 11.458V10.417H4.58301C4.23799 10.4169 3.95818 10.137 3.95801 9.79199C3.95801 9.44685 4.23788 9.16706 4.58301 9.16699H5.625V8.125C5.625 7.77982 5.90482 7.5 6.25 7.5ZM14.791 9.79199C15.2513 9.79199 15.625 10.1648 15.625 10.625C15.625 11.0852 15.2513 11.458 14.791 11.458C14.331 11.4578 13.958 11.0851 13.958 10.625C13.958 10.1649 14.331 9.79223 14.791 9.79199ZM13.125 7.91699C13.5851 7.9171 13.958 8.28983 13.958 8.75C13.958 9.21017 13.5851 9.5829 13.125 9.58301C12.6648 9.58301 12.291 9.21024 12.291 8.75C12.291 8.28976 12.6648 7.91699 13.125 7.91699Z" fill="#505258"/></svg>',
      add: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.7457 4.25476C12.5727 1.08175 7.42826 1.08175 4.25525 4.25476C1.08224 7.42777 1.08224 12.5722 4.25525 15.7452C7.42825 18.9183 12.5727 18.9183 15.7457 15.7452C18.9187 12.5722 18.9187 7.42777 15.7457 4.25476ZM10.938 6.02252C10.938 5.50476 10.5183 5.08502 10.0005 5.08503C9.48272 5.08502 9.06299 5.50476 9.06299 6.02252V9.0625H6.02301C5.50524 9.0625 5.08551 9.48223 5.08551 10C5.08551 10.5178 5.50525 10.9375 6.02301 10.9375L9.06299 10.9375L9.06299 13.9775C9.06299 14.4952 9.48272 14.915 10.0005 14.915C10.5183 14.915 10.938 14.4952 10.938 13.9775L10.938 10.9375L13.978 10.9375C14.4957 10.9375 14.9155 10.5178 14.9155 10C14.9155 9.48223 14.4957 9.0625 13.978 9.0625H10.938V6.02252Z" fill-rule="evenodd" clip-rule="evenodd" fill="#505258"/></svg>',
    };
  var L1 = {
      vb: "0 0 122 36",
      body: '<path d="M33.7349 14.9656C33.7171 14.9229 33.7067 14.8812 33.6889 14.8376C32.6187 12.2271 28.5524 11.4361 23.8647 12.6289L23.0958 12.1522C25.4035 11.1613 27.7019 10.644 29.6278 10.7855C32.5005 11.002 33.9054 12.6289 33.7349 14.9656ZM29.5671 20.4487C26.5616 24.2561 21.1301 26.8916 17.4341 26.6189C13.7444 26.341 13.1847 23.0321 16.1913 19.2247C16.2509 19.1467 16.3158 19.0696 16.3786 18.9916L16.3881 23.7649C16.3682 24.9785 17.543 25.5479 18.3872 25.0659L29.4375 18.3608C30.3016 17.804 30.2106 16.5581 29.3967 16.0782L24.9161 13.5126C26.1275 13.1504 27.2898 12.9797 28.3223 13.0556C32.0152 13.3335 32.5706 16.6413 29.5671 20.4487ZM15.5125 28.6673C12.1209 28.4133 10.7683 26.189 11.6512 23.1602C11.6459 23.665 11.7255 24.149 11.9138 24.5986C13.2392 27.8408 19.1896 28.2801 25.2028 25.5884C25.3262 25.5333 25.4486 25.4729 25.57 25.4188C22.1941 27.5869 18.4333 28.8827 15.5125 28.6673ZM19.4198 11.7171L26.8379 16.3687C27.386 16.6955 27.4519 17.5469 26.8682 17.9247L19.3748 22.4711C18.8025 22.799 18.0002 22.4087 18.0158 21.5791L17.9803 12.5519C18.0127 11.7983 18.7617 11.3435 19.4198 11.7171ZM36.5909 13.3918C35.0364 9.59068 28.5797 8.75383 21.5926 11.2133L18.4919 9.28051C17.5263 8.73198 16.4237 9.4002 16.3703 10.5118L16.3724 13.651C10.3509 17.2409 6.85889 22.4087 8.34545 26.0464C10.0684 30.2483 17.7857 30.8249 25.5836 27.3298C33.3835 23.8367 38.3108 17.5958 36.5909 13.3918Z" fill="#242678"/><path d="M42.7882 18.865L42.1145 21.3329C42.014 21.7086 41.9366 22.0511 41.8749 22.3456C41.8111 22.6558 41.7849 22.8775 41.7849 23.0149C41.7849 23.2793 41.8571 23.4812 42.0046 23.6332C42.1594 23.7841 42.3645 23.858 42.6166 23.858C43.012 23.858 43.4232 23.6363 43.8489 23.1929C44.2726 22.7484 44.6785 22.1135 45.075 21.2808C45.5489 20.2161 45.936 19.1679 46.2341 18.1188C46.5218 17.0821 46.6735 16.2661 46.6735 15.6853C46.6735 15.2637 46.5856 14.9234 46.4151 14.6704C46.2435 14.4144 46.0238 14.2832 45.7665 14.2832C45.1796 14.2832 44.645 14.6611 44.1544 15.4042C43.6638 16.1557 43.2087 17.3059 42.7882 18.865ZM38.5555 13.1321C39.6027 13.0498 40.5944 12.9406 41.5464 12.8188C42.4942 12.697 43.4075 12.5555 44.2893 12.3837L43.5476 15.0295C44.2883 14.0064 44.9944 13.2549 45.6713 12.7928C46.3356 12.315 47.026 12.0881 47.752 12.0881C48.7396 12.0881 49.5064 12.3983 50.0389 13.0165C50.5797 13.641 50.8444 14.5278 50.8444 15.6749C50.8444 16.6428 50.6634 17.6649 50.2941 18.7318C49.9228 19.8008 49.4007 20.7937 48.749 21.7159C47.9822 22.788 47.1735 23.5915 46.3084 24.1234C45.439 24.6594 44.5237 24.93 43.5476 24.93C43.147 24.93 42.7735 24.8749 42.4189 24.7552C42.0716 24.6313 41.7567 24.4637 41.4711 24.2368L40.7116 27.1054C40.6593 27.2771 40.6185 27.4614 40.5986 27.6414C40.5692 27.8173 40.562 27.9953 40.562 28.1733C40.562 28.5178 40.6614 28.7676 40.8664 28.9071C41.0725 29.0455 41.4889 29.1309 42.1144 29.1704V29.8407H35.0342V29.1413C35.0583 29.1413 35.0928 29.138 35.1378 29.1298C35.1849 29.1183 35.2215 29.1141 35.2393 29.1141C35.6797 29.1141 36.0071 29.0017 36.2268 28.7717C36.4486 28.5427 36.6735 27.9463 36.911 26.9742L39.7292 15.553C39.7784 15.3708 39.8161 15.1845 39.8464 15.0076C39.8746 14.8369 39.8914 14.6964 39.8914 14.6027C39.8914 14.2884 39.7962 14.0781 39.6121 13.9626C39.4217 13.8335 39.0691 13.7752 38.5555 13.7752L38.5555 13.1321Z" fill="#242678"/><path d="M51.5488 6.83476C52.6075 6.7494 53.618 6.63493 54.6004 6.49544C55.5754 6.35701 56.5022 6.19672 57.3715 6L53.4831 21.3139C53.4579 21.3982 53.4287 21.4992 53.3952 21.6324C53.3439 21.8302 53.3251 21.9572 53.3251 22.0248C53.3251 22.2049 53.3586 22.3485 53.4297 22.4474C53.5051 22.5505 53.6107 22.6004 53.7478 22.6004C53.8879 22.6004 54.0459 22.5047 54.2279 22.308C54.4079 22.1154 54.7573 21.6085 55.2772 20.7873L55.8976 21.2557C55.1171 22.5557 54.365 23.5008 53.6578 24.0857C52.9506 24.6696 52.2162 24.96 51.4484 24.96C50.7715 24.96 50.2422 24.7737 49.8771 24.3938C49.5078 24.0139 49.3268 23.4664 49.3268 22.7597C49.3268 22.412 49.5162 21.4899 49.8896 19.9952L49.9273 19.8443L52.5081 9.87716C52.5312 9.78558 52.5636 9.64921 52.6054 9.47019C52.7696 8.81446 52.8418 8.39189 52.8418 8.20973C52.8418 7.95889 52.7571 7.77674 52.5813 7.65497C52.4098 7.53736 52.142 7.47386 51.7706 7.47386H51.5488L51.5488 6.83476Z" fill="#242678"/><path d="M63.7217 14.763C63.7217 14.3966 63.6443 14.1062 63.4832 13.8877C63.3221 13.6712 63.1139 13.564 62.8535 13.564C62.4831 13.564 62.1274 13.743 61.7822 14.1073C61.437 14.4757 61.0416 15.0836 60.5886 15.935C60.0592 16.9498 59.6439 17.9386 59.3458 18.9139C59.0393 19.8975 58.8876 20.7291 58.8876 21.4192C58.8876 21.8387 58.9723 22.1624 59.1397 22.408C59.3081 22.6391 59.5393 22.7567 59.8207 22.7567C60.2381 22.7567 60.6639 22.51 61.1054 22.0052C61.5458 21.5035 61.9622 20.7957 62.3566 19.885C62.7708 18.8702 63.0972 17.8803 63.3472 16.9373C63.5952 15.987 63.7217 15.2636 63.7217 14.763ZM68.4126 12.5158L66.3381 20.0911V20.1182C66.0222 21.285 65.8632 21.9637 65.8632 22.1583C65.8632 22.3384 65.8946 22.482 65.9678 22.5944C66.0358 22.7078 66.1247 22.7568 66.244 22.7568C66.5798 22.7568 67.0181 22.355 67.5443 21.5483C67.7033 21.3183 67.8257 21.1362 67.9094 21.0092L68.512 21.4817C67.8351 22.6641 67.1604 23.5384 66.472 24.0953C65.7837 24.6542 65.0399 24.93 64.248 24.93C63.5878 24.93 63.0836 24.7843 62.7436 24.496C62.3932 24.1973 62.2227 23.7726 62.2227 23.2054C62.2227 23.0367 62.2351 22.8192 62.2718 22.5642C62.3021 22.305 62.3566 21.9699 62.4287 21.5608C61.8021 22.7006 61.119 23.5488 60.3815 24.0963C59.6471 24.6542 58.8259 24.93 57.921 24.93C56.9857 24.93 56.2503 24.6407 55.7095 24.0599C55.1665 23.4729 54.8956 22.6766 54.8956 21.6628C54.8956 20.496 55.1519 19.2679 55.6781 17.9689C56.1969 16.6866 56.8947 15.5385 57.7745 14.5528C58.4681 13.7607 59.1857 13.1519 59.9327 12.7251C60.6848 12.2984 61.4035 12.0881 62.095 12.0881C62.7562 12.0881 63.2688 12.2484 63.6506 12.5659C64.0314 12.8885 64.2814 13.3788 64.4017 14.0314L64.7836 12.5159L68.4126 12.5158Z" fill="#242678"/><path d="M67.2026 13.564V12.8646C68.2132 12.7522 69.2363 12.6127 70.2793 12.4566C71.3139 12.2994 71.8778 12.2234 71.9562 12.2234C72.3726 12.2234 72.9176 14.0459 73.5777 17.6972C73.8455 19.1502 74.0652 20.3212 74.2378 21.1976C75.0245 19.6103 75.5622 18.4518 75.8531 17.7274C76.1428 17.0071 76.2851 16.4711 76.2851 16.1287C76.2851 15.8632 76.0424 15.5406 75.5591 15.1732C75.0768 14.8016 74.8299 14.3748 74.8299 13.9033C74.8299 13.3569 74.9973 12.9166 75.3384 12.5825C75.6721 12.2536 76.1188 12.0881 76.6764 12.0881C77.2277 12.0881 77.6629 12.2536 77.9746 12.5825C78.2811 12.9166 78.4401 13.384 78.4401 13.9783C78.4401 14.7256 78.0792 15.9299 77.3647 17.5859C76.6481 19.2387 75.6689 21.0997 74.4293 23.1814C73.0264 25.5546 71.7459 27.2771 70.5973 28.368C69.4476 29.4577 68.3408 30 67.2769 30C66.5697 30 66.0163 29.8439 65.6114 29.5306C65.2087 29.2152 65.0057 28.7843 65.0057 28.2347C65.0057 27.7351 65.1783 27.3302 65.5309 27.0013C65.8792 26.6755 66.3207 26.5142 66.8584 26.5142C67.279 26.5142 67.7309 26.6818 68.2132 27.0117C68.6933 27.3469 69.0208 27.5051 69.1798 27.5051C69.4696 27.5051 69.796 27.2636 70.1652 26.7817C70.545 26.2936 70.7343 25.8356 70.7343 25.3911C70.7343 25.0674 70.704 24.6542 70.6465 24.1588C70.59 23.6581 70.499 23.0472 70.3818 22.3217C70.137 20.7656 69.8891 19.3449 69.6422 18.0698C69.389 16.7969 69.1641 15.7914 68.9622 15.0566C68.7844 14.4258 68.6055 14.0158 68.4245 13.8222C68.2435 13.6306 67.9506 13.5359 67.5322 13.5359H67.4997C67.3784 13.5525 67.2852 13.564 67.2026 13.564Z" fill="#242678"/><path d="M83.3813 21.5095C82.5999 22.6055 81.832 23.4465 81.084 24.0273C80.3433 24.6143 79.6665 24.9058 79.0514 24.9058C78.5555 24.9058 78.1684 24.7424 77.8829 24.427C77.5973 24.1043 77.4518 23.6724 77.4518 23.1311C77.4518 22.9407 77.4717 22.7294 77.5094 22.4921C77.5439 22.2527 77.5993 21.9873 77.6736 21.7073L79.904 13.0308H77.5554L77.7741 12.2845C78.7836 12.0649 79.6759 11.5861 80.4553 10.845C81.2305 10.1008 81.9345 9.0735 82.5528 7.75788H83.3541L82.3059 12.1138H84.4515L84.2349 13.0308H82.0234L79.882 21.4117C79.8328 21.6021 79.7952 21.7687 79.769 21.9258C79.7512 22.0789 79.7345 22.2194 79.7345 22.338C79.7345 22.617 79.7952 22.8272 79.9218 22.9771C80.0379 23.126 80.2147 23.1978 80.4291 23.1978C80.7095 23.1978 81.039 23.0354 81.4292 22.695C81.8184 22.362 82.3111 21.8145 82.9022 21.0599L83.3813 21.5095Z" fill="#242678"/><path d="M85.5713 18.6502C87.2974 18.5679 88.7525 18.0975 89.919 17.2492C91.0948 16.3874 91.6744 15.4204 91.6744 14.3234C91.6744 13.956 91.5813 13.6801 91.394 13.4949C91.2131 13.3169 90.9316 13.2253 90.554 13.2253C89.5079 13.2253 88.536 13.6968 87.6468 14.6585C86.7565 15.6265 86.0671 16.9546 85.5713 18.6502ZM85.3673 19.5692C85.2867 19.8805 85.2355 20.1813 85.1988 20.4675C85.156 20.7454 85.1445 21.0066 85.1445 21.2429C85.1445 21.9694 85.3213 22.5242 85.6853 22.9062C86.0431 23.2892 86.5714 23.5723 87.2597 23.5723C87.9376 23.5723 88.717 23.2518 89.5748 22.7886C90.4431 22.3285 91.4192 21.6311 92.4946 20.6996L93.0626 21.5552C91.779 22.7063 90.5707 23.5578 89.4346 24.1011C88.3027 24.6559 87.1938 24.9265 86.1048 24.9265C85.0388 24.9265 84.2019 24.6048 83.615 23.9731C83.0229 23.3329 82.729 22.4368 82.729 21.2679C82.729 20.1511 82.9591 19.0145 83.4194 17.8633C83.8797 16.7163 84.5095 15.6869 85.3045 14.7959C86.0755 13.9414 86.9239 13.2929 87.8372 12.8391C88.7641 12.3905 89.7087 12.1584 90.6816 12.1584C91.5782 12.1584 92.2801 12.3676 92.799 12.7819C93.3168 13.193 93.5784 13.7603 93.5784 14.4826C93.5784 15.7826 92.8168 16.912 91.3083 17.8612C89.7966 18.8084 87.8163 19.3736 85.3673 19.5692Z" fill="#242678"/><path d="M102.232 19.749L102.199 21.3914C101.386 22.5749 100.505 23.4575 99.5457 24.0466C98.5864 24.6306 97.5392 24.921 96.4052 24.921C95.1635 24.921 94.1487 24.5077 93.3694 23.6709C92.5931 22.8476 92.2061 21.7505 92.2061 20.3881C92.2061 19.3868 92.4257 18.3657 92.8651 17.3238C93.2993 16.2778 93.9102 15.3494 94.6896 14.524C95.402 13.7777 96.2012 13.1948 97.0873 12.7951C97.965 12.3882 98.8626 12.1789 99.7874 12.1789C100.757 12.1789 101.527 12.4038 102.101 12.844C102.675 13.2854 102.962 13.8713 102.962 14.6103C102.962 15.0485 102.816 15.4285 102.515 15.7407C102.218 16.0561 101.866 16.2101 101.455 16.2101C101.119 16.2101 100.848 16.105 100.64 15.8833C100.433 15.6647 100.329 15.3816 100.329 15.0277C100.329 14.781 100.41 14.499 100.58 14.1701C100.745 13.8464 100.824 13.6444 100.824 13.5633C100.824 13.4113 100.744 13.2895 100.571 13.1948C100.399 13.1001 100.173 13.0532 99.8794 13.0532C99.2821 13.0532 98.6774 13.2343 98.0539 13.609C97.4357 13.99 96.8948 14.5021 96.4304 15.1526C95.8644 15.9416 95.4271 16.7815 95.1206 17.6683C94.8183 18.5531 94.6687 19.4128 94.6687 20.2642C94.6687 21.2259 94.9114 21.9951 95.402 22.5561C95.8979 23.1182 96.5632 23.4992 97.4053 23.4992C98.0696 23.4992 98.7224 23.19 99.3637 22.7778C100.009 22.3584 101.077 21.5236 102.232 19.749Z" fill="#242678"/><path d="M100.769 24.9349L105.161 9.10058C105.188 9.00378 105.203 8.90594 105.215 8.79977C105.231 8.70297 105.236 8.60201 105.236 8.52084C105.236 8.23878 105.164 8.04518 105.027 7.93589C104.887 7.83908 104.489 7.786 103.838 7.786H102.838L102.993 7.06366C103.799 7.03138 104.553 6.93668 105.255 6.80034C105.949 6.65462 106.615 6.46726 107.231 6.22266H108.025L104.985 17.1599C106.541 15.5809 107.976 14.3589 109.28 13.4784C110.582 12.6134 111.621 12.1742 112.397 12.1742C112.806 12.1742 113.102 12.271 113.298 12.4646C113.49 12.6644 113.593 12.9673 113.593 13.3743C113.593 13.5013 113.572 13.6522 113.535 13.8343C113.5 14.0227 113.453 14.2288 113.397 14.4505L111.178 21.9009C111.139 22.0435 111.102 22.2048 111.074 22.3776C111.044 22.5441 111.028 22.7169 111.028 22.8834C111.028 22.9792 111.074 23.0625 111.154 23.1395C111.233 23.2124 111.331 23.3424 111.435 23.3424C111.652 23.3424 111.956 23.1051 112.336 22.8116C112.719 22.5181 113.12 22.1163 113.545 21.6084L113.997 21.9946C113.233 22.9376 112.497 23.6641 111.791 24.1585C111.082 24.6581 110.427 24.91 109.83 24.91C109.44 24.91 109.133 24.8142 108.908 24.6268C108.679 24.4353 108.57 24.1813 108.57 23.8493C108.57 23.7327 108.579 23.6068 108.605 23.4725C108.629 23.3393 108.672 23.1946 108.726 23.0354L111.005 15.33C111.047 15.1614 111.074 15.0323 111.089 14.9449C111.103 14.8606 111.107 14.7763 111.107 14.7055C111.107 14.5088 111.053 14.3589 110.938 14.2527C110.829 14.1549 110.67 14.1039 110.461 14.1039C110.137 14.1039 109.658 14.3048 109.027 14.7128C108.391 15.1197 107.666 15.7016 106.831 16.4541C106.085 17.1203 105.534 17.6875 105.188 18.1569C104.841 18.6274 104.588 19.1145 104.431 19.6204L102.92 24.9349C102.747 24.9089 102.136 24.8891 101.958 24.8777C101.781 24.8653 102.04 24.8653 101.857 24.8653C101.672 24.8653 101.486 24.8653 101.308 24.8777C101.134 24.8892 100.954 24.9089 100.769 24.9349Z" fill="#242678"/>',
    },
    P1 = {
      vb: "0 0 36 36",
      body: '<path d="M30.4621 13.1468C30.4424 13.0996 30.4309 13.0535 30.4112 13.0051C29.2274 10.1165 24.7295 9.24118 19.5442 10.5611L18.6937 10.0336C21.2464 8.93712 23.7887 8.36469 25.9191 8.52133C29.0966 8.7609 30.6507 10.5611 30.4621 13.1468ZM25.8519 19.2143C22.5274 23.4274 16.5194 26.3436 12.4311 26.0419C8.34981 25.7344 7.73072 22.0729 11.0564 17.8598C11.1224 17.7734 11.1941 17.6882 11.2636 17.6018L11.2741 22.8838C11.2521 24.2267 12.5516 24.8567 13.4854 24.3235L25.7086 16.9038C26.6644 16.2876 26.5637 14.909 25.6634 14.378L20.7073 11.5389C22.0473 11.1381 23.3329 10.9492 24.475 11.0333C28.5598 11.3408 29.1742 15.0011 25.8519 19.2143ZM10.3055 28.3086C6.55398 28.0275 5.05776 25.5662 6.03441 22.2146C6.0285 22.7732 6.11658 23.3088 6.32487 23.8063C7.791 27.3941 14.373 27.8801 21.0244 24.9016C21.1609 24.8406 21.2963 24.7738 21.4305 24.7139C17.6963 27.113 13.5363 28.547 10.3055 28.3086ZM14.6275 9.55217L22.833 14.6994C23.4393 15.061 23.5123 16.0032 22.8665 16.4213L14.5778 21.4521C13.9448 21.8149 13.0573 21.383 13.0746 20.4651L13.0353 10.4759C13.0712 9.64201 13.8997 9.13869 14.6275 9.55217ZM33.6213 11.4054C31.9017 7.19913 24.7597 6.27311 17.031 8.99472L13.6011 6.85591C12.5331 6.24893 11.3134 6.98836 11.2544 8.21844L11.2567 11.6921C4.59608 15.6645 0.733455 21.383 2.37779 25.4084C4.28364 30.0581 12.8201 30.6962 21.4456 26.8286C30.0734 22.9633 35.5236 16.0573 33.6213 11.4054Z" fill="#242678"/>',
    };
  var c = oi(cr());
  var tu = {
      search: {
        vb: "0 0 24 24",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M19.0742 21.0674C19.6518 21.6449 20.5883 21.6447 21.166 21.0674C21.7437 20.4897 21.7436 19.5533 21.166 18.9756L19.125 16.9336C18.7409 16.5495 18.1984 16.4222 17.708 16.5488L15.6299 14.4697C15.6147 14.4546 15.5981 14.4413 15.582 14.4277C16.6864 13.0884 17.3496 11.3715 17.3496 9.5C17.3494 5.21995 13.8797 1.75 9.59961 1.75C5.31952 1.75 1.84979 5.21995 1.84961 9.5C1.84961 13.7802 5.3194 17.25 9.59961 17.25C11.4705 17.25 13.1863 16.5871 14.5254 15.4834C14.5391 15.4996 14.5541 15.515 14.5693 15.5303L16.6475 17.6094C16.5212 18.0996 16.6493 18.6415 17.0332 19.0254L19.0742 21.0674ZM9.59961 15.75C6.14783 15.75 3.34961 12.9518 3.34961 9.5C3.34979 6.04838 6.14794 3.25 9.59961 3.25C13.0513 3.25 15.8494 6.04838 15.8496 9.5C15.8496 12.9518 13.0514 15.75 9.59961 15.75Z"/>',
      },
      close: {
        vb: "0 0 24 24",
        body: '<path fill="currentColor" d="M4.8295 6.4205C4.39017 5.98116 4.39017 5.26884 4.8295 4.8295C5.26884 4.39017 5.98116 4.39017 6.4205 4.8295L12 10.409L17.5795 4.8295C18.0189 4.39017 18.7312 4.39017 19.1705 4.8295C19.6099 5.26884 19.6099 5.98116 19.1705 6.4205L13.591 12L19.1705 17.5795C19.6098 18.0188 19.6098 18.7312 19.1705 19.1705C18.7312 19.6098 18.0188 19.6098 17.5795 19.1705L12 13.591L6.42052 19.1705C5.98118 19.6098 5.26887 19.6098 4.82953 19.1705C4.39019 18.7312 4.39019 18.0188 4.82953 17.5795L10.409 12L4.8295 6.4205Z"/>',
      },
      download: {
        vb: "0 0 24 24",
        body: '<path fill="currentColor" d="M16.2803 10.7197C15.9874 10.4268 15.5126 10.4268 15.2197 10.7197L12.75 13.1893V3.75C12.75 3.33579 12.4142 3 12 3C11.5858 3 11.25 3.33579 11.25 3.75V13.1893L8.78033 10.7197C8.48744 10.4268 8.01256 10.4268 7.71967 10.7197C7.42678 11.0126 7.42678 11.4874 7.71967 11.7803L11.4697 15.5303C11.7626 15.8232 12.2374 15.8232 12.5303 15.5303L16.2803 11.7803C16.5732 11.4874 16.5732 11.0126 16.2803 10.7197Z"/><path fill="currentColor" d="M3 13.5C3.41421 13.5 3.75 13.8358 3.75 14.25V18C3.75 18.8284 4.42157 19.5 5.25 19.5H18.75C19.5784 19.5 20.25 18.8284 20.25 18V14.25C20.25 13.8358 20.5858 13.5 21 13.5C21.4142 13.5 21.75 13.8358 21.75 14.25V18C21.75 19.6569 20.4069 21 18.75 21H5.25C3.59315 21 2.25 19.6569 2.25 18V14.25C2.25 13.8358 2.58579 13.5 3 13.5Z"/>',
      },
      language: {
        vb: "0 0 24 24",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M12 22.5C17.799 22.5 22.5 17.799 22.5 12C22.5 6.20101 17.799 1.5 12 1.5C6.20101 1.5 1.5 6.20101 1.5 12C1.5 17.799 6.20101 22.5 12 22.5ZM12 21C12.5029 21 12.9961 20.9588 13.4765 20.8795L13.6474 20.6488C14.2372 19.8527 14.7517 18.6822 15.1242 17.25H8.87582C9.24828 18.6822 9.76285 19.8527 10.3526 20.6488L10.5235 20.8795C11.0039 20.9588 11.4971 21 12 21ZM8.55579 15.75C8.39719 14.8191 8.29469 13.8116 8.26163 12.75H15.7384C15.7053 13.8116 15.6028 14.8191 15.4442 15.75H8.55579ZM16.6697 17.25C16.4047 18.3674 16.0554 19.3777 15.635 20.2357C17.1112 19.5833 18.379 18.5455 19.3109 17.25H16.6697ZM20.1839 15.75H16.9641C17.1146 14.7976 17.2084 13.7901 17.239 12.75H20.9692C20.8815 13.8131 20.609 14.8239 20.1839 15.75ZM7.03592 15.75H3.81606C3.39099 14.8239 3.11851 13.8131 3.03081 12.75H6.76099C6.79158 13.7901 6.88543 14.7976 7.03592 15.75ZM4.68907 17.25H7.33031C7.59528 18.3674 7.94463 19.3777 8.36501 20.2357C6.88883 19.5833 5.62103 18.5455 4.68907 17.25ZM8.26163 11.25C8.29469 10.1884 8.39719 9.18087 8.55578 8.25H15.4442C15.6028 9.18087 15.7053 10.1884 15.7384 11.25H8.26163ZM10.3526 3.35116C9.76284 4.14724 9.24827 5.31781 8.87581 6.75H15.1242C14.7517 5.31781 14.2372 4.14724 13.6474 3.35116L13.4765 3.12053C12.9961 3.04124 12.5029 3 12 3C11.4971 3 11.0039 3.04124 10.5235 3.12053L10.3526 3.35116ZM17.239 11.25C17.2084 10.2099 17.1146 9.2024 16.9641 8.25H20.1839C20.609 9.17615 20.8815 10.1869 20.9692 11.25H17.239ZM16.6697 6.75H19.3109C18.379 5.45449 17.1112 4.41676 15.635 3.76427C16.0554 4.62228 16.4047 5.63258 16.6697 6.75ZM4.68907 6.75H7.3303C7.59527 5.63258 7.94461 4.62228 8.36498 3.76427C6.88881 4.41676 5.62102 5.45449 4.68907 6.75ZM7.03591 8.25H3.81606C3.39099 9.17615 3.11851 10.1869 3.03081 11.25H6.76099C6.79157 10.2099 6.88543 9.2024 7.03591 8.25Z"/>',
      },
      externalLink: {
        vb: "0 0 24 24",
        body: '<path fill="currentColor" d="M11.0977 2.25195C11.5118 2.25132 11.8479 2.58684 11.8486 3.00098C11.8492 3.41487 11.5145 3.75097 11.1006 3.75195C9.26386 3.75526 7.93499 3.7807 6.91797 3.94531C5.92306 4.10638 5.30928 4.38902 4.84863 4.84961C4.35227 5.34604 4.06176 6.02178 3.9082 7.16406C3.7518 8.32787 3.75 9.85964 3.75 12.002C3.75 14.1443 3.75176 15.6761 3.9082 16.8398C4.06177 17.9819 4.35235 18.657 4.84863 19.1533C5.34495 19.6496 6.02021 19.9402 7.16211 20.0938C8.32569 20.2502 9.85707 20.252 11.999 20.252C14.1411 20.252 15.6724 20.2502 16.8359 20.0938C17.9779 19.9402 18.6531 19.6497 19.1494 19.1533C19.61 18.6926 19.8926 18.0783 20.0537 17.083C20.2183 16.0658 20.2437 14.7372 20.2471 12.9004C20.2478 12.4862 20.5839 12.1507 20.998 12.1514C21.4123 12.1521 21.7478 12.4891 21.7471 12.9033C21.7438 14.7156 21.7213 16.1673 21.5342 17.3232C21.3435 18.5011 20.9703 19.4534 20.21 20.2139C19.3886 21.0354 18.3443 21.4041 17.0361 21.5801C15.7494 21.7531 14.0987 21.752 11.999 21.752C9.89928 21.752 8.24874 21.7531 6.96191 21.5801C5.65348 21.4041 4.60859 21.0355 3.78711 20.2139C2.96577 19.3923 2.59777 18.3475 2.42188 17.0391C2.2489 15.7522 2.25 14.1018 2.25 12.002C2.25 9.90182 2.24887 8.25088 2.42188 6.96387C2.59777 5.65538 2.96573 4.61064 3.78711 3.78906C4.54752 3.02853 5.50003 2.65554 6.67773 2.46484C7.83363 2.27772 9.28554 2.25522 11.0977 2.25195Z"/><path fill="currentColor" d="M16.0205 2.30859C16.3727 2.30358 17.4015 2.28951 18.4092 2.33984C18.911 2.36492 19.4284 2.40657 19.8623 2.47852C20.0782 2.51432 20.2931 2.56031 20.4834 2.62305C20.6309 2.6717 20.8373 2.75338 21.0137 2.90039L21.0869 2.9668L21.1533 3.04102C21.2997 3.21739 21.3812 3.42298 21.4297 3.57031C21.4923 3.76076 21.5385 3.97619 21.5742 4.19238C21.646 4.62659 21.6879 5.14423 21.7129 5.64649C21.7632 6.65566 21.7491 7.68659 21.7441 8.03906C21.7379 8.45293 21.3973 8.78417 20.9834 8.77832C20.5694 8.77242 20.2385 8.43155 20.2441 8.01758C20.2491 7.66569 20.2625 6.67717 20.2148 5.7207C20.2015 5.45363 20.1833 5.19516 20.1602 4.95801L11.5811 13.5879C11.2892 13.8814 10.8143 13.8832 10.5205 13.5918C10.2268 13.2998 10.2246 12.824 10.5166 12.5303L19.1035 3.89258C18.8648 3.86903 18.6043 3.85136 18.335 3.83789C17.3801 3.79018 16.3938 3.80359 16.042 3.80859C15.6279 3.81449 15.2873 3.48333 15.2812 3.06934C15.2754 2.65517 15.6063 2.31449 16.0205 2.30859Z"/>',
      },
      chevronDown: {
        vb: "0 0 24 24",
        body: '<path fill="currentColor" d="M12.8269 16.8252C12.6526 17.0887 12.3387 17.25 12 17.25C11.6613 17.25 11.3474 17.0887 11.1731 16.8252L5.38742 8.07518C5.20868 7.80487 5.204 7.46821 5.37516 7.19389C5.54633 6.91957 5.86688 6.75 6.21429 6.75H17.7857C18.1331 6.75 18.4537 6.91957 18.6248 7.19389C18.796 7.46821 18.7913 7.80487 18.6126 8.07518L12.8269 16.8252Z"/>',
      },
      chevronUp: {
        vb: "0 0 24 24",
        body: '<path fill="currentColor" d="M11.1731 7.17482C11.3474 6.91126 11.6613 6.75 12 6.75C12.3387 6.75 12.6526 6.91126 12.8269 7.17482L18.6126 15.9248C18.7913 16.1951 18.796 16.5318 18.6248 16.8061C18.4537 17.0804 18.1331 17.25 17.7857 17.25L6.21429 17.25C5.86688 17.25 5.54633 17.0804 5.37516 16.8061C5.204 16.5318 5.20868 16.1951 5.38742 15.9248L11.1731 7.17482Z"/>',
      },
      arrowLeft: {
        vb: "0 0 24 24",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M15.0455 18.7955C15.4848 18.3562 15.4848 17.6438 15.0455 17.2045L9.84099 12L15.0455 6.7955C15.4848 6.35616 15.4848 5.64385 15.0455 5.20451C14.6062 4.76516 13.8938 4.76516 13.4545 5.20451L7.4545 11.2045C7.24352 11.4155 7.125 11.7016 7.125 12C7.125 12.2984 7.24352 12.5845 7.4545 12.7955L13.4545 18.7955C13.8938 19.2348 14.6062 19.2348 15.0455 18.7955Z"/>',
      },
      arrowRight: {
        vb: "0 0 24 24",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M8.9545 18.7955C8.51516 18.3562 8.51517 17.6438 8.9545 17.2045L14.159 12L8.95451 6.7955C8.51517 6.35616 8.51517 5.64385 8.95451 5.20451C9.39385 4.76516 10.1062 4.76516 10.5455 5.20451L16.5455 11.2045C16.7565 11.4155 16.875 11.7016 16.875 12C16.875 12.2984 16.7565 12.5845 16.5455 12.7955L10.5455 18.7955C10.1062 19.2348 9.39384 19.2348 8.9545 18.7955Z"/>',
      },
      dblLeft: {
        vb: "0 0 24 24",
        body: '<path fill="currentColor" d="M19.685 5.35016C19.3256 4.93085 18.6951 4.88234 18.2758 5.24176L13.0473 9.7232C11.6508 10.9205 11.6507 13.0807 13.0473 14.2779L18.2758 18.7593C18.695 19.1187 19.3255 19.07 19.685 18.6509C20.0444 18.2316 19.9959 17.6012 19.5766 17.2418L14.3491 12.7593C13.8836 12.3603 13.8837 11.6409 14.3491 11.2418L19.5766 6.75934C19.9959 6.39991 20.0444 5.76948 19.685 5.35016Z"/><path fill="currentColor" d="M10.685 5.35016C10.3256 4.93085 9.69513 4.88234 9.27581 5.24176L4.0473 9.7232C2.65083 10.9205 2.65068 13.0807 4.0473 14.2779L9.27581 18.7593C9.69504 19.1187 10.3255 19.07 10.685 18.6509C11.0444 18.2316 10.9959 17.6012 10.5766 17.2418L5.34905 12.7593C4.8836 12.3603 4.88375 11.6409 5.34905 11.2418L10.5766 6.75934C10.9959 6.39991 11.0444 5.76948 10.685 5.35016Z"/>',
      },
      dblRight: {
        vb: "0 0 24 24",
        body: '<path fill="currentColor" d="M4.24079 5.35016C4.60022 4.93085 5.23065 4.88234 5.64997 5.24176L10.8785 9.7232C12.275 10.9205 12.2751 13.0807 10.8785 14.2779L5.64997 18.7593C5.23074 19.1187 4.60025 19.07 4.24079 18.6509C3.88137 18.2316 3.92986 17.6012 4.34919 17.2418L9.57673 12.7593C10.0422 12.3603 10.042 11.6409 9.57673 11.2418L4.34919 6.75934C3.92986 6.39991 3.88137 5.76948 4.24079 5.35016Z"/><path fill="currentColor" d="M13.2408 5.35016C13.6002 4.93085 14.2307 4.88234 14.65 5.24176L19.8785 9.7232C21.275 10.9205 21.2751 13.0807 19.8785 14.2779L14.65 18.7593C14.2307 19.1187 13.6003 19.07 13.2408 18.6509C12.8814 18.2316 12.9299 17.6012 13.3492 17.2418L18.5767 12.7593C19.0422 12.3603 19.042 11.6409 18.5767 11.2418L13.3492 6.75934C12.9299 6.39991 12.8814 5.76948 13.2408 5.35016Z"/>',
      },
      time: {
        vb: "0 0 24 24",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21ZM12 22.5C17.799 22.5 22.5 17.799 22.5 12C22.5 6.20101 17.799 1.5 12 1.5C6.20101 1.5 1.5 6.20101 1.5 12C1.5 17.799 6.20101 22.5 12 22.5Z"/><path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M12 6C12.4142 6 12.75 6.33579 12.75 6.75V11.6893L16.2803 15.2197C16.5732 15.5126 16.5732 15.9874 16.2803 16.2803C15.9874 16.5732 15.5126 16.5732 15.2197 16.2803L11.4697 12.5303C11.329 12.3897 11.25 12.1989 11.25 12V6.75C11.25 6.33579 11.5858 6 12 6Z"/>',
      },
      fxRate: {
        vb: "0 0 24 24",
        body: '<path fill="currentColor" d="M4.97455 6.375C6.62481 4.31634 9.15921 3 12.0007 3C16.4997 3 20.2289 6.3019 20.8948 10.6145C20.958 11.0238 21.3411 11.3044 21.7504 11.2412C22.1598 11.178 22.4404 10.7949 22.3772 10.3855C21.6001 5.35283 17.251 1.5 12.0007 1.5C8.6534 1.5 5.67246 3.06673 3.75061 5.50427V3.75C3.75061 3.33579 3.41482 3 3.00061 3C2.5864 3 2.25061 3.33579 2.25061 3.75V7.125C2.25061 7.53921 2.5864 7.875 3.00061 7.875H6.37561C6.78982 7.875 7.12561 7.53921 7.12561 7.125C7.12561 6.71079 6.78982 6.375 6.37561 6.375H4.97455Z"/><path fill="currentColor" d="M3.10656 13.3855C3.04335 12.9762 2.66025 12.6956 2.25089 12.7588C1.84153 12.822 1.56091 13.2051 1.62412 13.6145C2.40123 18.6472 6.75032 22.5 12.0007 22.5C15.3479 22.5 18.3288 20.9333 20.2506 18.4959V20.25C20.2506 20.6642 20.5864 21 21.0006 21C21.4148 21 21.7506 20.6642 21.7506 20.25V16.875C21.7506 16.4608 21.4148 16.125 21.0006 16.125H17.6256C17.2114 16.125 16.8756 16.4608 16.8756 16.875C16.8756 17.2892 17.2114 17.625 17.6256 17.625H19.0268C17.3765 19.6837 14.8421 21 12.0007 21C7.50166 21 3.77246 17.6981 3.10656 13.3855Z"/><path fill="currentColor" d="M12.7504 6.74998C12.7504 6.33577 12.4146 5.99999 12.0004 6C11.5862 6.00001 11.2504 6.3358 11.2504 6.75002L11.2504 7.56401C10.7722 7.64894 10.3251 7.82072 9.95144 8.09321C9.36454 8.52116 9.00046 9.17192 9.00046 9.96875C9.00046 10.4174 9.11758 10.9899 9.58374 11.5243C10.0366 12.0434 10.7555 12.4533 11.813 12.7262C12.693 12.9533 13.0991 13.2466 13.2868 13.4618C13.4613 13.6618 13.5004 13.8549 13.5004 14.0312C13.5004 14.3282 13.3824 14.5368 13.1657 14.6948C12.9263 14.8694 12.5325 15 12.0004 15C11.0582 15 10.6064 14.4818 10.4746 13.9925C10.367 13.5926 9.95545 13.3556 9.55548 13.4633C9.1555 13.571 8.91854 13.9825 9.02621 14.3825C9.28204 15.3328 10.0515 16.1754 11.2504 16.4251V17.25C11.2504 17.6642 11.5862 18 12.0004 18C12.4146 18 12.7504 17.6642 12.7504 17.25L12.7504 16.436C13.2287 16.3511 13.6757 16.1793 14.0495 15.9068C14.6364 15.4788 15.0004 14.8281 15.0004 14.0312C15.0004 13.5826 14.8833 13.0101 14.4172 12.4757C13.9643 11.9566 13.2454 11.5467 12.1879 11.2738C11.308 11.0467 10.9018 10.7534 10.7141 10.5382C10.5396 10.3382 10.5005 10.1451 10.5005 9.96875C10.5005 9.67183 10.6185 9.46321 10.8352 9.30522C11.0746 9.13064 11.4684 9 12.0005 9C12.9426 9 13.3945 9.51816 13.5262 10.0075C13.6339 10.4074 14.0454 10.6444 14.4454 10.5367C14.8454 10.429 15.0823 10.0175 14.9747 9.61755C14.7189 8.6672 13.9494 7.8246 12.7504 7.57487L12.7504 6.74998Z"/>',
      },
      table: {
        vb: "0 0 24 24",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M12 1.75C14.2177 1.75 15.9565 1.74854 17.3115 1.93066C18.6882 2.11575 19.7805 2.50313 20.6387 3.36133C21.4969 4.21953 21.8842 5.31182 22.0693 6.68848C22.2515 8.0435 22.25 9.78227 22.25 12C22.25 14.2177 22.2515 15.9565 22.0693 17.3115C21.8842 18.6882 21.4969 19.7805 20.6387 20.6387C19.7805 21.4969 18.6882 21.8842 17.3115 22.0693C15.9565 22.2515 14.2177 22.25 12 22.25C9.78227 22.25 8.0435 22.2515 6.68848 22.0693C5.31182 21.8842 4.21953 21.4969 3.36133 20.6387C2.50313 19.7805 2.11575 18.6882 1.93066 17.3115C1.74854 15.9565 1.75 14.2177 1.75 12C1.75 9.78227 1.74854 8.0435 1.93066 6.68848C2.11575 5.31182 2.50313 4.21953 3.36133 3.36133C4.21953 2.50313 5.31182 2.11575 6.68848 1.93066C8.0435 1.74854 9.78227 1.75 12 1.75ZM3.52832 17.75C3.70745 18.5894 3.98998 19.1462 4.42188 19.5781C4.9549 20.1111 5.67747 20.4203 6.8877 20.583C7.97886 20.7297 9.37454 20.7459 11.25 20.748V17.75H3.52832ZM12.75 20.748C14.6255 20.7459 16.0211 20.7297 17.1123 20.583C18.3225 20.4203 19.0451 20.1111 19.5781 19.5781C20.01 19.1462 20.2926 18.5894 20.4717 17.75H12.75V20.748ZM12.75 16.25H20.668C20.7192 15.5394 20.7383 14.7168 20.7451 13.75H12.75V16.25ZM3.25488 13.75C3.26166 14.7168 3.28081 15.5394 3.33203 16.25H11.25V13.75H3.25488ZM12.75 12.25H20.75C20.75 12.1675 20.75 12.0842 20.75 12C20.75 11.1673 20.7468 10.4215 20.7383 9.75H12.75V12.25ZM3.26172 9.75C3.2532 10.4215 3.25 11.1673 3.25 12C3.25 12.0842 3.24999 12.1675 3.25 12.25H11.25V9.75H3.26172ZM12 3.25C9.73963 3.25 8.1196 3.25137 6.8877 3.41699C5.67747 3.57972 4.9549 3.88886 4.42188 4.42188C3.88886 4.9549 3.57972 5.67747 3.41699 6.8877C3.36209 7.29606 3.3265 7.74714 3.30176 8.25H20.6982C20.6735 7.74714 20.6379 7.29606 20.583 6.8877C20.4203 5.67747 20.1111 4.9549 19.5781 4.42188C19.0451 3.88886 18.3225 3.57972 17.1123 3.41699C15.8804 3.25137 14.2604 3.25 12 3.25Z"/>',
      },
    },
    zs = {
      success: {
        vb: "0 0 24 24",
        body: '<path d="M12 1.5C6.20101 1.5 1.5 6.20101 1.5 12C1.5 17.799 6.20101 22.5 12 22.5C17.799 22.5 22.5 17.799 22.5 12C22.5 6.20101 17.799 1.5 12 1.5Z" fill-rule="evenodd" clip-rule="evenodd" fill="#2ABB7F"/><path d="M18.5593 7.82824C18.1216 7.39059 17.412 7.39059 16.9744 7.82824L10.2553 14.5473L7.41311 11.7052C6.97546 11.2675 6.26589 11.2675 5.82824 11.7052C5.39059 12.1428 5.39059 12.8524 5.82824 13.29L9.46285 16.9246C9.9005 17.3623 10.6101 17.3623 11.0477 16.9246L18.5593 9.41311C18.9969 8.97546 18.9969 8.26589 18.5593 7.82824Z" fill="white"/>',
      },
      informative: {
        vb: "0 0 24 24",
        body: '<path d="M12 22.5C17.799 22.5 22.5 17.799 22.5 12C22.5 6.20101 17.799 1.5 12 1.5C6.20101 1.5 1.5 6.20101 1.5 12C1.5 17.799 6.20101 22.5 12 22.5Z" fill-rule="evenodd" clip-rule="evenodd" fill="#4688EC"/><path d="M12.5625 9C13.1838 9 13.6875 8.49632 13.6875 7.875C13.6875 7.25368 13.1838 6.75 12.5625 6.75C11.9412 6.75 11.4375 7.25368 11.4375 7.875C11.4375 8.49632 11.9412 9 12.5625 9Z" fill="white"/><path d="M10.3125 11.25C10.3125 11.6642 10.6483 12 11.0625 12L11.8125 12V16.5C11.8125 16.9142 12.1483 17.25 12.5625 17.25C12.9767 17.25 13.3125 16.9142 13.3125 16.5V11.25C13.3125 10.8358 12.9767 10.5 12.5625 10.5L11.0625 10.5C10.6483 10.5 10.3125 10.8358 10.3125 11.25Z" fill="white"/>',
      },
      warning: {
        vb: "0 0 24 24",
        body: '<path d="M1.70123 19.1537L10.5413 3.32042C11.1521 2.22653 12.7479 2.22653 13.3587 3.32042L22.1988 19.1537C22.7879 20.2089 22.0128 21.5 20.7901 21.5H3.10991C1.8872 21.5 1.11206 20.2089 1.70123 19.1537Z" fill-rule="evenodd" clip-rule="evenodd" fill="#DDB30E"/><path d="M12 16.25C12.6213 16.25 13.125 16.7537 13.125 17.375C13.125 17.9963 12.6213 18.5 12 18.5C11.3787 18.5 10.875 17.9963 10.875 17.375C10.875 16.7537 11.3787 16.25 12 16.25Z" fill="#292A2E"/><path d="M12 14.75C11.5858 14.75 11.25 14.4142 11.25 14L11.25 10.25C11.25 9.83579 11.5858 9.5 12 9.5C12.4142 9.5 12.75 9.83579 12.75 10.25L12.75 14C12.75 14.4142 12.4142 14.75 12 14.75Z" fill="#292A2E"/>',
      },
      error: {
        vb: "0 0 24 24",
        body: '<path d="M1.70123 19.1537L10.5413 3.32042C11.1521 2.22653 12.7479 2.22653 13.3587 3.32042L22.1988 19.1537C22.7879 20.2089 22.0128 21.5 20.7901 21.5H3.10991C1.8872 21.5 1.11206 20.2089 1.70123 19.1537Z" fill-rule="evenodd" clip-rule="evenodd" fill="#E2483D"/><path d="M12 16.25C12.6213 16.25 13.125 16.7537 13.125 17.375C13.125 17.9963 12.6213 18.5 12 18.5C11.3787 18.5 10.875 17.9963 10.875 17.375C10.875 16.7537 11.3787 16.25 12 16.25Z" fill="white"/><path d="M12 14.75C11.5858 14.75 11.25 14.4142 11.25 14L11.25 10.25C11.25 9.83579 11.5858 9.5 12 9.5C12.4142 9.5 12.75 9.83579 12.75 10.25L12.75 14C12.75 14.4142 12.4142 14.75 12 14.75Z" fill="white"/>',
      },
      alert: {
        vb: "0 0 24 24",
        body: '<path d="M1.5 12C1.5 7.05025 1.5 4.57538 3.03769 3.03769C4.57538 1.5 7.05025 1.5 12 1.5C16.9497 1.5 19.4246 1.5 20.9623 3.03769C22.5 4.57538 22.5 7.05025 22.5 12C22.5 16.9497 22.5 19.4246 20.9623 20.9623C19.4246 22.5 16.9497 22.5 12 22.5C7.05025 22.5 4.57538 22.5 3.03769 20.9623C1.5 19.4246 1.5 16.9497 1.5 12Z" fill="#DDB30E"/><path d="M12.001 16.25C12.6223 16.25 13.126 16.7537 13.126 17.375C13.126 17.9963 12.6223 18.5 12.001 18.5C11.3797 18.5 10.876 17.9963 10.876 17.375C10.876 16.7537 11.3797 16.25 12.001 16.25Z" fill="#292A2E"/><path d="M12.001 14.75C11.5868 14.75 11.251 14.4142 11.251 14L11.251 6.25C11.251 5.83579 11.5868 5.5 12.001 5.5C12.4152 5.5 12.751 5.83579 12.751 6.25L12.751 14C12.751 14.4142 12.4152 14.75 12.001 14.75Z" fill="#292A2E"/>',
      },
    };
  var ir = {
    historyOff: {
      vb: "0 0 24 24",
      body: '<path d="M19 1.25C20.5188 1.25 21.75 2.48122 21.75 4V19.1543C21.75 21.059 19.8604 22.3873 18.0684 21.7422L16.5068 21.1797C16.2018 21.0699 15.8659 21.0828 15.5703 21.2158L13.1289 22.3145C12.4112 22.6374 11.5888 22.6374 10.8711 22.3145L8.42969 21.2158C8.13407 21.0828 7.79817 21.0699 7.49316 21.1797L5.93164 21.7422C4.13957 22.3873 2.25 21.059 2.25 19.1543V4C2.25 2.48122 3.48122 1.25 5 1.25H19ZM5 2.75C4.30964 2.75 3.75 3.30964 3.75 4V19.1543C3.75 20.0201 4.60925 20.6233 5.42383 20.3301L6.98535 19.7686C7.65625 19.527 8.39465 19.5551 9.04492 19.8477L11.4873 20.9463C11.8135 21.0931 12.1865 21.0931 12.5127 20.9463L14.9551 19.8477C15.6053 19.5551 16.3437 19.527 17.0146 19.7686L18.5762 20.3301C19.3907 20.6233 20.25 20.0201 20.25 19.1543V4C20.25 3.30964 19.6904 2.75 19 2.75H5ZM12.001 5.75C12.4151 5.75015 12.751 6.08588 12.751 6.5V6.86133C14.4017 7.11943 15.3537 8.48417 15.4814 9.4668C15.5346 9.87738 15.2446 10.2533 14.834 10.3066C14.4235 10.3599 14.0478 10.0706 13.9941 9.66016C13.9375 9.22436 13.3405 8.31856 12.1885 8.31836C10.6733 8.31835 10.2047 9.1305 10.1494 9.30859L10.1445 9.3252L10.1387 9.3418C10.0648 9.5473 10.0537 9.8274 10.168 10.0342C10.2565 10.1944 10.5255 10.498 11.4346 10.5625C12.7424 10.6552 13.846 10.7832 14.5957 11.1768C15.0052 11.3917 15.3434 11.7002 15.5488 12.1387C15.7471 12.562 15.7875 13.0344 15.7471 13.5205C15.6564 14.6083 15.0893 15.3247 14.3408 15.7266C13.8368 15.9971 13.2718 16.1138 12.751 16.1514V16.5C12.751 16.9141 12.4151 17.2498 12.001 17.25C11.5868 17.25 11.251 16.9142 11.251 16.5V16.0596C10.7839 15.9709 10.2899 15.8236 9.8418 15.5977C9.08367 15.2153 8.30824 14.5259 8.25098 13.4141C8.22972 13.0004 8.54826 12.6472 8.96191 12.626C9.3754 12.605 9.72777 12.9234 9.74902 13.3369C9.76691 13.684 9.99492 13.9957 10.5166 14.2588C11.0362 14.5208 11.7017 14.6486 12.2119 14.665C12.7373 14.682 13.2563 14.6062 13.6309 14.4053C13.9586 14.2293 14.2069 13.9479 14.2529 13.3955C14.2807 13.0617 14.2388 12.8787 14.1904 12.7754C14.1492 12.6873 14.0754 12.5978 13.8984 12.5049C13.4752 12.2828 12.7015 12.1568 11.3291 12.0596C10.0945 11.9721 9.26658 11.5034 8.85547 10.7598C8.47888 10.0783 8.55469 9.34103 8.7168 8.86719C8.71791 8.86359 8.71859 8.86006 8.71973 8.85645C8.72229 8.84908 8.72396 8.84122 8.72656 8.83398H8.72852C8.96016 8.1332 9.75145 7.19123 11.251 6.90625V6.5C11.251 6.0858 11.5868 5.75002 12.001 5.75Z" fill="#292A2E"/>',
    },
    historyOn: {
      vb: "0 0 24 24",
      body: '<path d="M19 2C20.1046 2 21 2.89543 21 4V19.1543C21 20.5395 19.6256 21.5053 18.3223 21.0361L16.7607 20.4736C16.2728 20.298 15.7356 20.3194 15.2627 20.5322L12.8203 21.6309C12.2986 21.8655 11.7014 21.8655 11.1797 21.6309L8.7373 20.5322C8.26436 20.3194 7.72723 20.298 7.23926 20.4736L5.67773 21.0361C4.37441 21.5053 3 20.5395 3 19.1543V4C3 2.89543 3.89543 2 5 2H19ZM12.001 5.75C11.5868 5.75002 11.251 6.0858 11.251 6.5V6.90625C9.75145 7.19123 8.96016 8.1332 8.72852 8.83398H8.72656C8.72396 8.84122 8.72229 8.84908 8.71973 8.85645C8.71859 8.86006 8.71791 8.86359 8.7168 8.86719C8.55469 9.34103 8.47888 10.0783 8.85547 10.7598C9.26658 11.5034 10.0945 11.9721 11.3291 12.0596C12.7015 12.1568 13.4752 12.2828 13.8984 12.5049C14.0754 12.5978 14.1492 12.6873 14.1904 12.7754C14.2388 12.8787 14.2807 13.0617 14.2529 13.3955C14.2069 13.9479 13.9586 14.2293 13.6309 14.4053C13.2563 14.6062 12.7373 14.682 12.2119 14.665C11.7017 14.6486 11.0362 14.5208 10.5166 14.2588C9.99492 13.9957 9.76691 13.684 9.74902 13.3369C9.72777 12.9234 9.3754 12.605 8.96191 12.626C8.54826 12.6472 8.22972 13.0004 8.25098 13.4141C8.30824 14.5259 9.08367 15.2153 9.8418 15.5977C10.2899 15.8236 10.7839 15.9709 11.251 16.0596V16.5C11.251 16.9142 11.5868 17.25 12.001 17.25C12.4151 17.2498 12.751 16.9141 12.751 16.5V16.1514C13.2718 16.1138 13.8368 15.9971 14.3408 15.7266C15.0893 15.3247 15.6564 14.6083 15.7471 13.5205C15.7875 13.0344 15.7471 12.562 15.5488 12.1387C15.3434 11.7002 15.0052 11.3917 14.5957 11.1768C13.846 10.7832 12.7424 10.6552 11.4346 10.5625C10.5255 10.498 10.2565 10.1944 10.168 10.0342C10.0537 9.8274 10.0648 9.5473 10.1387 9.3418L10.1445 9.3252L10.1494 9.30859C10.2047 9.1305 10.6733 8.31835 12.1885 8.31836C13.3405 8.31856 13.9375 9.22436 13.9941 9.66016C14.0478 10.0706 14.4235 10.3599 14.834 10.3066C15.2446 10.2533 15.5346 9.87738 15.4814 9.4668C15.3537 8.48417 14.4017 7.11943 12.751 6.86133V6.5C12.751 6.08588 12.4151 5.75015 12.001 5.75Z" fill="#1C5FF4"/>',
    },
    settingsOff: {
      vb: "0 0 24 24",
      body: '<path d="M14.1143 4.7998C14.1142 4.26095 13.6374 3.75 12.9551 3.75H11.0469C10.3647 3.75 9.88786 4.26095 9.88775 4.7998C9.88775 6.50643 8.06148 7.59134 6.56255 6.77539L6.46099 6.7207C5.88164 6.40533 5.16029 6.60835 4.85162 7.1123L3.89654 8.6709C3.60516 9.14673 3.75865 9.77641 4.31451 10.0791C5.83604 10.9074 5.83604 13.0926 4.31451 13.9209C3.75865 14.2236 3.60516 14.8533 3.89654 15.3291L4.85162 16.8877C5.16029 17.3917 5.88164 17.5947 6.46099 17.2793L6.56255 17.2246C8.06148 16.4087 9.88775 17.4936 9.88775 19.2002C9.88787 19.7391 10.3647 20.25 11.0469 20.25H12.9551C13.6374 20.25 14.1142 19.7391 14.1143 19.2002C14.1143 17.4936 15.9406 16.4087 17.4395 17.2246L17.5411 17.2793C18.1204 17.5947 18.8418 17.3916 19.1504 16.8877L20.1055 15.3291C20.3969 14.8533 20.2434 14.2236 19.6876 13.9209C18.166 13.0926 18.166 10.9074 19.6876 10.0791C20.2434 9.77641 20.3969 9.14673 20.1055 8.6709L19.1504 7.1123C18.8418 6.60835 18.1204 6.40533 17.5411 6.7207L17.4395 6.77539C15.9406 7.59135 14.1143 6.50644 14.1143 4.7998ZM14.251 12C14.251 10.7574 13.2437 9.75 12.001 9.75C10.7584 9.75 9.75103 10.7574 9.75103 12C9.75103 13.2426 10.7584 14.25 12.001 14.25C13.2437 14.25 14.251 13.2426 14.251 12ZM15.751 12C15.751 14.0711 14.0721 15.75 12.001 15.75C9.92997 15.75 8.25103 14.0711 8.25103 12C8.25103 9.92894 9.92997 8.25 12.001 8.25C14.0721 8.25 15.751 9.92893 15.751 12ZM15.6143 4.7998C15.6143 5.36841 16.2233 5.72986 16.7227 5.45801L16.8243 5.40332C18.0711 4.7247 19.684 5.11132 20.4297 6.3291L21.3848 7.8877C22.1477 9.13366 21.6746 10.706 20.4044 11.3975C19.9273 11.6576 19.9273 12.3424 20.4044 12.6025C21.6746 13.294 22.1477 14.8663 21.3848 16.1123L20.4297 17.6709C19.684 18.8887 18.0711 19.2753 16.8243 18.5967L16.7227 18.542C16.2233 18.2701 15.6143 18.6316 15.6143 19.2002C15.6142 20.6494 14.3815 21.75 12.9551 21.75H11.0469C9.62061 21.75 8.38786 20.6494 8.38775 19.2002C8.38775 18.6316 7.77875 18.2701 7.27935 18.542L7.17779 18.5967C5.93098 19.2753 4.31802 18.8887 3.57232 17.6709L2.61724 16.1123C1.85434 14.8663 2.32751 13.294 3.59771 12.6025C4.07479 12.3424 4.07479 11.6576 3.59771 11.3975C2.32751 10.706 1.85435 9.13365 2.61724 7.8877L3.57232 6.3291C4.31802 5.11132 5.93098 4.7247 7.17779 5.40332L7.27935 5.45801C7.77875 5.72986 8.38775 5.3684 8.38775 4.7998C8.38786 3.35061 9.62061 2.25 11.0469 2.25H12.9551C14.3815 2.25 15.6142 3.35061 15.6143 4.7998Z" fill="#292A2E"/>',
    },
    systemOff: {
      vb: "0 0 24 24",
      body: '<path d="M6.5 5.75C6.91421 5.75 7.25 6.08579 7.25 6.5C7.25 6.91421 6.91421 7.25 6.5 7.25C6.08579 7.25 5.75 6.91421 5.75 6.5C5.75 6.08579 6.08579 5.75 6.5 5.75Z" fill="#292A2E"/><path d="M16.75 5.75C17.1642 5.75 17.5 6.08579 17.5 6.5C17.5 6.91421 17.1642 7.25 16.75 7.25H10.25C9.83579 7.25 9.5 6.91421 9.5 6.5C9.5 6.08579 9.83579 5.75 10.25 5.75H16.75Z" fill="#292A2E"/><path d="M20.2041 2.01074C21.2128 2.113 22 2.96435 22 4V9L21.9893 9.2041C21.8938 10.1457 21.1457 10.8938 20.2041 10.9893L20 11H4C2.89543 11 2 10.1046 2 9V4C2 2.89543 2.89543 2 4 2H20L20.2041 2.01074ZM4 3.5C3.72386 3.5 3.5 3.72386 3.5 4V9C3.5 9.27614 3.72386 9.5 4 9.5H20C20.2761 9.5 20.5 9.27614 20.5 9V4C20.5 3.72386 20.2761 3.5 20 3.5H4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#292A2E"/><path d="M6.5 16.75C6.91421 16.75 7.25 17.0858 7.25 17.5C7.25 17.9142 6.91421 18.25 6.5 18.25C6.08579 18.25 5.75 17.9142 5.75 17.5C5.75 17.0858 6.08579 16.75 6.5 16.75Z" fill="#292A2E"/><path d="M16.75 16.75C17.1642 16.75 17.5 17.0858 17.5 17.5C17.5 17.9142 17.1642 18.25 16.75 18.25H10.25C9.83579 18.25 9.5 17.9142 9.5 17.5C9.5 17.0858 9.83579 16.75 10.25 16.75H16.75Z" fill="#292A2E"/><path d="M20.2041 13.0107C21.2128 13.113 22 13.9643 22 15V20L21.9893 20.2041C21.8938 21.1457 21.1457 21.8938 20.2041 21.9893L20 22H4C2.89543 22 2 21.1046 2 20V15C2 13.8954 2.89543 13 4 13H20L20.2041 13.0107ZM4 14.5C3.72386 14.5 3.5 14.7239 3.5 15V20C3.5 20.2761 3.72386 20.5 4 20.5H20C20.2761 20.5 20.5 20.2761 20.5 20V15C20.5 14.7239 20.2761 14.5 20 14.5H4Z" fill-rule="evenodd" clip-rule="evenodd" fill="#292A2E"/>',
    },
    profileOff: {
      vb: "0 0 24 24",
      body: '<path d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7ZM14.5 7C14.5 8.38071 13.3807 9.5 12 9.5C10.6193 9.5 9.5 8.38071 9.5 7C9.5 5.61929 10.6193 4.5 12 4.5C13.3807 4.5 14.5 5.61929 14.5 7Z" fill-rule="evenodd" clip-rule="evenodd" fill="#292A2E"/><path d="M20 17.1666C20 16.7333 19.8642 16.3074 19.5815 15.979C17.7477 13.8488 15.0313 12.5 12 12.5C8.96866 12.5 6.25235 13.8488 4.41847 15.979C4.13576 16.3074 4 16.7333 4 17.1666V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V17.1666ZM18 19.5C18.2761 19.5 18.5 19.2761 18.5 19V17.1666C18.5 17.0384 18.4601 16.9754 18.4448 16.9576C16.8837 15.1443 14.5763 14 12 14C9.4237 14 7.11632 15.1443 5.55524 16.9576C5.53991 16.9754 5.5 17.0384 5.5 17.1666V19C5.5 19.2761 5.72386 19.5 6 19.5H18Z" fill-rule="evenodd" clip-rule="evenodd" fill="#292A2E"/>',
    },
  };
  var Ct = {
      trailingDown: {
        vb: "0 0 20 20",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M15.6629 6.83709C15.2968 6.47097 14.7032 6.47097 14.3371 6.83709L10 11.1742L5.66291 6.83709C5.2968 6.47097 4.7032 6.47097 4.33709 6.83709C3.97097 7.20321 3.97097 7.7968 4.33709 8.16291L9.33709 13.1629C9.5129 13.3387 9.75136 13.4375 10 13.4375C10.2486 13.4375 10.4871 13.3387 10.6629 13.1629L15.6629 8.16291C16.029 7.7968 16.029 7.2032 15.6629 6.83709Z"/>',
      },
      trailingRight: {
        vb: "0 0 20 20",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M7.46209 15.6629C7.09597 15.2968 7.09597 14.7032 7.46209 14.3371L11.7992 10L7.46209 5.66291C7.09597 5.2968 7.09597 4.7032 7.46209 4.33709C7.82821 3.97097 8.4218 3.97097 8.78791 4.33709L13.7879 9.33709C13.9637 9.5129 14.0625 9.75136 14.0625 10C14.0625 10.2486 13.9637 10.4871 13.7879 10.6629L8.78791 15.6629C8.4218 16.029 7.8282 16.029 7.46209 15.6629Z"/>',
      },
      dropdownChevron: {
        vb: "0 0 16 16",
        body: '<path fill="currentColor" d="M8.55125 11.2168C8.43507 11.3925 8.22581 11.5 8 11.5C7.77419 11.5 7.56493 11.3925 7.44875 11.2168L3.59161 5.38346C3.47245 5.20325 3.46933 4.97881 3.58344 4.79593C3.69755 4.61305 3.91125 4.5 4.14286 4.5H11.8571C12.0887 4.5 12.3024 4.61305 12.4166 4.79593C12.5307 4.97881 12.5275 5.20325 12.4084 5.38346L8.55125 11.2168Z"/>',
      },
      profile: {
        vb: "0 0 20 20",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M13.3333 5.83333C13.3333 7.67428 11.8409 9.16667 10 9.16667C8.15905 9.16667 6.66667 7.67428 6.66667 5.83333C6.66667 3.99238 8.15905 2.5 10 2.5C11.8409 2.5 13.3333 3.99238 13.3333 5.83333ZM12.0833 5.83333C12.0833 6.98392 11.1506 7.91667 10 7.91667C8.84941 7.91667 7.91667 6.98392 7.91667 5.83333C7.91667 4.68274 8.84941 3.75 10 3.75C11.1506 3.75 12.0833 4.68274 12.0833 5.83333Z"/><path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M16.6667 14.3055C16.6667 13.9444 16.5535 13.5895 16.3179 13.3158C14.7898 11.5407 12.5261 10.4167 10 10.4167C7.47389 10.4167 5.21029 11.5407 3.68206 13.3158C3.44647 13.5895 3.33334 13.9444 3.33334 14.3055V15.8333C3.33334 16.7538 4.07953 17.5 5 17.5H15C15.9205 17.5 16.6667 16.7538 16.6667 15.8333V14.3055ZM15 16.25C15.2301 16.25 15.4167 16.0634 15.4167 15.8333V14.3055C15.4167 14.1987 15.3834 14.1462 15.3707 14.1313C14.0698 12.6202 12.1469 11.6667 10 11.6667C7.85309 11.6667 5.93027 12.6202 4.62937 14.1313C4.61659 14.1462 4.58334 14.1987 4.58334 14.3055V15.8333C4.58334 16.0634 4.76989 16.25 5 16.25H15Z"/>',
      },
      orderHistory: {
        vb: "0 0 20 20",
        body: '<path fill="currentColor" d="M14.5771 3.3584C16.2244 3.56072 17.5 4.96505 17.5 6.66699V15C17.5 16.8408 16.0078 18.3338 14.167 18.334H5.83301C3.99221 18.3338 2.5 16.8408 2.5 15V6.66699C2.5 4.96505 3.7756 3.56072 5.42285 3.3584C5.4188 3.41897 5.41699 3.48039 5.41699 3.54199C5.41706 5.0377 6.62927 6.25 8.125 6.25H11.875C13.3707 6.25 14.5829 5.0377 14.583 3.54199C14.583 3.48039 14.5812 3.41897 14.5771 3.3584ZM6.66699 14.375C6.32188 14.375 6.0421 14.6549 6.04199 15C6.04199 15.3452 6.32181 15.625 6.66699 15.625H10C10.3452 15.625 10.625 15.3452 10.625 15C10.6249 14.6549 10.3451 14.375 10 14.375H6.66699ZM6.66699 11.042C6.32181 11.042 6.04199 11.3218 6.04199 11.667C6.04206 12.0121 6.32186 12.292 6.66699 12.292H13.333C13.6781 12.292 13.9579 12.0121 13.958 11.667C13.958 11.3218 13.6782 11.042 13.333 11.042H6.66699ZM6.66699 7.70898C6.32181 7.70898 6.04199 7.98881 6.04199 8.33398C6.04223 8.67896 6.32196 8.95898 6.66699 8.95898H13.333C13.678 8.95898 13.9578 8.67896 13.958 8.33398C13.958 7.98881 13.6782 7.70898 13.333 7.70898H6.66699ZM11.667 1.66699C12.5872 1.66717 13.3328 2.41279 13.333 3.33301C13.333 4.25337 12.5873 4.99982 11.667 5H8.33301C7.41268 4.99982 6.66699 4.25337 6.66699 3.33301C6.66717 2.41279 7.41279 1.66717 8.33301 1.66699H11.667Z"/>',
      },
      finance: {
        vb: "0 0 20 20",
        body: '<path fill="currentColor" d="M15.833 1.04175C17.0987 1.04175 18.125 2.06809 18.125 3.33374V15.9617C18.125 17.5489 16.55 18.6565 15.0566 18.1189L13.7559 17.6501C13.5017 17.5587 13.2219 17.5696 12.9756 17.6804L10.9404 18.5955C10.3425 18.8644 9.65748 18.8644 9.05957 18.5955L7.02441 17.6804C6.77809 17.5696 6.49828 17.5587 6.24414 17.6501L4.94336 18.1189C3.44997 18.6565 1.875 17.5489 1.875 15.9617V3.33374C1.875 2.06809 2.90134 1.04175 4.16699 1.04175H15.833ZM4.16699 2.29175C3.5917 2.29175 3.125 2.75844 3.125 3.33374V15.9617C3.125 16.683 3.84083 17.1862 4.51953 16.9421L5.82129 16.4744C6.38028 16.2731 6.99528 16.2961 7.53711 16.5398L9.57324 17.4558C9.84492 17.5779 10.1561 17.578 10.4277 17.4558L12.4629 16.5398C13.0047 16.2961 13.6197 16.2731 14.1787 16.4744L15.4805 16.9421C16.1592 17.1862 16.875 16.683 16.875 15.9617V3.33374C16.875 2.75844 16.4083 2.29175 15.833 2.29175H4.16699ZM10.001 4.79175C10.346 4.79195 10.626 5.07169 10.626 5.41675V5.71753C12.0015 5.93265 12.795 7.07057 12.9014 7.8894C12.9454 8.23143 12.7034 8.54417 12.3613 8.58862C12.0195 8.63279 11.707 8.39226 11.6621 8.05054C11.6149 7.68739 11.1172 6.93261 10.1572 6.93237C8.89455 6.93235 8.50409 7.60916 8.45801 7.75757L8.4541 7.77124L8.44922 7.78491C8.38763 7.95617 8.37841 8.18974 8.47363 8.36206C8.54759 8.49563 8.77222 8.74877 9.5293 8.80249C10.619 8.87973 11.5384 8.9863 12.1631 9.31421C12.5043 9.49336 12.7859 9.75055 12.957 10.116C13.1222 10.4687 13.1568 10.8623 13.123 11.2673C13.0475 12.1735 12.5746 12.7703 11.9512 13.1052C11.5312 13.3307 11.06 13.4284 10.626 13.4597V13.7498C10.626 14.0948 10.346 14.3746 10.001 14.3748C9.6558 14.3748 9.37598 14.0949 9.37598 13.7498V13.3835C8.9867 13.3097 8.57463 13.1861 8.20117 12.9978C7.56952 12.6792 6.92369 12.1048 6.87598 11.1785C6.85826 10.8337 7.12403 10.5399 7.46875 10.5222C7.81308 10.5049 8.10624 10.7696 8.12402 11.114C8.13893 11.4033 8.32898 11.6633 8.76367 11.8826C9.19664 12.1009 9.75154 12.2077 10.1768 12.2214C10.6145 12.2355 11.0473 12.1721 11.3594 12.0046C11.6324 11.858 11.8396 11.6231 11.8779 11.1628C11.901 10.8848 11.8655 10.7324 11.8252 10.6462C11.7908 10.5728 11.7295 10.4981 11.582 10.4207C11.2294 10.2356 10.5847 10.1306 9.44141 10.0496C8.41265 9.97668 7.7225 9.58618 7.37988 8.96655C7.06608 8.39868 7.12861 7.78428 7.26367 7.3894C7.26459 7.38644 7.26567 7.38359 7.2666 7.38062C7.26871 7.37454 7.27033 7.36804 7.27246 7.36206H7.27344C7.46648 6.77807 8.12636 5.99309 9.37598 5.75562V5.41675C9.37598 5.07157 9.6558 4.79175 10.001 4.79175Z"/>',
      },
      system: {
        vb: "0 0 20 20",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M11.6667 5.83333C11.6667 7.67428 10.1743 9.16667 8.33334 9.16667C6.49239 9.16667 5.00001 7.67428 5.00001 5.83333C5.00001 3.99238 6.49239 2.5 8.33334 2.5C10.1743 2.5 11.6667 3.99238 11.6667 5.83333ZM10.4167 5.83333C10.4167 6.98392 9.48392 7.91667 8.33334 7.91667C7.18275 7.91667 6.25001 6.98392 6.25001 5.83333C6.25001 4.68274 7.18275 3.75 8.33334 3.75C9.48392 3.75 10.4167 4.68274 10.4167 5.83333Z"/><path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M15 14.3055C15 13.9444 14.8868 13.5895 14.6513 13.3158C13.1231 11.5407 10.8594 10.4167 8.33334 10.4167C5.80722 10.4167 3.54363 11.5407 2.0154 13.3158C1.77981 13.5895 1.66667 13.9444 1.66667 14.3055V15.8333C1.66667 16.7538 2.41286 17.5 3.33334 17.5H13.3333C14.2538 17.5 15 16.7538 15 15.8333V14.3055ZM13.3333 16.25C13.5634 16.25 13.75 16.0634 13.75 15.8333V14.3055C13.75 14.1987 13.7168 14.1462 13.704 14.1313C12.4031 12.6202 10.4803 11.6667 8.33334 11.6667C6.18642 11.6667 4.26361 12.6202 2.96271 14.1313C2.94993 14.1462 2.91667 14.1987 2.91667 14.3055V15.8333C2.91667 16.0634 3.10322 16.25 3.33334 16.25H13.3333Z"/><path fill="currentColor" d="M16.6667 10.8333C16.3215 10.8333 16.0417 10.5535 16.0417 10.2083V8.125H13.9583C13.6132 8.125 13.3333 7.84518 13.3333 7.5C13.3333 7.15482 13.6132 6.875 13.9583 6.875H16.0417V4.79167C16.0417 4.44649 16.3215 4.16667 16.6667 4.16667C17.0118 4.16667 17.2917 4.44649 17.2917 4.79167V6.875H19.375C19.7202 6.875 20 7.15482 20 7.5C20 7.84518 19.7202 8.125 19.375 8.125H17.2917V10.2083C17.2917 10.5535 17.0118 10.8333 16.6667 10.8333Z"/>',
      },
      settings: {
        vb: "0 0 20 20",
        body: '<path fill="currentColor" d="M11.7619 3.99984C11.7618 3.55079 11.3645 3.125 10.7959 3.125H9.20577C8.63722 3.125 8.23989 3.55079 8.23979 3.99984C8.23979 5.42203 6.7179 6.32612 5.46879 5.64616L5.38416 5.60059C4.90137 5.33778 4.30024 5.50695 4.04301 5.92692L3.24712 7.22575C3.0043 7.62228 3.13221 8.14701 3.59542 8.39925C4.86337 9.08947 4.86337 10.9105 3.59542 11.6007C3.13221 11.853 3.0043 12.3777 3.24712 12.7743L4.04301 14.0731C4.30024 14.493 4.90137 14.6622 5.38416 14.3994L5.46879 14.3538C6.7179 13.6739 8.23979 14.578 8.23979 16.0002C8.23989 16.4492 8.63723 16.875 9.20577 16.875H10.7959C11.3645 16.875 11.7618 16.4492 11.7619 16.0002C11.7619 14.578 13.2838 13.6739 14.5329 14.3538L14.6176 14.3994C15.1003 14.6622 15.7015 14.493 15.9587 14.0731L16.7546 12.7743C16.9974 12.3777 16.8695 11.853 16.4063 11.6007C15.1384 10.9105 15.1384 9.08946 16.4063 8.39925C16.8695 8.14701 16.9974 7.62228 16.7546 7.22575L15.9587 5.92692C15.7015 5.50696 15.1003 5.33778 14.6176 5.60059L14.5329 5.64616C13.2838 6.32612 11.7619 5.42203 11.7619 3.99984ZM11.8759 10C11.8759 8.96447 11.0364 8.125 10.0009 8.125C8.96533 8.125 8.12586 8.96447 8.12586 10C8.12586 11.0355 8.96533 11.875 10.0009 11.875C11.0364 11.875 11.8759 11.0355 11.8759 10ZM13.1259 10C13.1259 11.7259 11.7267 13.125 10.0009 13.125C8.27497 13.125 6.87586 11.7259 6.87586 10C6.87586 8.27411 8.27497 6.875 10.0009 6.875C11.7267 6.875 13.1259 8.27411 13.1259 10ZM13.0119 3.99984C13.0119 4.47368 13.5194 4.77488 13.9356 4.54834L14.0202 4.50277C15.0592 3.93725 16.4034 4.25943 17.0248 5.27425L17.8207 6.57308C18.4564 7.61138 18.0621 8.92168 17.0036 9.49788C16.6061 9.7147 16.6061 10.2853 17.0036 10.5021C18.0621 11.0783 18.4564 12.3886 17.8207 13.4269L17.0248 14.7257C16.4034 15.7406 15.0592 16.0627 14.0202 15.4972L13.9356 15.4517C13.5194 15.2251 13.0119 15.5263 13.0119 16.0002C13.0118 17.2078 11.9845 18.125 10.7959 18.125H9.20577C8.01717 18.125 6.98988 17.2078 6.98979 16.0002C6.98979 15.5263 6.48229 15.2251 6.06613 15.4517L5.98149 15.4972C4.94248 16.0628 3.59835 15.7406 2.97693 14.7257L2.18103 13.4269C1.54529 12.3886 1.93959 11.0783 2.99809 10.5021C3.39566 10.2853 3.39566 9.7147 2.99809 9.49788C1.93959 8.92168 1.54529 7.61138 2.18103 6.57308L2.97693 5.27425C3.59835 4.25943 4.94248 3.93725 5.98149 4.50277L6.06613 4.54834C6.48229 4.77488 6.98979 4.47367 6.98979 3.99984C6.98988 2.79217 8.01717 1.875 9.20577 1.875H10.7959C11.9845 1.875 13.0118 2.79217 13.0119 3.99984Z"/>',
      },
      otherPortal: {
        vb: "0 0 20 20",
        body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M5.41667 11.0417C5.98875 11.0417 6.46488 11.0409 6.84896 11.0799C7.24347 11.1201 7.60949 11.2078 7.93945 11.4282C8.18968 11.5954 8.40458 11.8103 8.57178 12.0605C8.79222 12.3905 8.87995 12.7565 8.92009 13.151C8.95914 13.5351 8.95834 14.0112 8.95834 14.5833C8.95834 15.1554 8.95914 15.6315 8.92009 16.0156C8.87995 16.4101 8.79222 16.7762 8.57178 17.1061C8.40458 17.3563 8.18968 17.5712 7.93945 17.7384C7.60949 17.9589 7.24347 18.0466 6.84896 18.0868C6.46488 18.1258 5.98875 18.125 5.41667 18.125C4.84458 18.125 4.36846 18.1258 3.98438 18.0868C3.58986 18.0466 3.22385 17.9589 2.89388 17.7384C2.64366 17.5712 2.42875 17.3563 2.26156 17.1061C2.04112 16.7762 1.95338 16.4101 1.91325 16.0156C1.8742 15.6315 1.875 15.1554 1.875 14.5833C1.875 14.0112 1.8742 13.5351 1.91325 13.151C1.95338 12.7565 2.04112 12.3905 2.26156 12.0605C2.42875 11.8103 2.64365 11.5954 2.89388 11.4282C3.22385 11.2078 3.58986 11.1201 3.98438 11.0799C4.36846 11.0409 4.84458 11.0417 5.41667 11.0417ZM5.41667 12.2917C4.81847 12.2917 4.41669 12.2923 4.11052 12.3234C3.8149 12.3535 3.67841 12.4071 3.58805 12.4675C3.47434 12.5434 3.37677 12.641 3.30078 12.7547C3.24041 12.8451 3.18683 12.9816 3.15674 13.2772C3.12559 13.5834 3.125 13.9851 3.125 14.5833C3.125 15.1815 3.12559 15.5833 3.15674 15.8895C3.18683 16.1851 3.24041 16.3216 3.30078 16.4119C3.37677 16.5257 3.47434 16.6232 3.58805 16.6992C3.67841 16.7596 3.8149 16.8132 4.11052 16.8433C4.41669 16.8744 4.81847 16.875 5.41667 16.875C6.01487 16.875 6.41665 16.8744 6.72282 16.8433C7.01844 16.8132 7.15492 16.7596 7.24528 16.6992C7.359 16.6232 7.45657 16.5257 7.53255 16.4119C7.59293 16.3216 7.64651 16.1851 7.6766 15.8895C7.70774 15.5833 7.70833 15.1815 7.70833 14.5833C7.70833 13.9851 7.70774 13.5834 7.6766 13.2772C7.64651 12.9816 7.59293 12.8451 7.53255 12.7547C7.45657 12.641 7.359 12.5434 7.24528 12.4675C7.15492 12.4071 7.01843 12.3535 6.72282 12.3234C6.41665 12.2923 6.01487 12.2917 5.41667 12.2917Z"/><path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M14.5833 11.0417C15.1554 11.0417 15.6315 11.0409 16.0156 11.0799C16.4101 11.1201 16.7762 11.2078 17.1061 11.4282C17.3563 11.5954 17.5712 11.8103 17.7384 12.0605C17.9589 12.3905 18.0466 12.7565 18.0868 13.151C18.1258 13.5351 18.125 14.0112 18.125 14.5833C18.125 15.1554 18.1258 15.6315 18.0868 16.0156C18.0466 16.4101 17.9589 16.7762 17.7384 17.1061C17.5712 17.3563 17.3563 17.5712 17.1061 17.7384C16.7762 17.9589 16.4101 18.0466 16.0156 18.0868C15.6315 18.1258 15.1554 18.125 14.5833 18.125C14.0112 18.125 13.5351 18.1258 13.151 18.0868C12.7565 18.0466 12.3905 17.9589 12.0605 17.7384C11.8103 17.5712 11.5954 17.3563 11.4282 17.1061C11.2078 16.7762 11.1201 16.4101 11.0799 16.0156C11.0409 15.6315 11.0417 15.1554 11.0417 14.5833C11.0417 14.0112 11.0409 13.5351 11.0799 13.151C11.1201 12.7565 11.2078 12.3905 11.4282 12.0605C11.5954 11.8103 11.8103 11.5954 12.0605 11.4282C12.3905 11.2078 12.7565 11.1201 13.151 11.0799C13.5351 11.0409 14.0112 11.0417 14.5833 11.0417ZM14.5833 12.2917C13.9851 12.2917 13.5834 12.2923 13.2772 12.3234C12.9816 12.3535 12.8451 12.4071 12.7547 12.4675C12.641 12.5434 12.5434 12.641 12.4675 12.7547C12.4071 12.8451 12.3535 12.9816 12.3234 13.2772C12.2923 13.5834 12.2917 13.9851 12.2917 14.5833C12.2917 15.1815 12.2923 15.5833 12.3234 15.8895C12.3535 16.1851 12.4071 16.3216 12.4675 16.4119C12.5434 16.5257 12.641 16.6232 12.7547 16.6992C12.8451 16.7596 12.9816 16.8132 13.2772 16.8433C13.5834 16.8744 13.9851 16.875 14.5833 16.875C15.1815 16.875 15.5833 16.8744 15.8895 16.8433C16.1851 16.8132 16.3216 16.7596 16.4119 16.6992C16.5257 16.6232 16.6232 16.5257 16.6992 16.4119C16.7596 16.3216 16.8132 16.1851 16.8433 15.8895C16.8744 15.5833 16.875 15.1815 16.875 14.5833C16.875 13.9851 16.8744 13.5834 16.8433 13.2772C16.8132 12.9816 16.7596 12.8451 16.6992 12.7547C16.6232 12.641 16.5257 12.5434 16.4119 12.4675C16.3216 12.4071 16.1851 12.3535 15.8895 12.3234C15.5833 12.2923 15.1815 12.2917 14.5833 12.2917Z"/><path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M5.41667 1.875C5.98875 1.875 6.46488 1.8742 6.84896 1.91325C7.24347 1.95338 7.60949 2.04112 7.93945 2.26156C8.18968 2.42875 8.40458 2.64366 8.57178 2.89388C8.79222 3.22385 8.87995 3.58986 8.92009 3.98438C8.95914 4.36846 8.95834 4.84458 8.95834 5.41667C8.95834 5.98875 8.95914 6.46488 8.92009 6.84896C8.87995 7.24347 8.79222 7.60949 8.57178 7.93945C8.40458 8.18968 8.18968 8.40458 7.93945 8.57178C7.60949 8.79222 7.24347 8.87995 6.84896 8.92009C6.46488 8.95914 5.98875 8.95834 5.41667 8.95834C4.84458 8.95834 4.36846 8.95914 3.98438 8.92009C3.58986 8.87995 3.22385 8.79222 2.89388 8.57178C2.64366 8.40458 2.42875 8.18968 2.26156 7.93945C2.04112 7.60949 1.95338 7.24347 1.91325 6.84896C1.8742 6.46488 1.875 5.98875 1.875 5.41667C1.875 4.84458 1.8742 4.36846 1.91325 3.98438C1.95338 3.58986 2.04112 3.22385 2.26156 2.89388C2.42875 2.64365 2.64365 2.42875 2.89388 2.26156C3.22385 2.04112 3.58986 1.95338 3.98438 1.91325C4.36846 1.8742 4.84458 1.875 5.41667 1.875ZM5.41667 3.125C4.81847 3.125 4.41669 3.12559 4.11052 3.15674C3.8149 3.18683 3.67841 3.24041 3.58805 3.30078C3.47434 3.37677 3.37677 3.47434 3.30078 3.58805C3.24041 3.67841 3.18683 3.8149 3.15674 4.11052C3.12559 4.41669 3.125 4.81847 3.125 5.41667C3.125 6.01487 3.12559 6.41665 3.15674 6.72282C3.18683 7.01843 3.24041 7.15492 3.30078 7.24528C3.37677 7.359 3.47434 7.45657 3.58805 7.53255C3.67841 7.59293 3.8149 7.64651 4.11052 7.6766C4.41669 7.70774 4.81847 7.70833 5.41667 7.70833C6.01487 7.70833 6.41665 7.70774 6.72282 7.6766C7.01844 7.64651 7.15492 7.59293 7.24528 7.53255C7.359 7.45657 7.45657 7.359 7.53255 7.24528C7.59293 7.15492 7.64651 7.01844 7.6766 6.72282C7.70774 6.41665 7.70833 6.01487 7.70833 5.41667C7.70833 4.81847 7.70774 4.41669 7.6766 4.11052C7.64651 3.8149 7.59293 3.67841 7.53255 3.58805C7.45657 3.47434 7.359 3.37677 7.24528 3.30078C7.15492 3.24041 7.01843 3.18683 6.72282 3.15674C6.41665 3.12559 6.01487 3.125 5.41667 3.125Z"/><path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M14.5833 1.875C15.1554 1.875 15.6315 1.8742 16.0156 1.91325C16.4101 1.95338 16.7762 2.04112 17.1061 2.26156C17.3563 2.42875 17.5712 2.64366 17.7384 2.89388C17.9589 3.22385 18.0466 3.58986 18.0868 3.98438C18.1258 4.36846 18.125 4.84458 18.125 5.41667C18.125 5.98875 18.1258 6.46488 18.0868 6.84896C18.0466 7.24347 17.9589 7.60949 17.7384 7.93945C17.5712 8.18968 17.3563 8.40458 17.1061 8.57178C16.7762 8.79222 16.4101 8.87995 16.0156 8.92009C15.6315 8.95914 15.1554 8.95834 14.5833 8.95834C14.0112 8.95834 13.5351 8.95914 13.151 8.92009C12.7565 8.87995 12.3905 8.79222 12.0605 8.57178C11.8103 8.40458 11.5954 8.18968 11.4282 7.93945C11.2078 7.60949 11.1201 7.24347 11.0799 6.84896C11.0409 6.46488 11.0417 5.98875 11.0417 5.41667C11.0417 4.84458 11.0409 4.36846 11.0799 3.98438C11.1201 3.58986 11.2078 3.22385 11.4282 2.89388C11.5954 2.64365 11.8103 2.42875 12.0605 2.26156C12.3905 2.04112 12.7565 1.95338 13.151 1.91325C13.5351 1.8742 14.0112 1.875 14.5833 1.875ZM14.5833 3.125C13.9851 3.125 13.5834 3.12559 13.2772 3.15674C12.9816 3.18683 12.8451 3.24041 12.7547 3.30078C12.641 3.37677 12.5434 3.47434 12.4675 3.58805C12.4071 3.67841 12.3535 3.8149 12.3234 4.11052C12.2923 4.41669 12.2917 4.81847 12.2917 5.41667C12.2917 6.01487 12.2923 6.41665 12.3234 6.72282C12.3535 7.01843 12.4071 7.15492 12.4675 7.24528C12.5434 7.359 12.641 7.45657 12.7547 7.53255C12.8451 7.59293 12.9816 7.64651 13.2772 7.6766C13.5834 7.70774 13.9851 7.70833 14.5833 7.70833C15.1815 7.70833 15.5833 7.70774 15.8895 7.6766C16.1851 7.64651 16.3216 7.59293 16.4119 7.53255C16.5257 7.45657 16.6232 7.359 16.6992 7.24528C16.7596 7.15492 16.8132 7.01844 16.8433 6.72282C16.8744 6.41665 16.875 6.01487 16.875 5.41667C16.875 4.81847 16.8744 4.41669 16.8433 4.11052C16.8132 3.8149 16.7596 3.67841 16.6992 3.58805C16.6232 3.47434 16.5257 3.37677 16.4119 3.30078C16.3216 3.24041 16.1851 3.18683 15.8895 3.15674C15.5833 3.12559 15.1815 3.125 14.5833 3.125Z"/>',
      },
    },
    N1 = {
      vb: "0 0 20 20",
      body: '<path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M12.5 11.0416C12.8797 11.0416 13.196 11.041 13.4546 11.0587C13.7188 11.0767 13.9687 11.1155 14.2106 11.2157C14.772 11.4483 15.2183 11.8946 15.4508 12.456C15.5511 12.6979 15.5899 12.9478 15.6079 13.212C15.6148 13.313 15.6168 13.4227 15.6193 13.5416H17.5C17.8452 13.5416 18.125 13.8214 18.125 14.1666C18.125 14.5118 17.8452 14.7916 17.5 14.7916H15.6193C15.6168 14.9104 15.6148 15.0202 15.6079 15.1212C15.5899 15.3854 15.5511 15.6352 15.4508 15.8772C15.2183 16.4386 14.772 16.8848 14.2106 17.1174C13.9687 17.2177 13.7188 17.2565 13.4546 17.2745C13.196 17.2921 12.8797 17.2916 12.5 17.2916C12.1203 17.2916 11.804 17.2921 11.5454 17.2745C11.2812 17.2565 11.0313 17.2177 10.7894 17.1174C10.228 16.8848 9.78174 16.4386 9.54915 15.8772C9.44893 15.6352 9.41012 15.3854 9.39209 15.1212C9.37444 14.8625 9.375 14.5463 9.375 14.1666C9.375 13.7869 9.37444 13.4706 9.39209 13.212C9.41012 12.9478 9.44893 12.6979 9.54915 12.456C9.78174 11.8946 10.228 11.4483 10.7894 11.2157C11.0313 11.1155 11.2812 11.0767 11.5454 11.0587C11.804 11.041 12.1203 11.0416 12.5 11.0416ZM12.5 12.2916C12.1033 12.2916 11.837 12.2922 11.6309 12.3062C11.4303 12.3199 11.3322 12.3439 11.2679 12.3705C11.0127 12.4762 10.8097 12.6793 10.7039 12.9345C10.6773 12.9988 10.6533 13.0969 10.6396 13.2974C10.6256 13.5036 10.625 13.7699 10.625 14.1666C10.625 14.5633 10.6256 14.8295 10.6396 15.0357C10.6533 15.2363 10.6773 15.3344 10.7039 15.3987C10.8097 15.6539 11.0127 15.8569 11.2679 15.9626C11.3322 15.9893 11.4303 16.0133 11.6309 16.0269C11.837 16.041 12.1033 16.0416 12.5 16.0416C12.8967 16.0416 13.163 16.041 13.3691 16.0269C13.5697 16.0133 13.6678 15.9893 13.7321 15.9626C13.9873 15.8569 14.1903 15.6539 14.2961 15.3987C14.3227 15.3344 14.3467 15.2363 14.3604 15.0357C14.3744 14.8295 14.375 14.5633 14.375 14.1666C14.375 13.7699 14.3744 13.5036 14.3604 13.2974C14.3467 13.0969 14.3227 12.9988 14.2961 12.9345C14.1903 12.6793 13.9873 12.4762 13.7321 12.3705C13.6678 12.3439 13.5697 12.3199 13.3691 12.3062C13.163 12.2922 12.8967 12.2916 12.5 12.2916Z"/><path fill="currentColor" d="M7.5 13.5416C7.84518 13.5416 8.125 13.8214 8.125 14.1666C8.125 14.5118 7.84518 14.7916 7.5 14.7916H2.5C2.15482 14.7916 1.875 14.5118 1.875 14.1666C1.875 13.8214 2.15482 13.5416 2.5 13.5416H7.5Z"/><path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M7.5 2.70825C7.87973 2.70825 8.19595 2.7077 8.45459 2.72534C8.7188 2.74338 8.96865 2.78219 9.21061 2.88241C9.77201 3.11499 10.2183 3.56124 10.4508 4.12264C10.5511 4.3646 10.5899 4.61445 10.6079 4.87866C10.6256 5.1373 10.625 5.45352 10.625 5.83325C10.625 6.21299 10.6256 6.52921 10.6079 6.78784C10.5899 7.05206 10.5511 7.30191 10.4508 7.54387C10.2183 8.10527 9.77201 8.55151 9.21061 8.7841C8.96865 8.88432 8.7188 8.92313 8.45459 8.94116C8.19595 8.95881 7.87973 8.95825 7.5 8.95825C7.12027 8.95825 6.80405 8.95881 6.54541 8.94116C6.2812 8.92313 6.03135 8.88432 5.78939 8.7841C5.22799 8.55151 4.78174 8.10527 4.54915 7.54387C4.44893 7.30191 4.41012 7.05205 4.39209 6.78784C4.3852 6.68689 4.38315 6.57711 4.3807 6.45825H2.5C2.15482 6.45825 1.875 6.17843 1.875 5.83325C1.875 5.48808 2.15482 5.20825 2.5 5.20825H4.3807C4.38315 5.0894 4.3852 4.97962 4.39209 4.87866C4.41012 4.61445 4.44893 4.3646 4.54915 4.12264C4.78174 3.56124 5.22799 3.11499 5.78939 2.88241C6.03135 2.78219 6.2812 2.74338 6.54541 2.72534C6.80405 2.7077 7.12027 2.70825 7.5 2.70825ZM7.5 3.95825C7.10331 3.95825 6.83705 3.95885 6.63086 3.9729C6.43027 3.98659 6.3322 4.01056 6.2679 4.03719C6.01267 4.14292 5.80966 4.34592 5.70394 4.60116C5.67731 4.66545 5.65333 4.76352 5.63965 4.96411C5.62559 5.1703 5.625 5.43656 5.625 5.83325C5.625 6.22995 5.62559 6.49621 5.63965 6.70239C5.65333 6.90299 5.67731 7.00106 5.70394 7.06535C5.80966 7.32059 6.01267 7.52359 6.2679 7.62932C6.3322 7.65595 6.43027 7.67992 6.63086 7.69361C6.83705 7.70766 7.10331 7.70825 7.5 7.70825C7.89669 7.70825 8.16295 7.70766 8.36914 7.69361C8.56973 7.67992 8.6678 7.65595 8.7321 7.62932C8.98733 7.52359 9.19034 7.32059 9.29606 7.06535C9.32269 7.00106 9.34666 6.90299 9.36035 6.70239C9.37441 6.49621 9.375 6.22995 9.375 5.83325C9.375 5.43656 9.37441 5.1703 9.36035 4.96411C9.34666 4.76352 9.32269 4.66545 9.29606 4.60116C9.19034 4.34592 8.98733 4.14292 8.7321 4.03719C8.6678 4.01056 8.56973 3.98659 8.36914 3.9729C8.16295 3.95885 7.89669 3.95825 7.5 3.95825Z"/><path fill="currentColor" d="M17.5 5.20825C17.8452 5.20825 18.125 5.48808 18.125 5.83325C18.125 6.17843 17.8452 6.45825 17.5 6.45825H12.5C12.1548 6.45825 11.875 6.17843 11.875 5.83325C11.875 5.48808 12.1548 5.20825 12.5 5.20825H17.5Z"/>',
    };
  var B1 = (0, c.createContext)(null),
    M1 = () => (0, c.useContext)(B1),
    Ra =
      (e, t) =>
      ({ size: a = 16, ...r }) =>
        c.default.createElement(
          "svg",
          {
            width: a,
            height: a,
            viewBox: "0 0 16 16",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            ...r,
          },
          e,
          t,
        );
  var K =
      (e, t = tu) =>
      ({ size: a = 16, ...r }) => {
        let i = t[e];
        return c.default.createElement("svg", {
          width: a,
          height: a,
          viewBox: i.vb,
          "aria-hidden": "true",
          ...r,
          dangerouslySetInnerHTML: { __html: i.body },
        });
      },
    M = {
      GdcOrderHistory: K("orderHistory", Ct),
      GdcFinance: K("finance", Ct),
      GdcSystem: K("system", Ct),
      GdcSettings: K("settings", Ct),
      GdcOtherPortal: K("otherPortal", Ct),
      GdcTrailDown: K("trailingDown", Ct),
      GdcTrailRight: K("trailingRight", Ct),
      GdcDropdown: K("dropdownChevron", Ct),
      GdcProfile: K("profile", Ct),
      GdcFilterToggle: ({ size: e = 16, ...t }) =>
        c.default.createElement("svg", {
          width: e,
          height: e,
          viewBox: N1.vb,
          "aria-hidden": "true",
          ...t,
          dangerouslySetInnerHTML: { __html: N1.body },
        }),
      OrderHistoryOff: K("historyOff", ir),
      OrderHistoryOn: K("historyOn", ir),
      SettingJ: K("settingsOff", ir),
      SystemJ: K("systemOff", ir),
      ProfileJ: K("profileOff", ir),
      Search: K("search"),
      X: K("close"),
      Chevron: K("chevronDown"),
      Left: K("arrowLeft"),
      Right: K("arrowRight"),
      Up: K("chevronUp"),
      Down: K("chevronDown"),
      Clock: K("time"),
      Check: K("success", zs),
      Info: K("informative", zs),
      Alert: K("alert", zs),
      Download: K("download"),
      Table: K("table"),
      Exchange: K("fxRate"),
      Dash: Ra(c.default.createElement("path", { d: "M4 8h8" })),
      List: Ra(
        c.default.createElement(
          c.default.Fragment,
          null,
          c.default.createElement("path", { d: "M6 4h8M6 8h8M6 12h8" }),
          c.default.createElement("circle", { cx: "3", cy: "4", r: ".7" }),
          c.default.createElement("circle", { cx: "3", cy: "8", r: ".7" }),
          c.default.createElement("circle", { cx: "3", cy: "12", r: ".7" }),
        ),
      ),
      Wallet: Ra(
        c.default.createElement(
          c.default.Fragment,
          null,
          c.default.createElement("rect", {
            x: "2",
            y: "4",
            width: "12",
            height: "9",
            rx: "1.5",
          }),
          c.default.createElement("path", { d: "M10.5 8.5h1.5" }),
        ),
      ),
      Cog: Ra(
        c.default.createElement(
          c.default.Fragment,
          null,
          c.default.createElement("circle", { cx: "8", cy: "8", r: "2" }),
          c.default.createElement("path", {
            d: "M8 2v2M8 12v2M2 8h2M12 8h2M3.8 3.8l1.4 1.4M10.8 10.8l1.4 1.4M3.8 12.2l1.4-1.4M10.8 5.2l1.4-1.4",
          }),
        ),
      ),
      Ext: Ra(
        c.default.createElement(
          c.default.Fragment,
          null,
          c.default.createElement("path", { d: "M9 3h4v4M13 3L7 9" }),
          c.default.createElement("path", { d: "M11 9v4H3V5h4" }),
        ),
      ),
      Globe: K("language"),
      User: Ra(
        c.default.createElement(
          c.default.Fragment,
          null,
          c.default.createElement("circle", { cx: "8", cy: "6", r: "2.5" }),
          c.default.createElement("path", {
            d: "M3 14c.8-2.4 2.7-3.5 5-3.5s4.2 1.1 5 3.5",
          }),
        ),
      ),
      Menu: Ra(
        c.default.createElement("path", { d: "M3 5h10M3 8h10M3 11h10" }),
      ),
      Dbl: ({ dir: e = "l", size: t = 16 }) =>
        K(e === "l" ? "dblLeft" : "dblRight")({ size: t }),
    };
  function sr(e, t, a = !0) {
    (0, c.useEffect)(() => {
      if (!a) return;
      let r = (s) => {
          e.current && !e.current.contains(s.target) && t(s);
        },
        i = (s) => {
          s.key === "Escape" && t(s);
        };
      return (
        document.addEventListener("mousedown", r),
        document.addEventListener("keydown", i),
        () => {
          (document.removeEventListener("mousedown", r),
            document.removeEventListener("keydown", i));
        }
      );
    }, [e, t, a]);
  }
  function ce({ req: e, trk: t, children: a, inline: r, className: i = "" }) {
    let { overlay: s, openSpec: n } = M1(),
      o = s.spec || (s.assume && t && t.length),
      p = [].concat(e || []),
      u = [].concat(t || []);
    return c.default.createElement(
      "div",
      {
        className: `reg ${o ? "reg-on" : ""} ${r ? "reg-inline" : ""} ${i}`,
        "data-req": p.join(" "),
      },
      o &&
        c.default.createElement(
          "div",
          { className: "reg-tags" },
          s.spec &&
            p.length > 0 &&
            c.default.createElement(
              "button",
              {
                className: "reg-tag",
                onClick: (f) => {
                  (f.stopPropagation(), n({ req: p, trk: u }));
                },
              },
              p[0],
              p.length > 1 ? ` +${p.length - 1}` : "",
            ),
          s.assume &&
            u.length > 0 &&
            c.default.createElement(
              "button",
              {
                className: "reg-tag reg-assume",
                onClick: (f) => {
                  (f.stopPropagation(), n({ req: p, trk: u }));
                },
              },
              "A \xB7 ",
              u.join(" "),
            ),
        ),
      a,
    );
  }
  var Fe = ({ kind: e = "primary", children: t, className: a = "", ...r }) =>
      c.default.createElement(
        "button",
        { className: `btn btn-${e} ${a}`, ...r },
        t,
      ),
    vt = ({ w: e = "100%", h: t = 14, r: a = 6, style: r }) =>
      c.default.createElement("span", {
        className: "skel",
        style: { width: e, height: t, borderRadius: a, ...r },
      });
  function ru({ status: e }) {
    let t = {
        Settled: ["ok", M.Check],
        Unsettled: ["info", M.Info],
        Cancelled: ["warn", M.Alert],
      }[e] || ["info", M.Info],
      a = t[1];
    return c.default.createElement(
      "span",
      { className: `status status-${t[0]}` },
      c.default.createElement(
        "span",
        { className: "status-ic" },
        c.default.createElement(a, { size: 10, strokeWidth: 2.2 }),
      ),
      e,
    );
  }
  function Ws({
    kind: e = "optional",
    label: t,
    value: a,
    more: r,
    onClear: i,
    onClick: s,
    open: n,
    error: o,
    disabled: p,
    tbc: u,
    icon: f,
  }) {
    let m = a != null && a !== "",
      g = `chip chip-${e} ${m ? "chip-sel" : ""} ${n ? "chip-open" : ""} ${o ? "chip-error" : ""} ${p ? "chip-disabled" : ""}`,
      C = (b, w = "chip-ic") =>
        c.default.createElement("span", {
          className: w,
          "aria-hidden": "true",
          dangerouslySetInnerHTML: { __html: b },
        });
    return c.default.createElement(
      "div",
      { className: g },
      c.default.createElement(
        "button",
        {
          className: "chip-main",
          onClick: s,
          disabled: p,
          "aria-expanded": !!n,
        },
        e === "mandatory"
          ? c.default.createElement(
              c.default.Fragment,
              null,
              f && C(T1[f]),
              m
                ? c.default.createElement(
                    "span",
                    { className: "chip-tags" },
                    c.default.createElement(
                      "span",
                      { className: "chip-val" },
                      a,
                    ),
                    r &&
                      c.default.createElement(
                        "span",
                        { className: "chip-val chip-cnt" },
                        r,
                      ),
                  )
                : c.default.createElement(
                    "span",
                    { className: "chip-label chip-label-m" },
                    t,
                  ),
              C(n ? D1 : Hs, "chip-chev"),
            )
          : c.default.createElement(
              c.default.Fragment,
              null,
              m && i
                ? c.default.createElement("span", {
                    role: "button",
                    tabIndex: 0,
                    className: "chip-ic chip-clear",
                    "aria-label": `Clear ${t || "filter"}`,
                    onClick: (b) => {
                      (b.stopPropagation(), i());
                    },
                    onKeyDown: (b) => {
                      b.key === "Enter" && (b.stopPropagation(), i());
                    },
                    dangerouslySetInnerHTML: { __html: S1 },
                  })
                : C(T1.add),
              c.default.createElement("span", { className: "chip-label" }, t),
              m &&
                c.default.createElement("span", { className: "chip-val" }, a),
              m &&
                r &&
                c.default.createElement(
                  "span",
                  { className: "chip-val chip-cnt" },
                  r,
                ),
            ),
        u && c.default.createElement("span", { className: "chip-tbc" }, "TBC"),
      ),
    );
  }
  function Vs(e, t, a) {
    let [r, i] = (0, c.useState)("top-left");
    return (
      (0, c.useLayoutEffect)(() => {
        if (!t) {
          i("top-left");
          return;
        }
        let s = e.current,
          n = s && s.querySelector("[data-menu]");
        if (!n) return;
        n.setAttribute("data-dir", "top-left");
        let o = s.getBoundingClientRect(),
          p = n.getBoundingClientRect(),
          u = window.innerWidth,
          f = window.innerHeight,
          m = 8,
          g = o.left + p.width > u - m && o.right - p.width >= m,
          b = `${o.bottom + 8 + p.height > f - m && o.top - 8 - p.height >= m ? "bottom" : "top"}-${g ? "right" : "left"}`;
        (n.setAttribute("data-dir", b), i(b));
      }, [t, a]),
      r
    );
  }
  var iu = ({ on: e, mixed: t, disabled: a, error: r }) =>
      c.default.createElement(
        "span",
        {
          className: `cbx ${e || t ? "cbx-on" : ""} ${a ? "cbx-dis" : ""} ${r ? "cbx-err" : ""}`,
          "aria-hidden": "true",
        },
        (e || t) &&
          c.default.createElement(
            "svg",
            { width: "20", height: "20", viewBox: "0 0 20 20" },
            c.default.createElement("path", {
              d: t && !e ? Jc : qc,
              fillRule: "evenodd",
              clipRule: "evenodd",
            }),
          ),
      ),
    A1 = ({
      on: e,
      mixed: t,
      level: a = 1,
      icon: r,
      arrow: i,
      onArrow: s,
      onClick: n,
      children: o,
    }) =>
      c.default.createElement(
        "button",
        {
          type: "button",
          role: "checkbox",
          "aria-checked": t && !e ? "mixed" : !!e,
          className: `opt ${e ? "opt-on" : ""} ${a === 2 ? "opt-l2" : ""}`,
          onClick: n,
        },
        c.default.createElement(
          "span",
          { className: "opt-text" },
          i &&
            c.default.createElement("span", {
              className: "opt-arrow",
              role: "button",
              "aria-label": i === "down" ? "Collapse" : "Expand",
              onClick: (p) => {
                (p.stopPropagation(), s && s());
              },
              dangerouslySetInnerHTML: { __html: i === "down" ? Hs : Xc },
            }),
          r &&
            c.default.createElement("svg", {
              className: "opt-icon",
              width: "20",
              height: "20",
              viewBox: r.vb,
              "aria-hidden": "true",
              dangerouslySetInnerHTML: { __html: r.body },
            }),
          c.default.createElement("span", { className: "opt-label" }, o),
        ),
        c.default.createElement(
          "span",
          { className: "opt-holder" },
          c.default.createElement(iu, { on: e, mixed: t }),
        ),
      ),
    su = ({
      title: e,
      search: t,
      q: a,
      setQ: r,
      onSelectAll: i,
      dir: s,
      children: n,
    }) =>
      c.default.createElement(
        "div",
        { className: "menu", "data-menu": !0, "data-dir": s },
        c.default.createElement(
          "div",
          { className: "menu-head" },
          c.default.createElement("span", null, e),
        ),
        t &&
          c.default.createElement(
            "div",
            { className: "menu-search" },
            c.default.createElement(
              "label",
              { className: "menu-search-in" },
              c.default.createElement(M.Search, { size: 20 }),
              c.default.createElement("input", {
                autoFocus: !0,
                placeholder: "Search",
                value: a,
                onChange: (o) => r(o.target.value),
                "aria-label": `Search ${e}`,
              }),
            ),
          ),
        c.default.createElement("div", { className: "menu-group" }, n),
        c.default.createElement(
          "div",
          { className: "menu-foot" },
          c.default.createElement(
            "button",
            { type: "button", className: "menu-sel", onClick: i },
            c.default.createElement("span", {
              className: "menu-sel-ic",
              dangerouslySetInnerHTML: { __html: Qc },
            }),
            c.default.createElement("span", null, "Select all"),
          ),
        ),
      );
  function ka({
    label: e,
    allLabel: t,
    options: a,
    value: r,
    onChange: i,
    search: s = !1,
    error: n,
    kind: o = "optional",
    icon: p,
  }) {
    let [u, f] = (0, c.useState)(!1),
      [m, g] = (0, c.useState)([]),
      [C, b] = (0, c.useState)(""),
      w = (0, c.useRef)(null),
      T = (0, c.useCallback)(() => {
        (i(m), f(!1), b(""));
      }, [m, i]);
    sr(w, T, u);
    let h = Vs(w, u),
      d = (0, c.useMemo)(
        () => Object.fromEntries(a.map((x) => [x.value, x.label])),
        [a],
      ),
      y = C
        ? a.filter((x) => x.label.toLowerCase().includes(C.toLowerCase()))
        : a,
      v = m.length === a.length,
      F = r.length > 0 && r.length === a.length,
      k = r.length === 0 ? null : F ? "All" : d[r[0]],
      R = r.length > 1 && !F ? `+${r.length - 1}` : null;
    return c.default.createElement(
      "div",
      { className: "pop-wrap", ref: w },
      c.default.createElement(Ws, {
        kind: o,
        icon: p,
        label: o === "mandatory" ? t : e,
        value: k,
        more: R,
        open: u,
        error: n,
        onClick: () => {
          u ? T() : (g([]), f(!0));
        },
        onClear: r.length ? () => i([]) : null,
      }),
      u &&
        c.default.createElement(
          su,
          {
            dir: h,
            title: e,
            search: s,
            q: C,
            setQ: b,
            onSelectAll: () => g(v ? [] : a.map((x) => x.value)),
          },
          y.map((x) => {
            let P = m.includes(x.value);
            return c.default.createElement(
              A1,
              {
                key: x.value,
                on: P,
                icon: Gs[x.value],
                onClick: () =>
                  g(P ? m.filter((S) => S !== x.value) : [...m, x.value]),
              },
              x.label,
            );
          }),
          y.length === 0 &&
            c.default.createElement(
              "div",
              { className: "menu-empty" },
              "No matches",
            ),
        ),
    );
  }
  function nu({ label: e, allLabel: t, groups: a, value: r, onChange: i }) {
    let [s, n] = (0, c.useState)(!1),
      [o, p] = (0, c.useState)([]),
      [u, f] = (0, c.useState)(""),
      [m, g] = (0, c.useState)({}),
      C = (0, c.useRef)(null),
      b = (0, c.useCallback)(() => {
        (i(o), n(!1), f(""));
      }, [o, i]);
    sr(C, b, s);
    let w = Vs(C, s),
      T = a.flatMap((y) => y.items.map((v) => v.value)),
      h = T.length > 0 && T.every((y) => o.includes(y)),
      d = (y) => p(o.includes(y) ? o.filter((v) => v !== y) : [...o, y]);
    return c.default.createElement(
      "div",
      { className: "pop-wrap", ref: C },
      c.default.createElement(Ws, {
        kind: "optional",
        label: e,
        value: r.length ? r[0].split("|")[1] : null,
        more: r.length > 1 ? `+${r.length - 1}` : null,
        open: s,
        onClick: () => {
          s ? b() : (p([]), n(!0));
        },
        onClear: r.length ? () => i([]) : null,
      }),
      s &&
        c.default.createElement(
          su,
          {
            dir: w,
            title: e,
            search: !0,
            q: u,
            setQ: f,
            onSelectAll: () => p(h ? [] : T),
          },
          a.map((y) => {
            let v = u
              ? y.items.filter((R) =>
                  R.label.toLowerCase().includes(u.toLowerCase()),
                )
              : y.items;
            if (!v.length) return null;
            let F = y.items.filter((R) => o.includes(R.value)).length,
              k = !!m[y.key] && !u;
            return c.default.createElement(
              "div",
              { className: "opt-grouped", key: y.key },
              c.default.createElement(
                A1,
                {
                  on: F === y.items.length,
                  mixed: F > 0 && F < y.items.length,
                  arrow: k ? "right" : "down",
                  onArrow: () => g({ ...m, [y.key]: !m[y.key] }),
                  onClick: () =>
                    p(
                      F === y.items.length
                        ? o.filter((R) => !y.items.some((x) => x.value === R))
                        : Array.from(
                            new Set([...o, ...y.items.map((R) => R.value)]),
                          ),
                    ),
                },
                y.label,
              ),
              !k &&
                v.map((R) =>
                  c.default.createElement(
                    A1,
                    {
                      key: R.value,
                      level: 2,
                      on: o.includes(R.value),
                      onClick: () => d(R.value),
                    },
                    R.label,
                  ),
                ),
            );
          }),
        ),
    );
  }
  function ni({
    label: e,
    options: t,
    value: a,
    onChange: r,
    defaultValue: i,
    chip: s = !0,
    small: n,
    title: o,
  }) {
    let [p, u] = (0, c.useState)(!1),
      f = (0, c.useRef)(null);
    sr(f, () => u(!1), p);
    let m = Vs(f, p),
      g = o || (e ? e.replace(/:\s*$/, "") : "");
    return c.default.createElement(
      "div",
      { className: "pop-wrap", ref: f },
      s
        ? c.default.createElement(Ws, {
            label: e,
            value: i !== void 0 && a === i ? null : a,
            open: p,
            onClick: () => u(!p),
            onClear: i !== void 0 && a !== i ? () => r(i) : null,
          })
        : c.default.createElement(
            "button",
            {
              className: `inline-select ${n ? "is-small" : ""}`,
              onClick: () => u(!p),
              "aria-haspopup": "listbox",
              "aria-expanded": p,
            },
            e && c.default.createElement("span", { className: "is-label" }, e),
            c.default.createElement("span", { className: "is-val" }, a),
            c.default.createElement("span", {
              className: "is-chev",
              "aria-hidden": "true",
              dangerouslySetInnerHTML: { __html: p ? D1 : Hs },
            }),
          ),
      p &&
        c.default.createElement(
          "div",
          {
            className: "menu menu-single",
            role: "listbox",
            "data-menu": !0,
            "data-dir": m,
          },
          c.default.createElement(
            "div",
            { className: "menu-head" },
            c.default.createElement("span", null, g),
          ),
          c.default.createElement(
            "div",
            { className: "menu-group menu-group-single" },
            t.map((C) => {
              let b = C === a;
              return c.default.createElement(
                "button",
                {
                  key: C,
                  type: "button",
                  role: "option",
                  "aria-selected": b,
                  className: `opt ${b ? "opt-on opt-sel" : ""}`,
                  onClick: () => {
                    (r(C), u(!1));
                  },
                },
                c.default.createElement(
                  "span",
                  { className: "opt-text" },
                  c.default.createElement(
                    "span",
                    { className: "opt-label" },
                    C,
                  ),
                ),
                c.default.createElement(
                  "span",
                  { className: "opt-holder" },
                  b &&
                    c.default.createElement("span", {
                      className: "opt-tick",
                      dangerouslySetInnerHTML: { __html: eu },
                    }),
                ),
              );
            }),
          ),
        ),
    );
  }
  var lu = [
    ["today", "Today"],
    ["last24h", "Last 24 hours"],
    ["yesterday", "Yesterday"],
    ["last3", "Last 3 days"],
    ["last7", "Last 7 days"],
    ["custom", "Custom date range"],
  ];
  function ou(e, t) {
    let a = typeof t == "number" ? t : ne[t].min,
      r = Qe(Xe, a),
      i = r + ie - 1e3;
    return {
      today: [r, i],
      last24h: [Xe - ie, Xe],
      yesterday: [r - ie, r - 1e3],
      last3: [r - 2 * ie, i],
      last7: [r - 6 * ie, i],
    }[e];
  }
  function Ks(e, t) {
    if (e.key === "custom") return { start: e.start, end: e.end };
    let [a, r] = ou(e.key, t);
    return { start: a, end: r };
  }
  var u3 = (e) => lu.find((t) => t[0] === e)[1];
  function d3({ a: e, b: t, setA: a, setB: r, tz: i }) {
    let s = ne[i].min,
      n = ri(Xe, s),
      o = ri(Xe - pe.availMs, s),
      [p, u] = (0, c.useState)(() => {
        let k = (e || n).split("-");
        return { y: +k[0], m: +k[1] };
      }),
      f = new Date(Date.UTC(p.y, p.m - 1, 1)),
      m = f.getUTCDay(),
      g = new Date(Date.UTC(p.y, p.m, 0)).getUTCDate(),
      C = [];
    for (let k = 0; k < m; k++) C.push(null);
    for (let k = 1; k <= g; k++) C.push(k);
    let b = (k) =>
        `${p.y}-${String(p.m).padStart(2, "0")}-${String(k).padStart(2, "0")}`,
      w = Math.round(pe.queryMs / ie) - 1,
      T = (k, R) => Math.abs(Date.parse(k) - Date.parse(R)) / ie,
      h = (k) => k > n || k < o || (e && !t && T(k, e) > w),
      d = (k) => {
        h(k) || (!e || (e && t) ? (a(k), r(null)) : r(k));
      },
      y = e && t ? (e < t ? e : t) : e,
      v = e && t && e < t ? t : e,
      F = (k) => {
        let R = p.m + k,
          x = p.y;
        (R < 1 && ((R = 12), x--), R > 12 && ((R = 1), x++), u({ y: x, m: R }));
      };
    return c.default.createElement(
      "div",
      { className: "cal" },
      c.default.createElement(
        "div",
        { className: "cal-head" },
        c.default.createElement(
          "button",
          { onClick: () => F(-1), "aria-label": "Previous month" },
          c.default.createElement(M.Left, null),
        ),
        c.default.createElement(
          "strong",
          null,
          new Date(Date.UTC(p.y, p.m - 1, 1)).toLocaleString("en-US", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          }),
        ),
        c.default.createElement(
          "button",
          { onClick: () => F(1), "aria-label": "Next month" },
          c.default.createElement(M.Right, null),
        ),
      ),
      c.default.createElement(
        "div",
        { className: "cal-grid" },
        ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((k) =>
          c.default.createElement("span", { key: k, className: "cal-dow" }, k),
        ),
        C.map((k, R) => {
          if (!k) return c.default.createElement("span", { key: R });
          let x = b(k),
            P = y && v && x >= y && x <= v,
            S = x === y || x === v;
          return c.default.createElement(
            "button",
            {
              key: R,
              disabled: h(x),
              className: `cal-day ${P ? "cal-in" : ""} ${S ? "cal-edge" : ""} ${x === n ? "cal-today" : ""}`,
              onClick: () => d(x),
            },
            k,
          );
        }),
      ),
    );
  }
  function pu({ value: e, onChange: t, tz: a, error: r }) {
    let [i, s] = (0, c.useState)(!1),
      [n, o] = (0, c.useState)("quick"),
      [p, u] = (0, c.useState)(null),
      [f, m] = (0, c.useState)(null),
      [g, C] = (0, c.useState)("00:00"),
      [b, w] = (0, c.useState)("23:59"),
      T = (0, c.useRef)(null);
    sr(T, () => s(!1), i);
    let h = Vs(T, i, n),
      d = Ks(e, a),
      y =
        e.key === "custom"
          ? `${ar(d.start, ne[a].min)} to ${ar(d.end, ne[a].min)}`
          : u3(e.key),
      v = ne[a].min,
      F = pe.queryMs / ie,
      k = [];
    if (
      (va(g) || k.push("Enter a valid start time (HH:MM)"),
      va(b) || k.push("Enter a valid end time (HH:MM)"),
      p && f && va(g) && va(b))
    ) {
      let S = p < f ? p : f,
        G = p < f ? f : p;
      S === G && b <= g && k.push("End time must be after start time");
    }
    let R = p && f && k.length === 0,
      x = () => {
        let S = p < f ? p : f,
          G = p < f ? f : p;
        (t({ key: "custom", start: C1(S, g, v, 0), end: C1(G, b, v, 59) }),
          s(!1));
      };
    return c.default.createElement(
      "div",
      { className: "pop-wrap", ref: T },
      c.default.createElement(Ws, {
        kind: "mandatory",
        icon: "date",
        label: y,
        value: r || e.key === "today" ? null : y,
        open: i,
        error: r,
        onClick: () => {
          (s(!i),
            o("quick"),
            e.key === "custom"
              ? (u(ri(e.start, v)), m(ri(e.end, v)))
              : (u(null), m(null)));
        },
      }),
      i &&
        n === "quick" &&
        c.default.createElement(
          "div",
          { className: "popover popover-time", "data-menu": !0, "data-dir": h },
          c.default.createElement(
            "div",
            { className: "pop-title" },
            "Date & time",
          ),
          lu.map(([S, G]) => {
            let z = S === "custom" ? null : ou(S, a),
              H = z && z[1] - z[0] > pe.queryMs;
            return c.default.createElement(
              "button",
              {
                key: S,
                className: `pop-item pop-time ${e.key === S ? "pop-item-on" : ""}`,
                disabled: H,
                onClick: () => {
                  S === "custom" ? o("custom") : (t({ key: S }), s(!1));
                },
              },
              c.default.createElement(
                "span",
                null,
                c.default.createElement("span", { className: "pt-main" }, G),
                z &&
                  c.default.createElement(
                    "span",
                    { className: "pt-sub" },
                    Bs(z[0], v) === Bs(z[1], v)
                      ? Bs(z[0], v)
                      : `${Bs(z[0], v)} \u2013 ${Bs(z[1], v)}`,
                  ),
                H &&
                  c.default.createElement(
                    "span",
                    { className: "pt-sub warn-text" },
                    "Exceeds the ",
                    F,
                    "-day query limit (TRK-004)",
                  ),
              ),
              e.key === S && c.default.createElement("span", { className: "opt-tick", dangerouslySetInnerHTML: { __html: eu } }),
            );
          }),
        ),
      i &&
        n === "custom" &&
        c.default.createElement(
          "div",
          { className: "popover popover-cal", "data-menu": !0, "data-dir": h },
          c.default.createElement(
            "div",
            { className: "pop-title" },
            c.default.createElement(
              "button",
              {
                className: "icon-btn",
                onClick: () => o("quick"),
                "aria-label": "Back",
              },
              c.default.createElement(M.Left, null),
            ),
            "Custom date range",
          ),
          c.default.createElement(d3, { a: p, b: f, setA: u, setB: m, tz: a }),
          c.default.createElement(
            "div",
            { className: "time-row" },
            c.default.createElement(
              "label",
              null,
              "From",
              c.default.createElement(
                "span",
                { className: "date-mini" },
                p ? (f && f < p ? f : p) : "-",
              ),
              c.default.createElement("input", {
                value: g,
                onChange: (S) => C(S.target.value),
                className: va(g) ? "" : "bad",
              }),
              c.default.createElement("em", null, ":00"),
            ),
            c.default.createElement(
              "label",
              null,
              "To",
              c.default.createElement(
                "span",
                { className: "date-mini" },
                f ? (p && p > f ? p : f) : "-",
              ),
              c.default.createElement("input", {
                value: b,
                onChange: (S) => w(S.target.value),
                className: va(b) ? "" : "bad",
              }),
              c.default.createElement("em", null, ":59"),
            ),
          ),
          c.default.createElement(
            "div",
            { className: "hint" },
            "Pick a start date, then an end date within ",
            F,
            " days. Dates cannot be typed; only time can.",
          ),
          k.map((S) =>
            c.default.createElement(
              "div",
              { key: S, className: "field-error" },
              S,
            ),
          ),
          c.default.createElement(
            "div",
            { className: "pop-foot" },
            c.default.createElement(
              Fe,
              {
                kind: "ghost",
                onClick: () => {
                  (u(null), m(null), C("00:00"), w("23:59"));
                },
              },
              "Clear",
            ),
            c.default.createElement(Fe, { disabled: !R, onClick: x }, "Apply"),
          ),
        ),
    );
  }
  var au = ({ p: e }) =>
    F1[e]
      ? c.default.createElement("span", {
          className: "pfx",
          "aria-hidden": "true",
          dangerouslySetInnerHTML: { __html: F1[e] },
        })
      : c.default.createElement(
          "span",
          { className: "pfx pfx-ch", "aria-hidden": "true" },
          e,
        );
  function cu({
    fields: e,
    tags: t,
    onTags: a,
    condition: r,
    onCondition: i,
    prefix: s,
    onPrefix: n,
    placeholder: o,
    max: p = pe.maxTags,
    id: u,
  }) {
    let [f, m] = (0, c.useState)(!1),
      [g, C] = (0, c.useState)(""),
      [b, w] = (0, c.useState)(null),
      [T, h] = (0, c.useState)(null),
      [d, y] = (0, c.useState)(""),
      [v, F] = (0, c.useState)(null),
      [k, R] = (0, c.useState)(!1),
      x = (0, c.useRef)(null),
      P = (0, c.useRef)(null),
      S = (0, c.useRef)(null);
    sr(S, () => R(!1), k);
    let G = Object.fromEntries(e.map((B) => [B.key, B])),
      z = t.length >= p,
      H = e.some((B) => B.key === "playerName"),
      I = H && (b === "playerName" || t.some((B) => B.field === "playerName"));
    (0, c.useEffect)(() => {
      !I && s && n && n(!1);
    }, [I, s]);
    let Ee = (0, c.useCallback)(
        (B, W) => {
          let ue = B.trim();
          if (
            !ue ||
            t.length >= p ||
            t.some(
              (Ce) =>
                Ce.field === W && Ce.value.toLowerCase() === ue.toLowerCase(),
            )
          )
            return t;
          let Ie = [...t, { field: W, value: ue }];
          return (a(Ie), Ie);
        },
        [t, p, a],
      ),
      et = (0, c.useCallback)(() => {
        (g.trim() && (Ee(g, b), C(""), w(null)),
          m(!1),
          h(null),
          F(null),
          y(""));
      }, [g, b, Ee]);
    (sr(x, et, f),
      (0, c.useEffect)(() => {
        f && P.current && P.current.focus();
      }, [f]));
    let Xt = (B) => {
        (B.key === "playerName" && n && n(!0),
          w(B.key),
          F(null),
          y(""),
          h(null),
          P.current && P.current.focus());
      },
      wa = (B) => {
        if (z) return;
        let W = B.target.value;
        if ((y(""), g === "" && W.length === 1 && "$@#&!~".includes(W))) {
          let ue = e.filter((Ie) => Ie.prefix === W);
          ue.length === 1 ? Xt(ue[0]) : ue.length > 1 && F(W);
          return;
        }
        if (
          (/[$@#&!~]/.test(W) &&
            (y(
              "The characters $, @, #, &, ! and ~ are not supported in keywords. [copy TBC]",
            ),
            (W = W.replace(/[$@#&!~]/g, ""))),
          b === "bettingIp" &&
            /[^0-9a-fA-F.:\s]/.test(W) &&
            (y(
              "Betting IP accepts digits, \u201C.\u201D, \u201C:\u201D and letters a-f only. [copy TBC]",
            ),
            (W = W.replace(/[^0-9a-fA-F.:\s]/g, ""))),
          /\s/.test(W))
        ) {
          let ue = W.split(/\s+/),
            Ie = ue.pop(),
            Ce = t;
          (ue.filter(Boolean).forEach((Rt) => {
            Ce.length < p &&
              !Ce.some(
                (xa) =>
                  xa.field === b && xa.value.toLowerCase() === Rt.toLowerCase(),
              ) &&
              (Ce = [...Ce, { field: b, value: Rt }]);
          }),
            Ce !== t && a(Ce),
            ue.filter(Boolean).length && w(null),
            (W = Ie),
            Ce.length >= p &&
              y(
                `Maximum ${p} keywords reached. Remove a keyword to add more.`,
              ));
        }
        C(W);
      },
      ea = (B) => {
        if (B.key === "Enter") {
          (B.preventDefault(), et());
          return;
        }
        if (B.key === " ") {
          g.trim() && (B.preventDefault(), Ee(g, b), C(""), w(null));
          return;
        }
        if (B.key === "Backspace" || B.key === "Delete") {
          if (T !== null) {
            (B.preventDefault(), a(t.filter((W, ue) => ue !== T)), h(null));
            return;
          }
          B.key === "Backspace" &&
            g === "" &&
            (B.preventDefault(), b ? w(null) : t.length && h(t.length - 1));
          return;
        }
        (B.key === "ArrowLeft" &&
          g === "" &&
          t.length &&
          (B.preventDefault(),
          h(T === null ? t.length - 1 : Math.max(0, T - 1))),
          B.key === "ArrowRight" &&
            T !== null &&
            (B.preventDefault(), h(T + 1 < t.length ? T + 1 : null)));
      },
      lr = ({ t: B, i: W, clip: ue }) => {
        let Ie = G[B.field];
        return c.default.createElement(
          "span",
          {
            className: `tag ${T === W ? "tag-sel" : ""} ${ue ? "tag-clip" : ""}`,
            onClick: (Ce) => {
              (Ce.stopPropagation(), h(W), m(!0));
            },
            title: Ie ? `${Ie.label}: ${B.value}` : B.value,
          },
          Ie
            ? c.default.createElement(au, { p: Ie.prefix })
            : c.default.createElement(
                "span",
                { className: "pfx pfx-search", "aria-hidden": "true" },
                c.default.createElement(M.Search, { size: 20 }),
              ),
          c.default.createElement("span", { className: "tag-txt" }, B.value),
          !ue &&
            c.default.createElement(
              "button",
              {
                className: "tag-x",
                "aria-label": `Remove ${B.value}`,
                onClick: (Ce) => {
                  (Ce.stopPropagation(),
                    a(t.filter((Rt, xa) => xa !== W)),
                    h(null));
                },
              },
              c.default.createElement(M.X, { size: 11 }),
            ),
        );
      };
    return c.default.createElement(
      "div",
      { className: "search", ref: x, "data-search": u },
      !f &&
        c.default.createElement(
          "div",
          {
            className: "search-bar",
            onClick: () => m(!0),
            role: "button",
            tabIndex: 0,
            onKeyDown: (B) => {
              B.key === "Enter" && m(!0);
            },
          },
          t.length === 0
            ? c.default.createElement(
                c.default.Fragment,
                null,
                c.default.createElement(M.Search, { size: 20 }),
                c.default.createElement(
                  "span",
                  { className: "placeholder" },
                  o,
                ),
              )
            : c.default.createElement(
                c.default.Fragment,
                null,
                c.default.createElement(
                  "span",
                  { className: "bar-cond" },
                  "Match ",
                  r,
                  ":",
                ),
                c.default.createElement(
                  "span",
                  { className: "bar-chips" },
                  t
                    .slice(0, 2)
                    .map((B, W) =>
                      c.default.createElement(lr, {
                        key: W,
                        t: B,
                        i: W,
                        clip: !0,
                      }),
                    ),
                  t.length > 2 &&
                    c.default.createElement(
                      "span",
                      { className: "tag-more" },
                      "+",
                      t.length - 2,
                    ),
                ),
                c.default.createElement("button", {
                  className: "bar-clear",
                  "aria-label": "Clear all keywords",
                  onClick: (B) => {
                    (B.stopPropagation(), a([]));
                  },
                  dangerouslySetInnerHTML: { __html: S1 },
                }),
              ),
        ),
      f &&
        c.default.createElement(
          "div",
          { className: "search-panel" },
          c.default.createElement(
            "div",
            { className: "sp-content" },
            c.default.createElement(
              "div",
              { className: "sp-kw" },
              c.default.createElement(
                "div",
                { className: "sp-inputs" },
                c.default.createElement(
                  "div",
                  { className: "sp-cond-wrap", ref: S },
                  c.default.createElement(
                    "button",
                    {
                      className: "sp-cond",
                      onClick: () => R(!k),
                      "aria-haspopup": "listbox",
                      "aria-expanded": k,
                    },
                    c.default.createElement(
                      "span",
                      { className: "sp-cond-label" },
                      "Condition:",
                    ),
                    c.default.createElement(
                      "span",
                      { className: "sp-cond-val" },
                      "Match ",
                      r,
                    ),
                    c.default.createElement(M.GdcDropdown, { size: 16 }),
                  ),
                  k &&
                    c.default.createElement(
                      "div",
                      { className: "popover popover-narrow sp-cond-pop" },
                      ["ANY", "ALL"].map((B) =>
                        c.default.createElement(
                          "button",
                          {
                            key: B,
                            className: `pop-item ${B === r ? "pop-item-on" : ""}`,
                            onClick: () => {
                              (i(B), R(!1), P.current && P.current.focus());
                            },
                          },
                          c.default.createElement("span", null, "Match ", B),
                          B === r &&
                            c.default.createElement("span", { className: "opt-tick", dangerouslySetInnerHTML: { __html: eu } }),
                        ),
                      ),
                    ),
                ),
                c.default.createElement(
                  "div",
                  {
                    className: "sp-chips",
                    onClick: () => P.current && P.current.focus(),
                  },
                  t.map((B, W) =>
                    c.default.createElement(lr, { key: W, t: B, i: W }),
                  ),
                  b &&
                    c.default.createElement(
                      "span",
                      { className: "active-prefix-char" },
                      G[b].prefix,
                    ),
                  c.default.createElement("input", {
                    ref: P,
                    value: g,
                    onChange: wa,
                    onKeyDown: ea,
                    placeholder: t.length || b ? "" : o,
                    "aria-label": "Search keywords",
                  }),
                ),
              ),
              c.default.createElement(
                "button",
                {
                  className: "sp-clear",
                  onClick: () => {
                    (a([]),
                      w(null),
                      C(""),
                      y(""),
                      h(null),
                      P.current && P.current.focus());
                  },
                },
                "Clear",
              ),
            ),
            v &&
              c.default.createElement(
                "div",
                { className: "picker" },
                e
                  .filter((B) => B.prefix === v)
                  .map((B) =>
                    c.default.createElement(
                      "button",
                      { key: B.key, onClick: () => Xt(B) },
                      B.prefix,
                      " ",
                      B.label,
                    ),
                  ),
              ),
            d &&
              c.default.createElement(
                "div",
                { className: z ? "info-msg" : "field-error" },
                d,
              ),
            c.default.createElement(
              "div",
              { className: "sp-type" },
              c.default.createElement(
                "div",
                { className: "sp-btns" },
                e.map((B) =>
                  c.default.createElement(
                    "button",
                    { key: B.key, className: "sp-btn", onClick: () => Xt(B) },
                    c.default.createElement(au, { p: B.prefix }),
                    c.default.createElement("span", null, B.label),
                  ),
                ),
              ),
              H &&
                c.default.createElement(
                  "button",
                  {
                    type: "button",
                    role: "checkbox",
                    "aria-checked": I && !!s,
                    disabled: !I,
                    className: `sp-prefix ${I ? "" : "sp-prefix-off"}`,
                    onClick: () => {
                      (n && n(!s), P.current && P.current.focus());
                    },
                    title: I
                      ? "Match Player name from the start of the name"
                      : "Available once a Player name tag exists",
                  },
                  c.default.createElement(
                    "span",
                    { className: "sp-prefix-label" },
                    "Player name prefix search",
                  ),
                  c.default.createElement(iu, { on: !I || !!s, disabled: !I }),
                ),
            ),
          ),
          c.default.createElement(
            "div",
            { className: "search-hint" },
            z
              ? c.default.createElement(
                  "span",
                  { className: "hint-row hint-row-6" },
                  c.default.createElement(
                    "span",
                    { className: "hint-ic" },
                    c.default.createElement(M.Info, { size: 20 }),
                  ),
                  c.default.createElement(
                    "span",
                    null,
                    "Maximum keyword limit reached for this query",
                  ),
                )
              : g.trim()
                ? c.default.createElement(
                    "span",
                    { className: "hint-row hint-row-4" },
                    c.default.createElement("span", null, "Press"),
                    c.default.createElement("b", { className: "kc" }, "Space"),
                    c.default.createElement(
                      "span",
                      null,
                      "to add another keyword, or",
                    ),
                    c.default.createElement("b", { className: "kc" }, "Enter"),
                    c.default.createElement("span", null, "to apply search."),
                  )
                : c.default.createElement(
                    "span",
                    { className: "hint-row hint-row-6" },
                    c.default.createElement(
                      "span",
                      null,
                      "Start with a prefix, e.g.",
                    ),
                    c.default.createElement(
                      "span",
                      { className: "kc-group" },
                      c.default.createElement(
                        "b",
                        { className: "kc kc-at" },
                        "@",
                      ),
                      ",",
                    ),
                    c.default.createElement(
                      "span",
                      null,
                      "to search one type.",
                    ),
                  ),
          ),
        ),
    );
  }
  var sortDownSvg = "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path transform=\"translate(6.875 2.708)\" d=\"M 3.125 14.583 C 3.103 14.583 3.082 14.582 3.061 14.58 L 3.031 14.578 C 2.815 14.556 2.629 14.461 2.506 14.386 C 2.347 14.291 2.19 14.166 2.043 14.036 C 1.747 13.775 1.434 13.439 1.156 13.118 C 0.876 12.795 0.617 12.473 0.43 12.234 C 0.337 12.114 0.26 12.013 0.207 11.943 C 0.18 11.907 0.159 11.879 0.145 11.86 C 0.138 11.85 0.132 11.843 0.128 11.838 C 0.126 11.835 0.125 11.833 0.124 11.832 L 0.086 11.776 C -0.075 11.503 -0.006 11.147 0.255 10.955 C 0.533 10.751 0.923 10.81 1.128 11.088 L 1.129 11.089 C 1.129 11.089 1.131 11.092 1.133 11.094 C 1.136 11.098 1.14 11.105 1.147 11.113 C 1.159 11.131 1.18 11.156 1.204 11.189 C 1.254 11.255 1.327 11.351 1.416 11.465 C 1.595 11.694 1.838 11.997 2.1 12.298 C 2.233 12.452 2.368 12.603 2.5 12.74 L 2.5 0.625 C 2.5 0.28 2.78 -0 3.125 0 C 3.47 0 3.75 0.28 3.75 0.625 L 3.75 12.739 C 3.881 12.602 4.017 12.452 4.15 12.298 C 4.412 11.997 4.655 11.694 4.834 11.465 C 4.923 11.351 4.996 11.255 5.045 11.189 C 5.07 11.156 5.09 11.131 5.103 11.113 C 5.11 11.105 5.114 11.098 5.117 11.094 C 5.119 11.092 5.121 11.089 5.121 11.089 L 5.122 11.088 C 5.327 10.81 5.717 10.751 5.995 10.955 C 6.273 11.16 6.332 11.551 6.128 11.829 L 6.126 11.831 C 6.125 11.832 6.124 11.835 6.122 11.838 C 6.118 11.843 6.112 11.85 6.105 11.86 C 6.091 11.879 6.07 11.907 6.043 11.943 C 5.99 12.013 5.913 12.113 5.819 12.233 C 5.632 12.473 5.375 12.795 5.094 13.118 C 4.816 13.439 4.503 13.775 4.207 14.036 C 4.06 14.166 3.902 14.291 3.744 14.386 C 3.615 14.464 3.418 14.564 3.189 14.58 C 3.168 14.582 3.147 14.583 3.125 14.583 Z\" fill=\"currentColor\"/></g></svg>",
    sortUpSvg = "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"rotate(180 10 10)\"><path transform=\"translate(6.875 2.708)\" d=\"M 3.125 14.583 C 3.103 14.583 3.082 14.582 3.061 14.58 L 3.031 14.578 C 2.815 14.556 2.629 14.461 2.506 14.386 C 2.347 14.291 2.19 14.166 2.043 14.036 C 1.747 13.775 1.434 13.439 1.156 13.118 C 0.876 12.795 0.617 12.473 0.43 12.234 C 0.337 12.114 0.26 12.013 0.207 11.943 C 0.18 11.907 0.159 11.879 0.145 11.86 C 0.138 11.85 0.132 11.843 0.128 11.838 C 0.126 11.835 0.125 11.833 0.124 11.832 L 0.086 11.776 C -0.075 11.503 -0.006 11.147 0.255 10.955 C 0.533 10.751 0.923 10.81 1.128 11.088 L 1.129 11.089 C 1.129 11.089 1.131 11.092 1.133 11.094 C 1.136 11.098 1.14 11.105 1.147 11.113 C 1.159 11.131 1.18 11.156 1.204 11.189 C 1.254 11.255 1.327 11.351 1.416 11.465 C 1.595 11.694 1.838 11.997 2.1 12.298 C 2.233 12.452 2.368 12.603 2.5 12.74 L 2.5 0.625 C 2.5 0.28 2.78 -0 3.125 0 C 3.47 0 3.75 0.28 3.75 0.625 L 3.75 12.739 C 3.881 12.602 4.017 12.452 4.15 12.298 C 4.412 11.997 4.655 11.694 4.834 11.465 C 4.923 11.351 4.996 11.255 5.045 11.189 C 5.07 11.156 5.09 11.131 5.103 11.113 C 5.11 11.105 5.114 11.098 5.117 11.094 C 5.119 11.092 5.121 11.089 5.121 11.089 L 5.122 11.088 C 5.327 10.81 5.717 10.751 5.995 10.955 C 6.273 11.16 6.332 11.551 6.128 11.829 L 6.126 11.831 C 6.125 11.832 6.124 11.835 6.122 11.838 C 6.118 11.843 6.112 11.85 6.105 11.86 C 6.091 11.879 6.07 11.907 6.043 11.943 C 5.99 12.013 5.913 12.113 5.819 12.233 C 5.632 12.473 5.375 12.795 5.094 13.118 C 4.816 13.439 4.503 13.775 4.207 14.036 C 4.06 14.166 3.902 14.291 3.744 14.386 C 3.615 14.464 3.418 14.564 3.189 14.58 C 3.168 14.582 3.147 14.583 3.125 14.583 Z\" fill=\"currentColor\"/></g></svg>";
  function O1({
    columns: e,
    rows: t,
    rowKey: a,
    sort: r,
    onSort: i,
    loading: s,
    skeletonRows: n = 8,
  }) {
    let o = e.map((R) => {
        if (R.width) return R.width;
        let x = Math.max(
          R.label.length,
          ...t.map((P) => (R.measure ? R.measure(P) : 10)),
        );
        return Math.min(R.max, Math.max(R.min, Math.round(x * 8.2 + 34)));
      }),
      p = 0,
      u = e.map((R, x) => {
        if (!R.frozen) return null;
        let P = p;
        return ((p += o[x]), P);
      }),
      f = e.reduce((R, x, P) => (x.frozen ? P : R), -1),
      m = (R) => (e[R].frozen ? `sticky ${R === f ? "sticky-last" : ""}` : ""),
      g = e.map((R) => !R.width && R.min != null),
      C = g.filter(Boolean).length,
      b = o.reduce((R, x, P) => R + (g[P] ? 0 : x), 0),
      w = b + e.reduce((R, x, P) => R + (g[P] ? x.min : 0), 0),
      T = b + e.reduce((R, x, P) => R + (g[P] ? x.max : 0), 0),
      [h, d] = (0, c.useState)(0),
      y = (0, c.useRef)(null);
    (0, c.useLayoutEffect)(() => {
      let R = y.current;
      if (!R) return;
      let x = new ResizeObserver(() => d(R.clientWidth));
      return (x.observe(R), d(R.clientWidth), () => x.disconnect());
    }, []);
    let v = C ? Math.max(0, Math.floor((h - w) / C)) : 0,
      F = o.map((R, x) => (g[x] ? Math.min(e[x].max, e[x].min + v) : R)),
      k = Math.max(w, Math.min(T, h || w));
    return c.default.createElement(
      "div",
      { className: "tbl-scroll", ref: y },
      c.default.createElement(
        "table",
        { className: "tbl", style: { width: k, minWidth: w } },
        c.default.createElement(
          "colgroup",
          null,
          F.map((R, x) =>
            c.default.createElement("col", { key: x, style: { width: R } }),
          ),
        ),
        c.default.createElement(
          "thead",
          null,
          c.default.createElement(
            "tr",
            null,
            e.map((R, x) => {
              let P = r && r.key === R.key;
              return c.default.createElement(
                "th",
                {
                  key: R.key,
                  className: `${m(x)} ${R.align === "right" ? "r" : ""} ${R.sortable ? "sortable" : ""} ${P ? "sorted" : ""}`,
                  style: R.frozen ? { left: u[x] } : void 0,
                  onClick: R.sortable && i && !s ? () => i(R.key) : void 0,
                  "aria-sort": P
                    ? r.dir === "asc"
                      ? "ascending"
                      : "descending"
                    : void 0,
                },
                c.default.createElement(
                  "div",
                  { className: "th-in" },
                  c.default.createElement(
                    "div",
                    { className: "th-text" },
                    c.default.createElement(
                      "div",
                      { className: "th-main" },
                      R.label,
                      R.chip &&
                        c.default.createElement(
                          "span",
                          { className: "th-chip" },
                          R.chip,
                        ),
                    ),
                    R.sub &&
                      (R.subSort
                        ? c.default.createElement(
                            "button",
                            {
                              className: `th-sub th-sub-btn ${r && r.key === R.subSort ? "sorted" : ""}`,
                              onClick: (S) => {
                                (S.stopPropagation(), i && !s && i(R.subSort));
                              },
                            },
                            R.sub,
                            r &&
                              r.key === R.subSort &&
                              (r.dir === "asc"
                                ? c.default.createElement(M.Up, { size: 11 })
                                : c.default.createElement(M.Down, {
                                    size: 11,
                                  })),
                          )
                        : c.default.createElement(
                            "div",
                            { className: "th-sub" },
                            R.sub,
                          )),
                  ),
                  R.sortable &&
                    c.default.createElement(
                      "span",
                      { className: "sort-ic" },
                      c.default.createElement("span", {
                        className: "sort-glyph",
                        dangerouslySetInnerHTML: {
                          __html: (P ? r.dir === "asc" : !0) ? sortUpSvg : sortDownSvg,
                        },
                      }),
                    ),
                ),
              );
            }),
          ),
        ),
        c.default.createElement(
          "tbody",
          null,
          s
            ? Array.from({ length: n }).map((R, x) =>
                c.default.createElement(
                  "tr",
                  { key: x },
                  e.map((P, S) =>
                    c.default.createElement(
                      "td",
                      {
                        key: P.key,
                        className: m(S),
                        style: P.frozen ? { left: u[S] } : void 0,
                      },
                      c.default.createElement(vt, {
                        w: P.align === "right" ? "70%" : "80%",
                      }),
                      c.default.createElement(vt, {
                        w: "45%",
                        h: 10,
                        style: { marginTop: 8 },
                      }),
                    ),
                  ),
                ),
              )
            : t.map((R, x) =>
                c.default.createElement(
                  "tr",
                  { key: a(R, x), className: x % 2 ? "odd" : "" },
                  e.map((P, S) =>
                    c.default.createElement(
                      "td",
                      {
                        key: P.key,
                        className: `${m(S)} ${P.align === "right" ? "r" : ""}`,
                        style: P.frozen ? { left: u[S] } : void 0,
                      },
                      P.cell(R),
                    ),
                  ),
                ),
              ),
        ),
      ),
    );
  }
  function li({
    title: e,
    onClose: t,
    children: a,
    wide: r,
    footer: i = !0,
    large: s,
  }) {
    return (
      (0, c.useEffect)(() => {
        let n = (o) => {
          o.key === "Escape" && t();
        };
        return (
          document.addEventListener("keydown", n),
          () => document.removeEventListener("keydown", n)
        );
      }, [t]),
      s
        ? c.default.createElement(
            "div",
            {
              className: "overlay overlay-lg",
              onMouseDown: (n) => {
                n.target === n.currentTarget && t();
              },
            },
            c.default.createElement(
              "div",
              { className: "dlg-lg", role: "dialog", "aria-label": e },
              c.default.createElement(
                "div",
                { className: "dlg-lg-head" },
                c.default.createElement("h2", null, e),
                c.default.createElement(
                  "button",
                  {
                    className: "icon-btn dlg-lg-close",
                    onClick: t,
                    "aria-label": "Close",
                  },
                  c.default.createElement(M.X, { size: 24 }),
                ),
              ),
              c.default.createElement("div", { className: "dlg-lg-body" }, a),
            ),
          )
        : c.default.createElement(
            "div",
            {
              className: "overlay",
              onMouseDown: (n) => {
                n.target === n.currentTarget && t();
              },
            },
            c.default.createElement(
              "div",
              {
                className: `dialog ${r ? "dialog-wide" : ""}`,
                role: "dialog",
                "aria-label": e,
              },
              c.default.createElement(
                "div",
                { className: "dialog-head" },
                c.default.createElement("h2", null, e),
                c.default.createElement(
                  "button",
                  { className: "icon-btn", onClick: t, "aria-label": "Close" },
                  c.default.createElement(M.X, { size: 18 }),
                ),
              ),
              c.default.createElement("div", { className: "dialog-body" }, a),
              i &&
                c.default.createElement(
                  "div",
                  { className: "dialog-foot" },
                  c.default.createElement(Fe, { onClick: t }, "Done"),
                ),
            ),
          )
    );
  }
  function uu({ page: e, pages: t, onPage: a }) {
    let [r, i] = (0, c.useState)(!1),
      [s, n] = (0, c.useState)(String(e));
    if (
      ((0, c.useEffect)(() => n(String(e)), [e]),
      (0, c.useEffect)(() => {
        let p = window.scrollY,
          u = () => {
            let f = window.scrollY;
            (window.innerHeight + f >=
              document.documentElement.scrollHeight - 4 || f < p - 2
              ? i(!1)
              : f > p + 6 && i(!0),
              (p = f));
          };
        return (
          window.addEventListener("scroll", u, { passive: !0 }),
          () => window.removeEventListener("scroll", u)
        );
      }, []),
      t <= 1)
    )
      return null;
    let o = (p) => a(Math.min(t, Math.max(1, p)));
    return c.default.createElement(
      "div",
      {
        className: `pager ${r ? "pager-hidden" : ""}`,
        role: "navigation",
        "aria-label": "Pagination",
      },
      c.default.createElement(
        "button",
        { disabled: e === 1, onClick: () => o(1), "aria-label": "First page" },
        c.default.createElement(M.Dbl, { dir: "l" }),
      ),
      c.default.createElement(
        "button",
        {
          disabled: e === 1,
          onClick: () => o(e - 1),
          "aria-label": "Previous page",
        },
        c.default.createElement(M.Left, null),
      ),
      c.default.createElement("input", {
        value: s,
        onChange: (p) => n(p.target.value.replace(/\D/g, "")),
        onKeyDown: (p) => {
          p.key === "Enter" && o(parseInt(s || "1", 10));
        },
        onBlur: () => n(String(e)),
        "aria-label": "Current page",
      }),
      c.default.createElement(
        "span",
        { className: "pager-of" },
        "of ",
        t.toLocaleString("en-US"),
      ),
      c.default.createElement(
        "button",
        {
          disabled: e === t,
          onClick: () => o(e + 1),
          "aria-label": "Next page",
        },
        c.default.createElement(M.Right, null),
      ),
      c.default.createElement(
        "button",
        { disabled: e === t, onClick: () => o(t), "aria-label": "Last page" },
        c.default.createElement(M.Dbl, { dir: "r" }),
      ),
    );
  }
  function du({ toast: e, onClose: t }) {
    return (
      (0, c.useEffect)(() => {
        if (!e) return;
        let a = setTimeout(t, 4500);
        return () => clearTimeout(a);
      }, [e, t]),
      e
        ? c.default.createElement(
            "div",
            { className: `toast toast-${e.kind || "info"}` },
            c.default.createElement(M.Info, { size: 16 }),
            " ",
            c.default.createElement("span", null, e.text),
            c.default.createElement(
              "button",
              { className: "icon-btn", onClick: t, "aria-label": "Dismiss" },
              c.default.createElement(M.X, { size: 14 }),
            ),
          )
        : null
    );
  }
  var hu = (e) => {
      let t = ga.find((a) => a.title.startsWith(e));
      return t ? t.id : null;
    },
    Ke = (...e) => e.map(hu).filter(Boolean),
    yu = h1.requirements,
    f3 = (e) => yu.filter((t) => t.id === e || t.id.startsWith(e + "."));
  var Us = () => ({
      pids: [],
      time: { key: "today" },
      categories: [],
      gameTypes: [],
      devices: [],
      currencies: [],
      statuses: [],
      yoplay: "All",
      prodStat: null,
      slotTypes: [],
      tags: [],
      condition: "ANY",
    }),
    gu = (e) => ({
      draft: Us(),
      phase: "pristine",
      result: null,
      error: null,
      reqId: 0,
      query: { applied: null, sort: null, page: 1, displayAs: e },
      dlg: { game: null, exchange: !1, grand: !1 },
    });
  function m3(e, t) {
    switch (t.type) {
      case "DRAFT":
        return { ...e, draft: { ...e.draft, ...t.patch } };
      case "FULL_RESET":
        return { ...gu(t.displayAs) };
      case "LOAD_START":
        return {
          ...e,
          phase: "loading",
          reqId: t.id,
          error: null,
          query: {
            applied: t.applied,
            sort: t.sort,
            page: t.page,
            displayAs: t.displayAs,
          },
        };
      case "LOAD_OK":
        return t.id !== e.reqId
          ? e
          : {
              ...e,
              phase: t.result.meta.total ? "results" : "empty",
              result: t.result,
            };
      case "LOAD_ERR":
        return t.id !== e.reqId ? e : { ...e, phase: "error", error: t.error };
      case "DLG":
        return { ...e, dlg: { ...e.dlg, ...t.patch } };
      default:
        return e;
    }
  }
  var h3 = (e) => {
    let t = rr(e),
      a = e.length === 0;
    return [
      ...(a || t === "A"
        ? [{ key: "orderId", label: "Order ID", prefix: "$" }]
        : []),
      { key: "playerName", label: "Player name", prefix: "@" },
      ...(a || t === "A"
        ? [
            { key: "roundId", label: "Round ID", prefix: "#" },
            { key: "bettingIp", label: "Betting IP", prefix: "!" },
          ]
        : []),
      ...(a || e.includes("Slots")
        ? [{ key: "mainBillNo", label: "Main bill no.", prefix: "&" }]
        : []),
      ...(a || e.includes("Fish Hunter") || e.includes("Ocean Hunter")
        ? [{ key: "sceneId", label: "Scene ID", prefix: "~" }]
        : []),
    ];
  };
  function y3(e, t) {
    let a = [],
      r = Ks(e.time, t);
    return (
      r.end - r.start > pe.queryMs &&
        a.push({
          field: "time",
          msg: `Date & time: the selected period exceeds the maximum range of ${pe.queryMs / ie} days. Choose a shorter period. [copy TBC]`,
        }),
      r.end < r.start &&
        a.push({
          field: "time",
          msg: "Date & time: end time must be after start time. [copy TBC]",
        }),
      r.end > Qe(Xe, ne[t].min) + ie &&
        a.push({
          field: "time",
          msg: "Date & time: end date must not exceed today. [copy TBC]",
        }),
      a
    );
  }
  var g3 = (e) => {
    let t = e.applied;
    return {
      pids: t.pids,
      categories: t.categories,
      gameTypes: t.gameTypes,
      devices: t.devices,
      currencies: t.currencies,
      statuses: t.statuses,
      slotTypes: t.slotTypes,
      yoplay: t.yoplay,
      time: t.timeResolved,
      tags: t.tags,
      condition: t.condition,
      prefix: t.prefix,
      sort: e.sort,
      page: e.page,
      displayAs: e.displayAs,
    };
  };
  function js({ v: e, ccy: t, prefs: a }) {
    let r = Dc(e, { decimals: a.decimals, neg: a.neg }),
      i = e < 0 && a.negColour;
    return l.default.createElement(
      "span",
      { className: "money" },
      l.default.createElement(
        "span",
        { className: `num ${i ? "neg" : ""}` },
        r,
      ),
      t &&
        e !== 0 &&
        e != null &&
        l.default.createElement("span", { className: "ccy" }, t),
    );
  }
  var Cu = l.default.createElement(
      "svg",
      { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none" },
      l.default.createElement(
        "g",
        { transform: "translate(0.8335 0.834)", fill: "#505258" },
        l.default.createElement("path", {
          d: "M7.8333 3.8333C7.8333 4.2015 7.5349 4.5 7.1667 4.5C6.7985 4.5 6.5 4.2015 6.5 3.8333C6.5 3.4651 6.7985 3.1667 7.1667 3.1667C7.5349 3.1667 7.8333 3.4651 7.8333 3.8333Z",
        }),
        l.default.createElement("path", {
          fillRule: "nonzero",
          d: "M13.3333 7.1667C13.3333 3.7609 10.5724 1 7.1667 1C3.7609 1 1 3.7609 1 7.1667C1 10.5724 3.7609 13.3333 7.1667 13.3333C10.5724 13.3333 13.3333 10.5724 13.3333 7.1667ZM6.6667 10.5V6.3333H6.5C6.2239 6.3333 6 6.1095 6 5.8333C6 5.5572 6.2239 5.3333 6.5 5.3333H7.1667C7.4428 5.3333 7.6667 5.5572 7.6667 5.8333V10.5C7.6667 10.7761 7.4428 11 7.1667 11C6.8905 11 6.6667 10.7761 6.6667 10.5ZM14.3333 7.1667C14.3333 11.1247 11.1247 14.3333 7.1667 14.3333C3.2086 14.3333 0 11.1247 0 7.1667C0 3.2086 3.2086 0 7.1667 0C11.1247 0 14.3333 3.2086 14.3333 7.1667Z",
        }),
      ),
    ),
    C3 = ({ text: e, below: bl }) => {
      let pr = (0, l.useRef)(null),
        fit = () => {
          let pe = pr.current;
          if (!pe) return;
          ((pe.style.transform = ""), (pe.firstElementChild.style.marginLeft = ""));
          requestAnimationFrame(() => {
            let b = pe.getBoundingClientRect(),
              rl = document.querySelector(".rail"),
              lo = (rl ? rl.getBoundingClientRect().right : 0) + 8,
              hi = window.innerWidth - 8,
              dx = 0;
            (b.left < lo ? (dx = lo - b.left) : b.right > hi && (dx = hi - b.right),
              dx &&
                ((pe.style.transform = `translateX(calc(-50% + ${dx}px))`),
                (pe.querySelector("i").style.marginLeft = `${-4 - dx}px`)));
          });
        };
      return l.default.createElement(
        "span",
        {
          className: `htip ${bl ? "htip-below" : ""}`,
          tabIndex: 0,
          "aria-label": e,
          onMouseEnter: fit,
          onFocus: fit,
        },
        Cu,
        l.default.createElement(
          "span",
          { className: "htip-pop", role: "tooltip", ref: pr },
          e,
          l.default.createElement("i", null),
        ),
      );
    },
    ba = ({ a: e, b: t, mono: a, clip: cl }) =>
      l.default.createElement(
        "div",
        { className: "two" },
        l.default.createElement(
          "span",
          { className: `l1 ${a ? "mono" : ""} ${cl ? "l1-clip" : ""}`, title: cl && e ? e : void 0 },
          e == null || e === "" ? "N/A" : e,
        ),
        l.default.createElement("span", { className: "l2" }, t),
      );
  function fu({ a: e, b: t }) {
    let [a, r] = (0, l.useState)(!1),
      i = (0, l.useRef)(null);
    (0, l.useEffect)(() => {
      if (!a) return;
      let n = (o) => {
          i.current && !i.current.contains(o.target) && r(!1);
        },
        k = (o) => {
          o.key === "Escape" && (o.stopPropagation(), r(!1));
        };
      return (
        document.addEventListener("mousedown", n),
        window.addEventListener("keydown", k, !0),
        () => {
          document.removeEventListener("mousedown", n);
          window.removeEventListener("keydown", k, !0);
        }
      );
    }, [a]);
    let s = typeof t == "string" && t.length > 20;
    return l.default.createElement(
      "div",
      { className: "two" },
      l.default.createElement(
        "span",
        { className: "l1 mono" },
        e == null || e === "" ? "N/A" : e,
      ),
      l.default.createElement(
        "span",
        { className: "l2 l2-long", ref: i },
        l.default.createElement(
          "span",
          { className: "l2-cut" },
          t == null || t === "" ? "N/A" : t,
        ),
        s &&
          l.default.createElement(
            "button",
            {
              type: "button",
              className: "tip-ic",
              "aria-label": "Show full number",
              "aria-expanded": a,
              onClick: () => r(!a),
            },
            Cu,
          ),
        a &&
          l.default.createElement(
            "span",
            { className: "tip-pop", role: "tooltip" },
            t,
          ),
      ),
    );
  }
  var _1 = ({ v: e }) => {
    let t = Gs[e];
    return l.default.createElement(
      "span",
      { className: "dev" },
      t &&
        l.default.createElement("svg", {
          width: "20",
          height: "20",
          viewBox: t.vb,
          "aria-hidden": "true",
          dangerouslySetInnerHTML: { __html: t.body },
        }),
      l.default.createElement("b", null, e),
    );
  };
  function mu(e, t, a, r, i) {
    let s = ne[r].min,
      n = t.displayAs === "Original" ? "ORD" : t.displayAs,
      o = ne[r].label,
      p = (C, b) => ({
        key: C,
        label: b,
        chip: n,
        align: "right",
        min: 196,
        max: 228,
        cell: (w) =>
          l.default.createElement(js, {
            v: w.display[C],
            ccy: w.display.currency,
            prefs: a,
          }),
      }),
      u = new Set(Kc[e]),
      f = (C) => ({ sortable: u.has(C.key), ...C }),
      m = (C) => (C == null ? null : `${Bs(C, s)} ${Ms(C, s)}`);
    if (e === "B")
      return [
        f({
          key: "startTime",
          label: "Start time",
          sub: "End time",
          chip: o,
          frozen: !0,
          width: 184,
          cell: (C) =>
            l.default.createElement(ba, {
              a: m(C.startTime),
              b: m(C.endTime) || "-",
            }),
        }),
        {
          key: "sceneId",
          label: "Scene ID",
          sub: "Room number",
          min: 172,
          max: 228,
          cell: (C) =>
            l.default.createElement(fu, {
              a: C.sceneId,
              b: C.roomNumber || "-",
            }),
        },
        f({
          key: "playerName",
          label: "Player name",
          width: 200,
          cell: (C) =>
            l.default.createElement("b", { className: "wrap" }, C.playerName),
        }),
        f({
          key: "originalCurrency",
          label: "Original currency",
          width: 116,
          cell: (C) => l.default.createElement("b", null, C.originalCurrency),
        }),
        f(p("wagered", "Wagered")),
        {
          key: "bulletCount",
          label: "Bullet count",
          width: 120,
          cell: (C) => l.default.createElement("b", null, ai(C.bulletCount)),
        },
        f(p("grossAmount", "Gross amount")),
        p("jackpotSettlement", "Jackpot settlement"),
        p("jackpotContribute", "Jackpot contribute"),
        p("jackpotPayout", "Jackpot payout"),
        f({
          key: "pid",
          label: "PID",
          width: 77,
          cell: (C) => l.default.createElement("b", null, C.pid),
        }),
        {
          key: "gameType",
          label: "Game type",
          width: 160,
          cell: (C) =>
            l.default.createElement("b", { className: "l1-clip", title: C.gameType }, C.gameType),
        },
        {
          key: "gameResult",
          label: "Game result",
          min: 200,
          max: 228,
          cell: (C) =>
            C.gameResult
              ? l.default.createElement(
                  "button",
                  { className: "link", onClick: () => i(C) },
                  "Game result",
                )
              : l.default.createElement("span", { className: "na" }, "null"),
        },
        {
          key: "device",
          label: "Device",
          width: 103,
          cell: (C) => l.default.createElement(_1, { v: C.device }),
        },
      ];
    let g = [
      f({
        key: "billTime",
        label: "Bill time",
        sub: "Settle time",
        chip: o,
        frozen: !0,
        width: 172,
        cell: (C) =>
          l.default.createElement(ba, {
            a: m(C.billTime),
            b: m(C.settleTime) || "-",
          }),
      }),
      f({
        key: "orderId",
        label: "Order ID",
        sub: "Status",
        frozen: !0,
        width: 172,
        cell: (C) =>
          l.default.createElement(ba, {
            mono: !0,
            a: C.orderId,
            b: C.status
              ? l.default.createElement(ru, { status: C.status })
              : "N/A",
          }),
      }),
    ];
    return (
      t.showMainOrderId &&
        g.push(
          f({
            key: "mainOrderId",
            label: "Main Order ID",
            width: 172,
            cell: (C) =>
              l.default.createElement(
                "b",
                { className: "mono" },
                C.mainOrderId || "N/A",
              ),
          }),
        ),
      g.push(
        f({
          key: "playerName",
          label: "Player name",
          sub: "Betting IP",
          width: 200,
          cell: (C) =>
            l.default.createElement(ba, {
              a: l.default.createElement(
                "span",
                { className: "wrap" },
                C.playerName,
              ),
              b: C.bettingIp || "-",
            }),
        }),
        f({
          key: "originalCurrency",
          label: "Original currency",
          width: 116,
          cell: (C) => l.default.createElement("b", null, C.originalCurrency),
        }),
        f(p("grossAmount", "Gross amount")),
        f(p("wagered", "Wagered")),
        f(p("validWagered", "Valid wagered")),
        p("jackpotSettlement", "Jackpot settlement"),
        p("jackpotContribute", "Jackpot contribute"),
        p("jackpotPayout", "Jackpot payout"),
        f({
          key: "pid",
          label: "PID",
          width: 77,
          cell: (C) => l.default.createElement("b", null, C.pid),
        }),
        {
          key: "platformType",
          label: "Platform type",
          width: 128,
          cell: (C) =>
            l.default.createElement(
              "b",
              null,
              C.platformType === "Slots" ? "Slot" : C.platformType || "N/A",
            ),
        },
        f({
          key: "gameType",
          label: "Game type",
          sub: "Play type",
          width: 160,
          cell: (C) =>
            l.default.createElement(ba, {
              a: C.gameType,
              b: C.playType || "N/A",
              clip: !0,
            }),
        }),
        {
          key: "roundId",
          label: "Round ID",
          sub: "Video ID / Room number",
          min: 172,
          max: 228,
          cell: (C) =>
            l.default.createElement(fu, {
              a: C.roundId,
              b: C.videoRoom || "N/A",
            }),
        },
        {
          key: "device",
          label: "Device",
          width: 103,
          cell: (C) => l.default.createElement(_1, { v: C.device }),
        },
      ),
      g
    );
  }
  function G1({ kind: e = "error", children: t, action: a }) {
    return l.default.createElement(
      "div",
      { className: `banner banner-${e}` },
      l.default.createElement(M.Alert, { size: 16 }),
      l.default.createElement("span", null, t),
      a,
    );
  }
  function E1({ cols: e, rows: t, loading: a, two: r }) {
    let i = e.reduce((s, n) => s + n.w, 0);
    return l.default.createElement(
      "div",
      { className: "pt-wrap" },
      l.default.createElement(
        "table",
        { className: `pt ${r ? "pt-two" : ""}`, style: { minWidth: i } },
        l.default.createElement(
          "colgroup",
          null,
          e.map((s) =>
            l.default.createElement("col", {
              key: s.key,
              style: { width: s.w },
            }),
          ),
          l.default.createElement("col", null),
        ),
        l.default.createElement(
          "thead",
          null,
          l.default.createElement(
            "tr",
            null,
            e.map((s) =>
              l.default.createElement(
                "th",
                { key: s.key, className: s.right ? "r" : "" },
                l.default.createElement(
                  "span",
                  { className: "pt-th" },
                  l.default.createElement(
                    "span",
                    { className: "pt-th-main" },
                    s.label,
                    s.chip &&
                      l.default.createElement(
                        "span",
                        { className: "gt-ccy" },
                        s.chip,
                      ),
                  ),
                  s.sub &&
                    l.default.createElement(
                      "span",
                      { className: "pt-th-sub" },
                      s.sub,
                    ),
                ),
              ),
            ),
            l.default.createElement("th", null),
          ),
        ),
        l.default.createElement(
          "tbody",
          null,
          a
            ? Array.from({ length: 2 }).map((s, n) =>
                l.default.createElement(
                  "tr",
                  { key: n, className: n % 2 ? "gt-even" : "gt-odd" },
                  e.map((o) =>
                    l.default.createElement(
                      "td",
                      { key: o.key },
                      l.default.createElement("span", {
                        className: "gt-block",
                      }),
                    ),
                  ),
                  l.default.createElement("td", null),
                ),
              )
            : t.map((s, n) =>
                l.default.createElement(
                  "tr",
                  { key: n, className: n % 2 ? "gt-even" : "gt-odd" },
                  e.map((o) =>
                    l.default.createElement(
                      "td",
                      { key: o.key, className: o.right ? "r" : "" },
                      o.cell(s),
                    ),
                  ),
                  l.default.createElement("td", null),
                ),
              ),
        ),
      ),
    );
  }
  function v3({
    scene: e,
    onClose: t,
    ctx: a,
    displayAs0: r,
    prefs: i,
    tz: s,
  }) {
    let [n, o] = (0, l.useState)(r),
      [ret, setRet] = (0, l.useState)({}),
      [p, u] = (0, l.useState)({ loading: !0, data: null, error: null }),
      f = (0, l.useCallback)(
        async (k) => {
          u({ loading: !0, data: null, error: null });
          try {
            let R = await Yc(
              {
                sceneId: e.sceneId,
                tags: [],
                condition: "ANY",
                tables: {},
                displayAs: k,
              },
              a,
            );
            u({ loading: !1, data: R, error: null });
          } catch (R) {
            u({ loading: !1, data: null, error: R });
          }
        },
        [e.sceneId, a],
      );
    (0, l.useEffect)(() => {
      f(n);
    }, []);
    let retryTable = async (k) => {
        setRet((x) => ({ ...x, [k]: 1 }));
        try {
          let R = await Yc(
            {
              sceneId: e.sceneId,
              tags: [],
              condition: "ANY",
              tables: {},
              displayAs: n,
              only: k,
            },
            a,
          );
          u((pv) => ({
            ...pv,
            data: {
              ...pv.data,
              [k]: R[k],
              failed: { ...(pv.data.failed || {}), [k]: !1 },
            },
          }));
        } catch (_) {}
        setRet((x) => ({ ...x, [k]: 0 }));
      },
      tblOf = (k, cols, rows, two) =>
        m && m.failed && m.failed[k] && !ret[k]
          ? l.default.createElement(
              "div",
              {
                className: "pt-fail",
                "data-name": `Game result / ${k} table failed`,
              },
              l.default.createElement(
                "p",
                { className: "pt-fail-text" },
                "Search failed. Something went wrong. Please try again.",
              ),
              l.default.createElement(
                "button",
                {
                  type: "button",
                  className: "btn-secondary-lg",
                  onClick: () => retryTable(k),
                },
                "Retry",
              ),
            )
          : l.default.createElement(E1, {
              cols: cols,
              rows: rows,
              loading: g || !!ret[k],
              two: two,
            });
    let m = p.data,
      g = p.loading,
      C = ne[s].min,
      b = n === "Original" ? null : n,
      w = (k) =>
        l.default.createElement(js, {
          v: k,
          ccy: n === "Original" ? e.originalCurrency : n,
          prefs: i,
        }),
      T = (k, R, x) =>
        l.default.createElement(
          "div",
          { className: "gr-item" },
          l.default.createElement("span", { className: "gr-label" }, k),
          g
            ? l.default.createElement("span", {
                className: "gt-block gr-block",
              })
            : l.default.createElement(
                "span",
                { className: `gr-value ${x ? "gr-bold" : ""}` },
                R,
              ),
        ),
      h = [
        {
          key: "playerName",
          label: "Player name",
          w: 172,
          cell: (k) =>
            l.default.createElement("b", { className: "wrap" }, k.playerName),
        },
        {
          key: "prey",
          label: "Prey type",
          sub: "Prey ID",
          w: 132,
          cell: (k) =>
            l.default.createElement(ba, { a: k.preyType, b: k.preyId || "-" }),
        },
        {
          key: "wagered",
          label: "Wagered",
          chip: b,
          w: 228,
          right: !0,
          cell: (k) => w(k.display.wagered),
        },
        {
          key: "grossAmount",
          label: "Gross amount",
          chip: b,
          w: 228,
          right: !0,
          cell: (k) => w(k.display.grossAmount),
        },
        {
          key: "jackpotCommission",
          label: "Jackpot commission",
          chip: b,
          sub: "Jackpot commission %",
          w: 228,
          right: !0,
          cell: (k) =>
            l.default.createElement(
              "div",
              { className: "two two-r" },
              l.default.createElement(
                "span",
                { className: "l1" },
                w(k.display.jackpotCommission),
              ),
              l.default.createElement(
                "span",
                { className: "l2" },
                Tc(k.jackpotCommissionPct, 2),
              ),
            ),
        },
        {
          key: "jackpotPayout",
          label: "Jackpot payout",
          chip: b,
          w: 228,
          right: !0,
          cell: (k) => w(k.display.jackpotPayout),
        },
        {
          key: "hitStatus",
          label: "Hit status",
          w: 120,
          cell: (k) => l.default.createElement("b", null, k.hitStatus),
        },
        {
          key: "device",
          label: "Device",
          w: 103,
          cell: (k) => l.default.createElement(_1, { v: k.device }),
        },
      ],
      d = [
        {
          key: "prizeLevel",
          label: "Prize level",
          w: 120,
          cell: (k) => l.default.createElement("b", null, k.prizeLevel),
        },
        {
          key: "jackpotPayout",
          label: "Jackpot payout",
          chip: b,
          w: 228,
          right: !0,
          cell: (k) => w(k.display.jackpotPayout),
        },
      ],
      y = [
        {
          key: "weaponId",
          label: "Weapon ID",
          w: 148,
          cell: (k) => l.default.createElement("b", null, k.weaponId),
        },
        {
          key: "weaponLevel",
          label: "Weapon level",
          w: 120,
          cell: (k) =>
            l.default.createElement("b", null, `Level ${k.weaponLevel}`),
        },
        {
          key: "power",
          label: "Power",
          w: 100,
          cell: (k) => l.default.createElement("b", null, "x", k.power),
        },
        {
          key: "weaponHuntCredit",
          label: "Weapon hunt credit",
          chip: b,
          w: 228,
          right: !0,
          cell: (k) => w(k.display.weaponHuntCredit),
        },
      ],
      v = g || (m && m.jackpot.total > 0),
      F = g || (m && m.weapon.total > 0);
    return l.default.createElement(
      li,
      { title: "Game result", onClose: t, large: !0 },
      l.default.createElement(
        ce,
        {
          req: ["FR-4.2-001", "FR-4.2-002", "FR-4.5-001"],
          trk: Ke("Pop-up paging, page size", "Reset removed"),
        },
        p.error
          ? l.default.createElement(
              "div",
              {
                className: "gt-error",
                "data-name": "Game result / failed to load",
              },
              l.default.createElement(
                "div",
                { className: "empty-group" },
                l.default.createElement("div", {
                  className: "empty-illus",
                  "aria-hidden": "true",
                  dangerouslySetInnerHTML: { __html: g1 },
                }),
                l.default.createElement(
                  "p",
                  { className: "empty-title" },
                  "Search failed",
                ),
                l.default.createElement(
                  "p",
                  { className: "empty-sub" },
                  "Something went wrong. Please try again.",
                ),
              ),
              l.default.createElement(
                "button",
                {
                  type: "button",
                  className: "btn-secondary-lg",
                  onClick: () => f(n),
                },
                "Retry",
              ),
            )
          : l.default.createElement(
              "div",
              {
                className: "gr-content",
                "data-name": g
                  ? "Game result / skeleton loading"
                  : "Game result / loaded",
                "aria-busy": g,
              },
              l.default.createElement(
                "div",
                { className: "gr-info" },
                l.default.createElement(
                  "div",
                  { className: "gr-info-row" },
                  T("Scene ID", m && m.scene.sceneId),
                  T("Room number", m && m.scene.roomNumber, !0),
                ),
                l.default.createElement(
                  "div",
                  { className: "gr-info-row" },
                  T(
                    `Bill time (${ne[s].label})`,
                    m &&
                      `${Bs(m.scene.startTime, C)} ${Ms(m.scene.startTime, C)}`,
                  ),
                  T("Room ratio", m && m.scene.roomRatio.toFixed(2)),
                ),
              ),
              l.default.createElement(
                "div",
                { className: "gr-search", "data-name": "Search Player name (visual only)" },
                l.default.createElement(M.Search, { size: 20 }),
                l.default.createElement("input", {
                  type: "text",
                  placeholder: "Search Player name",
                  "aria-label": "Search Player name",
                }),
              ),
              l.default.createElement(
                "section",
                { className: "gr-sec" },
                l.default.createElement(
                  "h3",
                  { className: "gr-h" },
                  "General order records",
                ),
                l.default.createElement(
                  "div",
                  { className: "gr-block-table" },
                  l.default.createElement(
                    "div",
                    { className: "gr-ctl" },
                    !g &&
                      l.default.createElement(ni, {
                        chip: !1,
                        label: "Displayed as:",
                        options: ["CNY", "USD", "KRW", "Original"],
                        value: n,
                        onChange: (k) => {
                          (o(k), f(k));
                        },
                      }),
                  ),
                  tblOf("general", h, m ? m.general.rows : [], !0),
                ),
              ),
              (v || F) &&
                l.default.createElement(
                  "div",
                  { className: "gr-pair" },
                  v &&
                    l.default.createElement(
                      "section",
                      { className: "gr-sec gr-sec-jp" },
                      l.default.createElement(
                        "h3",
                        { className: "gr-h" },
                        "Jackpot details",
                      ),
                      tblOf("jackpot", d, m ? m.jackpot.rows : [], !1),
                    ),
                  F &&
                    l.default.createElement(
                      "section",
                      { className: "gr-sec gr-sec-wp" },
                      l.default.createElement(
                        "h3",
                        { className: "gr-h" },
                        "Weapon prize details",
                      ),
                      tblOf("weapon", y, m ? m.weapon.rows : [], !1),
                    ),
                ),
            ),
      ),
    );
  }
  function R3({ value: e, min: t, max: a, onChange: r }) {
    let [i, s] = (0, l.useState)(!1),
      [n, o] = (0, l.useState)(e.slice(0, 7)),
      [p, u] = n.split("-").map(Number),
      f = new Date(Date.UTC(p, u - 1, 1)),
      m = (f.getUTCDay() + 6) % 7,
      g = new Date(Date.UTC(p, u, 0)).getUTCDate(),
      C = [
        ...Array(m).fill(null),
        ...Array.from({ length: g }, (h, d) => d + 1),
      ],
      b = f.toLocaleString("en-GB", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }),
      w = (h) =>
        `${p}-${String(u).padStart(2, "0")}-${String(h).padStart(2, "0")}`,
      T = (h) =>
        o(new Date(Date.UTC(p, u - 1 + h, 1)).toISOString().slice(0, 7));
    return l.default.createElement(
      "div",
      { className: "date-chip-wrap" },
      l.default.createElement(
        "button",
        {
          type: "button",
          className: "date-chip",
          onClick: () => {
            (o(e.slice(0, 7)), s(!i));
          },
          "aria-expanded": i,
        },
        e.replaceAll("-", "/"),
        " ",
        l.default.createElement("span", { "aria-hidden": "true" }, "\u25BE"),
      ),
      i &&
        l.default.createElement(
          "div",
          {
            className: "date-pop",
            role: "dialog",
            "aria-label": "Choose date",
          },
          l.default.createElement(
            "div",
            { className: "date-head" },
            l.default.createElement(
              "button",
              {
                type: "button",
                onClick: () => T(-1),
                "aria-label": "Previous month",
              },
              "\u2039",
            ),
            l.default.createElement("b", null, b),
            l.default.createElement(
              "button",
              {
                type: "button",
                onClick: () => T(1),
                "aria-label": "Next month",
              },
              "\u203A",
            ),
          ),
          l.default.createElement(
            "div",
            { className: "date-grid" },
            ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((h) =>
              l.default.createElement("span", { key: h, className: "dow" }, h),
            ),
            C.map((h, d) =>
              h == null
                ? l.default.createElement("span", { key: "e" + d })
                : (() => {
                    let y = w(h);
                    return l.default.createElement(
                      "button",
                      {
                        key: y,
                        type: "button",
                        disabled: y < t || y > a,
                        className: y === e ? "sel" : "",
                        onClick: () => {
                          (r(y), s(!1));
                        },
                      },
                      h,
                    );
                  })(),
            ),
          ),
        ),
    );
  }
  function k3({ onClose: e, tz: t, ctx: a }) {
    let r = new Date(Qe(Xe, ne[t].min) + ne[t].min * 6e4)
        .toISOString()
        .slice(0, 10),
      i = new Date(Qe(Xe, ne[t].min) - 730 * ie + ne[t].min * 6e4)
        .toISOString()
        .slice(0, 10),
      [s, n] = (0, l.useState)(r),
      [o, p] = (0, l.useState)({ loading: !0, data: null, error: null }),
      u = (0, l.useCallback)(
        async (f) => {
          p((m) => ({ ...m, loading: !0, error: null }));
          try {
            p({ loading: !1, data: await Hc(f, ne[t].min), error: null });
          } catch (m) {
            p((g) => ({ ...g, loading: !1, error: m }));
          }
        },
        [t],
      );
    return (
      (0, l.useEffect)(() => {
        u(s);
      }, []),
      l.default.createElement(
        li,
        { title: "Exchange rate", onClose: e },
        l.default.createElement(
          ce,
          {
            req: ["FR-5-001", "FR-5-002", "FR-5-003"],
            trk: Ke("Exchange rate date range", "Naming of the original"),
          },
          l.default.createElement(
            "div",
            { className: "pop-meta" },
            l.default.createElement(R3, {
              value: s,
              min: i,
              max: r,
              onChange: (f) => {
                (n(f), u(f));
              },
            }),
            l.default.createElement(
              "span",
              { className: "muted" },
              "Rates apply to this report\u2019s data. Not affected by the decimal-places setting.",
            ),
          ),
          o.error &&
            l.default.createElement(
              G1,
              {
                action: l.default.createElement(
                  Fe,
                  { kind: "ghost", onClick: () => u(s) },
                  "Retry",
                ),
              },
              o.error.message,
              ". [copy TBC]",
            ),
          l.default.createElement(
            "div",
            { className: "tbl-scroll narrow" },
            l.default.createElement(
              "table",
              { className: "tbl simple" },
              l.default.createElement(
                "thead",
                null,
                l.default.createElement(
                  "tr",
                  null,
                  l.default.createElement("th", null, "Currency"),
                  ["KRW", "CNY", "USD"].map((f) =>
                    l.default.createElement(
                      "th",
                      { key: f, className: "r" },
                      "1 ",
                      f,
                      " =",
                    ),
                  ),
                ),
              ),
              l.default.createElement(
                "tbody",
                null,
                o.loading
                  ? Array.from({ length: 8 }).map((f, m) =>
                      l.default.createElement(
                        "tr",
                        { key: m },
                        l.default.createElement(
                          "td",
                          null,
                          l.default.createElement(vt, { w: "50%" }),
                        ),
                        l.default.createElement(
                          "td",
                          null,
                          l.default.createElement(vt, { w: "60%" }),
                        ),
                        l.default.createElement(
                          "td",
                          null,
                          l.default.createElement(vt, { w: "60%" }),
                        ),
                        l.default.createElement(
                          "td",
                          null,
                          l.default.createElement(vt, { w: "60%" }),
                        ),
                      ),
                    )
                  : o.data &&
                      o.data.rows.map((f, m) =>
                        l.default.createElement(
                          "tr",
                          {
                            key: f.currency + m,
                            className: m % 2 ? "odd" : "",
                          },
                          l.default.createElement(
                            "td",
                            null,
                            l.default.createElement("b", null, f.currency),
                          ),
                          f.values.map((g, C) =>
                            l.default.createElement(
                              "td",
                              { key: C, className: "r" },
                              Lc(g),
                            ),
                          ),
                        ),
                      ),
              ),
            ),
          ),
        ),
      )
    );
  }
  var nr = { key: null, data: null };
  function b3({ onClose: e, query: t, ctx: a, prefs: r }) {
    let i = t.applied,
      s = {
        pids: i.pids,
        categories: i.categories,
        gameTypes: i.gameTypes,
        devices: i.devices,
        currencies: i.currencies,
        statuses: i.statuses,
        slotTypes: i.slotTypes,
        yoplay: i.yoplay,
        time: i.timeResolved,
        tags: i.tags,
        condition: i.condition,
        prefix: i.prefix,
        displayAs: t.displayAs,
      },
      n = JSON.stringify([s, a.role, a.tz]),
      o = nr.key === n ? nr.data : null,
      [p, u] = (0, l.useState)({ loading: !o, data: o, error: null }),
      f = (0, l.useCallback)(async () => {
        u({ loading: !0, data: null, error: null });
        try {
          let T = await $c(s, a);
          ((nr.key = n),
            (nr.data = T),
            u({ loading: !1, data: T, error: null }));
        } catch (T) {
          u({ loading: !1, data: null, error: T });
        }
      }, [n]);
    (0, l.useEffect)(() => {
      o || f();
    }, []);
    let m = {
        grossAmount: "Gross amount",
        validWagered: "Valid wagered",
        wagered: "Wagered",
        jackpotSettlement: "Jackpot settlement",
        jackpotContribute: "Jackpot contribute",
        jackpotPayout: "Jackpot payout",
      },
      g = t.displayAs === "Original",
      C = p.data,
      mx = C
        ? !!C.mixed
        : (() => {
            let cs = i.categories || [],
              isB = (c) => c === "Fish Hunter" || c === "Ocean Hunter";
            return !cs.length || (cs.some(isB) && cs.some((c) => !isB(c)));
          })(),
      gtTip = () =>
        l.default.createElement(C3, {
          text: "Fish Hunter and Ocean Hunter contribute 0 to Valid wagered.",
          below: !0,
        }),
      b = C
        ? C.keys
        : rr(i.categories) === "B"
          ? [
              "grossAmount",
              "wagered",
              "jackpotSettlement",
              "jackpotContribute",
              "jackpotPayout",
            ]
          : [
              "grossAmount",
              "validWagered",
              "wagered",
              "jackpotSettlement",
              "jackpotContribute",
              "jackpotPayout",
            ],
      w =
        !g &&
        l.default.createElement("span", { className: "gt-ccy" }, t.displayAs);
    return l.default.createElement(
      li,
      { title: "Grand total", onClose: e, large: !0 },
      l.default.createElement(
        ce,
        {
          req: ["FR-6-001", "FR-6-002", "FR-6-003"],
          trk: Ke("Grand total layout", "Pop-up copies main-page"),
        },
        p.error
          ? l.default.createElement(
              "div",
              {
                className: "gt-error",
                "data-name": "Grand total / failed to load",
              },
              l.default.createElement(
                "div",
                { className: "empty-group" },
                l.default.createElement("div", {
                  className: "empty-illus",
                  "aria-hidden": "true",
                  dangerouslySetInnerHTML: { __html: g1 },
                }),
                l.default.createElement(
                  "p",
                  { className: "empty-title" },
                  "Search failed",
                ),
                l.default.createElement(
                  "p",
                  { className: "empty-sub" },
                  "Something went wrong. Please try again.",
                ),
              ),
              l.default.createElement(
                "button",
                { type: "button", className: "btn-secondary-lg", onClick: f },
                "Retry",
              ),
            )
          : l.default.createElement(
              "div",
              {
                className: "gt-content",
                "data-name": p.loading
                  ? "Grand total / skeleton loading"
                  : "Grand total / loaded",
                "aria-busy": p.loading,
              },
              !g &&
                l.default.createElement(
                  "div",
                  { className: "gt-cards" },
                  b.map((T) =>
                    l.default.createElement(
                      "div",
                      { className: "gt-card", key: T },
                      l.default.createElement(
                        "div",
                        { className: "gt-card-title" },
                        l.default.createElement("span", null, m[T]),
                        w,
                        T === "validWagered" && mx && gtTip(),
                      ),
                      l.default.createElement(
                        "div",
                        { className: "gt-card-num" },
                        p.loading
                          ? l.default.createElement("span", {
                              className: "gt-block gt-block-card",
                            })
                          : l.default.createElement(js, {
                              v: C.total[T],
                              prefs: r,
                            }),
                      ),
                    ),
                  ),
                ),
              l.default.createElement(
                "div",
                { className: "gt-table-group" },
                l.default.createElement(
                  "h3",
                  { className: "gt-h" },
                  "CCY breakdown",
                ),
                l.default.createElement(
                  "div",
                  { className: "gt-table-wrap" },
                  l.default.createElement(
                    "table",
                    { className: "gt-table" },
                    l.default.createElement(
                      "thead",
                      null,
                      l.default.createElement(
                        "tr",
                        null,
                        l.default.createElement(
                          "th",
                          { className: "gt-fixed" },
                          "CCY",
                        ),
                        b.map((T) =>
                          l.default.createElement(
                            "th",
                            { key: T },
                            l.default.createElement(
                              "span",
                              { className: "gt-th" },
                              l.default.createElement(
                                "span",
                                { className: "gt-th-name" },
                                m[T].replace(
                                  /^Jackpot /,
                                  `Jackpot
`,
                                ),
                              ),
                              w,
                              T === "validWagered" && mx && gtTip(),
                            ),
                          ),
                        ),
                      ),
                    ),
                    l.default.createElement(
                      "tbody",
                      null,
                      p.loading
                        ? Array.from({ length: 7 }).map((T, h) =>
                            l.default.createElement(
                              "tr",
                              {
                                key: h,
                                className: h % 2 ? "gt-even" : "gt-odd",
                              },
                              l.default.createElement(
                                "td",
                                { className: "gt-fixed" },
                                l.default.createElement("span", {
                                  className: "gt-block",
                                }),
                              ),
                              b.map((d) =>
                                l.default.createElement(
                                  "td",
                                  { key: d },
                                  l.default.createElement("span", {
                                    className: "gt-block",
                                  }),
                                ),
                              ),
                            ),
                          )
                        : C.portions.map((T, h) =>
                            l.default.createElement(
                              "tr",
                              {
                                key: T.currency,
                                className: h % 2 ? "gt-even" : "gt-odd",
                              },
                              l.default.createElement(
                                "td",
                                { className: "gt-fixed" },
                                T.currency,
                              ),
                              b.map((d) =>
                                l.default.createElement(
                                  "td",
                                  { key: d },
                                  l.default.createElement(js, {
                                    v: T.values[d],
                                    prefs: r,
                                  }),
                                ),
                              ),
                            ),
                          ),
                    ),
                  ),
                ),
              ),
            ),
      ),
    );
  }
  function w3({ scenarioApi: e }) {
    let {
        scenario: t,
        prefs: a,
        toast: r,
        setToast: i,
        registerPresets: s,
        assumptions: n,
      } = M1(),
      o = (0, l.useMemo)(() => ({ role: t.role, tz: t.tz }), [t.role, t.tz]),
      [p, u] = (0, l.useReducer)(m3, a.displayAs, gu),
      [f, m] = (0, l.useState)(null),
      g = (0, l.useRef)(p);
    g.current = p;
    let C = (0, l.useRef)(0),
      b = ne[t.tz].min;
    (0, l.useEffect)(() => {
      let L = !0;
      return (
        m(null),
        zc(t.role).then((N) => {
          L && m(N);
        }),
        () => {
          L = !1;
        }
      );
    }, [t.role]);
    let w = (0, l.useCallback)(
        async (L = {}) => {
          let N = g.current,
            j = L.applied || N.query.applied;
          if (!j) return null;
          let E = L.sort !== void 0 ? L.sort : N.query.sort,
            ve = {
              applied: j,
              sort: E,
              page: L.page || 1,
              displayAs: L.displayAs || N.query.displayAs,
            },
            $s = ++C.current;
          u({ type: "LOAD_START", id: $s, ...ve });
          try {
            let or = await Zc(g3(ve), L.role ? { ...o, role: L.role } : o);
            return (u({ type: "LOAD_OK", id: $s, result: or }), or);
          } catch (or) {
            return (
              u({
                type: "LOAD_ERR",
                id: $s,
                error: { code: or.code || 500, message: or.message },
              }),
              null
            );
          }
        },
        [o],
      ),
      T = (L) => ({ ...L, timeResolved: Ks(L.time, t.tz) }),
      h = p.draft,
      d = y3(h, t.tz),
      y = (L) => {
        let N = (j) => !L || !L.length || L.includes(j);
        return {
          order: N("Live") || N("Slots") || N("YoPlay"),
          slot: N("Slots"),
          yoplay: N("YoPlay"),
        };
      },
      v = (L) => {
        let N = { ...L };
        if (L.categories) {
          let j = L.categories,
            E = y(j);
          ((N.gameTypes = (L.gameTypes || h.gameTypes).filter(
            (ve) => !j.length || j.includes(ve.split("|")[0]),
          )),
            E.order ||
              ((N.devices = []), (N.currencies = []), (N.statuses = [])),
            E.slot || (N.slotTypes = []),
            E.yoplay || ((N.yoplay = "All"), (N.prodStat = null)));
        }
        u({ type: "DRAFT", patch: N });
      },
      F = () => {
        if (d.length) return;
        let L = y(h.categories),
          N = {};
        (L.order || ((N.devices = []), (N.currencies = []), (N.statuses = [])),
          L.slot || (N.slotTypes = []),
          L.yoplay || ((N.yoplay = "All"), (N.prodStat = null)),
          Object.keys(N).length && u({ type: "DRAFT", patch: N }),
          w({ applied: T({ ...h, ...N }) }));
      },
      k = Us(),
      R =
        h.pids.length > 0 ||
        h.time.key !== "today" ||
        h.categories.length > 0 ||
        h.gameTypes.length > 0 ||
        h.devices.length > 0 ||
        h.currencies.length > 0 ||
        h.statuses.length > 0 ||
        h.slotTypes.length > 0 ||
        h.yoplay !== "All" ||
        h.prodStat != null,
      x = () =>
        u({
          type: "DRAFT",
          patch: {
            pids: k.pids,
            time: k.time,
            categories: k.categories,
            gameTypes: k.gameTypes,
            devices: k.devices,
            currencies: k.currencies,
            statuses: k.statuses,
            slotTypes: k.slotTypes,
            yoplay: k.yoplay,
            prodStat: k.prodStat,
          },
        }),
      P = (L) =>
        u({
          type: "DLG",
          patch: {
            game: {
              sceneId: L.sceneId,
              pid: L.pid,
              currency: L.originalCurrency,
            },
          },
        });
    (0, l.useEffect)(() => {
      let L = (E) => new Promise((ve) => setTimeout(ve, E)),
        N = Us(),
        j = (E, ve = {}) => w({ applied: T(E), ...ve });
      s([
        {
          id: "initial",
          group: "States",
          label: "Initial (before first search)",
          hint: "FR-3.2-001 row 1",
          fn: async () => {
            u({ type: "FULL_RESET", displayAs: a.displayAs });
          },
        },
        {
          id: "caseA",
          group: "States",
          label: "Results, Case A (Live / Slots / YoPlay)",
          hint: "Default draft, Apply",
          fn: async () => {
            (u({ type: "DRAFT", patch: N }), await j(N));
          },
        },
        {
          id: "caseB",
          group: "States",
          label: "Results, Case B (Fish / Ocean Hunter only)",
          hint: "FR-3.2-002 Case B",
          fn: async () => {
            let E = { ...N, categories: ["Fish Hunter", "Ocean Hunter"] };
            (u({ type: "DRAFT", patch: E }), await j(E));
          },
        },
        {
          id: "loading",
          group: "States",
          label: "Loading (skeleton, slow)",
          hint: "FR-3.4-001",
          fn: async () => {
            ((Y.speed = "slow"),
              e.setSpeed("slow"),
              u({ type: "DRAFT", patch: N }));
            let E = j(N);
            (await L(300), await E, (Y.speed = "normal"), e.setSpeed("normal"));
          },
        },
        {
          id: "empty",
          group: "States",
          label: "Empty result",
          hint: "FR-3.1-022, FR-8.1-001",
          fn: async () => {
            let E = { ...N, tags: [{ field: "orderId", value: "0000000000" }] };
            (u({ type: "DRAFT", patch: E }), await j(E));
          },
        },
        {
          id: "error",
          group: "States",
          label: "Search error (no previous results)",
          hint: "FR-3.1-023, FR-8.2-001",
          fn: async () => {
            (u({ type: "FULL_RESET", displayAs: a.displayAs }),
              (Y.failSearch = 1),
              u({ type: "DRAFT", patch: N }),
              await j(N));
          },
        },
        {
          id: "errorKeep",
          group: "States",
          label: "Error with previous results kept",
          hint: "FR-3.1-023 row 3",
          fn: async () => {
            (u({ type: "DRAFT", patch: N }),
              await j(N),
              (Y.failSearch = 1),
              await w({ sort: { key: "grossAmount", dir: "desc" } }));
          },
        },
        {
          id: "tagLimit",
          group: "Search",
          label: "10 keywords reached",
          hint: "FR-3.1-008 row 8",
          fn: async () => {
            u({
              type: "DRAFT",
              patch: {
                ...N,
                tags: [
                  "Dave",
                  "DAVE",
                  "daVe",
                  "Dave123",
                  "eezeDave",
                  "u1001",
                  "u1002",
                  "u1003",
                  "u1004",
                  "u1005",
                ].map((E) => ({ field: "playerName", value: E })),
              },
            });
          },
        },
        {
          id: "exact",
          group: "Search",
          label: "Player \u201CDave\u201D, exact match",
          hint: "FR-3.1-009 row 5",
          fn: async () => {
            let E = {
              ...N,
              tags: [{ field: "playerName", value: "Dave" }],
              time: { key: "last7" },
            };
            (u({ type: "DRAFT", patch: E }), await j(E));
          },
        },
        {
          id: "prefix",
          group: "Search",
          label: "Player \u201CDave\u201D, prefix match",
          hint: "FR-3.1-009 row 6",
          fn: async () => {
            let E = {
              ...N,
              tags: [{ field: "playerName", value: "Dave" }],
              prefix: !0,
              time: { key: "last7" },
            };
            (u({ type: "DRAFT", patch: E }), await j(E));
          },
        },
        {
          id: "noApi",
          group: "Pop-ups",
          label: "Game result API not ready (no link)",
          hint: "FR-3.2-002 Case B",
          fn: async () => {
            ((Y.thirdParty = !1), e.setThirdParty(!1));
            let E = { ...N, categories: ["Fish Hunter"] };
            (u({ type: "DRAFT", patch: E }), await j(E));
          },
        },
        {
          id: "popGame",
          group: "Pop-ups",
          label: "Game result pop-up",
          hint: "FR-4",
          fn: async () => {
            ((Y.thirdParty = !0), e.setThirdParty(!0));
            let E = { ...N, categories: ["Fish Hunter", "Ocean Hunter"] };
            u({ type: "DRAFT", patch: E });
            let ve = await j(E);
            ve && ve.rows[0] && P(ve.rows[0]);
          },
        },
        {
          id: "popGameErr",
          group: "Pop-ups",
          label: "Game result pop-up fails to load",
          hint: "FR-4.1-008",
          fn: async () => {
            Y.thirdParty = !0;
            let E = { ...N, categories: ["Fish Hunter", "Ocean Hunter"] };
            u({ type: "DRAFT", patch: E });
            let ve = await j(E);
            ((Y.failPopup = 1), ve && ve.rows[0] && P(ve.rows[0]));
          },
        },
        {
          id: "popEx",
          group: "Pop-ups",
          label: "Exchange rate pop-up",
          hint: "FR-5",
          fn: async () => u({ type: "DLG", patch: { exchange: !0 } }),
        },
        {
          id: "popGT",
          group: "Pop-ups",
          label: "Grand total pop-up",
          hint: "FR-6",
          fn: async () => {
            (u({ type: "DRAFT", patch: N }),
              (await j(N)) && u({ type: "DLG", patch: { grand: !0 } }));
          },
        },
        {
          id: "popGTLoad",
          group: "Pop-ups",
          label: "Grand total pop-up, skeleton loading (slow)",
          hint: "Case A loading flow",
          fn: async () => {
            u({ type: "DRAFT", patch: N });
            let E = await j(N);
            ((nr.key = null),
              (Y.speed = "slow"),
              E && u({ type: "DLG", patch: { grand: !0 } }),
              setTimeout(() => {
                Y.speed = "normal";
              }, 4200));
          },
        },
        {
          id: "popGTErr",
          group: "Pop-ups",
          label: "Grand total pop-up fails to load",
          hint: "Case A error flow",
          fn: async () => {
            u({ type: "DRAFT", patch: N });
            let E = await j(N);
            ((nr.key = null),
              (Y.failPopup = 1),
              E && u({ type: "DLG", patch: { grand: !0 } }));
          },
        },
      ]);
    }, [w, a.displayAs, t.tz, t.role]);
    let { phase: S, result: G, error: z, query: H } = p,
      I = G && G.meta,
      Ee = h.categories,
      et = rr(Ee),
      [Xt, wa] = (0, l.useState)(null),
      ea = y(h.categories),
      noPrev = S === "error" && !(I && I.total) && z.code !== 403,
      lr = G && (S === "results" || S === "empty" || S === "error"),
      B = G && S !== "loading",
      W = S === "results" || (S === "error" && G && G.meta.total > 0),
      ue = (L) => {
        let N = I ? I.sort : { key: "billTime", dir: "desc" };
        w({
          sort: {
            key: L,
            dir: N.key === L && N.dir === "asc" ? "desc" : "asc",
          },
        });
      },
      Ie = h3(Ee),
      Ce = f
        ? Object.entries(f.gameTree)
            .filter(([L]) => !Ee.length || Ee.includes(L))
            .map(([L, N]) => ({
              key: L,
              label: L === "Slots" ? "Slot" : L,
              items: N.map((j) => ({ value: `${L}|${j}`, label: j })),
            }))
        : [],
      Rt = (L) => L.map((N) => ({ value: N, label: N })),
      xa = d.some((L) => L.field === "time"),
      z1 = I ? mu(I.case, I, a, t.tz, P, n.nameLink) : [],
      pend =
        !!(W && H.applied) &&
        JSON.stringify([...Ee].sort()) !==
          JSON.stringify([...H.applied.categories].sort()),
      pendCols = pend
        ? mu(
            et,
            {
              displayAs: H.displayAs,
              showMainOrderId: !Ee.length || Ee.includes("Slots"),
            },
            a,
            t.tz,
            P,
          ).map((L) => ({ ...L, cell: () => "-" }))
        : null,
      pendRows = pend
        ? Array.from({ length: Math.min(10, G.rows.length || 1) }, (L, N) => ({
            k: N,
          }))
        : null,
      ku = I
        ? `${ai((I.page - 1) * I.pageSize + 1)}-${ai(Math.min(I.total, I.page * I.pageSize))} of ${ai(I.total)}`
        : "",
      Zs = H.displayAs;
    return f
      ? l.default.createElement(
          "div",
          { className: "page-pad" },
          l.default.createElement(
            "h1",
            { className: "page-title" },
            "Order history",
          ),
          l.default.createElement(
            ce,
            {
              req: [
                "FR-3.1-008",
                "FR-3.1-009",
                "FR-3.1-010",
                "FR-3.1-011",
                "FR-3.1-015",
                "FR-3.1-016",
              ],
              trk: Ke(
                "Scope of the Match ANY",
                "Betting IP does not follow",
                "Prefix mapping for Main",
                "Prefix Matching toggle",
                "Player Name panel collapse",
                "Case B hides",
              ),
            },
            l.default.createElement(cu, {
              id: "main",
              fields: Ie,
              tags: h.tags,
              onTags: (L) => v({ tags: L }),
              condition: h.condition,
              onCondition: (L) => v({ condition: L }),
              prefix: h.prefix,
              onPrefix: (L) => v({ prefix: L }),
              placeholder: "Search Player name and more",
            }),
          ),
          l.default.createElement(
            "div",
            { className: "filter-grouping" },
            l.default.createElement(
              "div",
              { className: "filters" },
              l.default.createElement(
                ce,
                { req: "FR-3.1-001", inline: !0 },
                l.default.createElement(ka, {
                  kind: "mandatory",
                  icon: "pid",
                  search: !0,
                  label: "PID",
                  allLabel: "All PIDs",
                  options: Rt(f.pids),
                  value: h.pids,
                  onChange: (L) => v({ pids: L }),
                }),
              ),
              l.default.createElement(
                ce,
                {
                  req: "FR-3.1-002",
                  trk: Ke(
                    "Query limit vs Last 30",
                    "'Search panel active'",
                    "Timezone source",
                  ),
                  inline: !0,
                },
                l.default.createElement(pu, {
                  value: h.time,
                  onChange: (L) => v({ time: L }),
                  tz: t.tz,
                  error: xa,
                }),
              ),
              l.default.createElement(
                ce,
                { req: "FR-3.1-003", inline: !0 },
                l.default.createElement(ka, {
                  kind: "mandatory",
                  icon: "game",
                  label: "Game category",
                  allLabel: "All",
                  options: f.categories.map((L) => ({
                    value: L,
                    label: L === "Slots" ? "Slot" : L,
                  })),
                  value: h.categories,
                  onChange: (L) => v({ categories: L }),
                }),
              ),
              l.default.createElement(C3, {
                text: "Changing Game category updates the table, search types and optional filters straight away. Click Apply to load the results.",
              }),
              l.default.createElement(
                "span",
                { className: "chip-sep", "aria-hidden": "true" },
                l.default.createElement("i", null),
              ),
              l.default.createElement(
                ce,
                {
                  req: "FR-3.1-004",
                  trk: Ke("Game Type options undefined"),
                  inline: !0,
                },
                l.default.createElement(nu, {
                  label: "Game type",
                  allLabel: "Game type",
                  groups: Ce,
                  value: h.gameTypes,
                  onChange: (L) => v({ gameTypes: L }),
                }),
              ),
              ea.order &&
                l.default.createElement(
                  l.default.Fragment,
                  null,
                  l.default.createElement(
                    ce,
                    {
                      req: "FR-3.1-005",
                      trk: Ke("Phase tags missing"),
                      inline: !0,
                    },
                    l.default.createElement(ka, {
                      label: "Device",
                      allLabel: "Device",
                      options: Rt(f.devices),
                      value: h.devices,
                      onChange: (L) => v({ devices: L }),
                    }),
                  ),
                  l.default.createElement(
                    ce,
                    { req: "FR-3.1-006", inline: !0 },
                    l.default.createElement(ka, {
                      search: !0,
                      label: "Currency",
                      allLabel: "Currency",
                      options: Rt(f.currencies),
                      value: h.currencies,
                      onChange: (L) => v({ currencies: L }),
                    }),
                  ),
                  l.default.createElement(
                    ce,
                    { req: "FR-3.1-007", inline: !0 },
                    l.default.createElement(ka, {
                      label: "Status",
                      allLabel: "Status",
                      options: Rt(f.statuses),
                      value: h.statuses,
                      onChange: (L) => v({ statuses: L }),
                    }),
                  ),
                ),
              ea.slot &&
                l.default.createElement(
                  ce,
                  {
                    req: "FR-3.1-014",
                    trk: Ke(
                      "Slot type options undefined",
                      "YoPlay / Slot type visibility",
                    ),
                    inline: !0,
                  },
                  l.default.createElement(ka, {
                    label: "Slot type",
                    allLabel: "Slot type",
                    options: Rt(f.slotTypes),
                    value: h.slotTypes,
                    onChange: (L) => v({ slotTypes: L }),
                  }),
                ),
              ea.yoplay &&
                l.default.createElement(
                  l.default.Fragment,
                  null,
                  l.default.createElement(
                    ce,
                    {
                      req: "FR-3.1-012",
                      trk: Ke("YoPlay / Slot type visibility"),
                      inline: !0,
                    },
                    l.default.createElement(ni, {
                      label: "Yoplay data category",
                      options: f.yoplayCategories,
                      value: h.yoplay,
                      defaultValue: "All",
                      onChange: (L) => v({ yoplay: L }),
                    }),
                  ),
                  l.default.createElement(
                    ce,
                    {
                      req: "FR-3.1-013",
                      trk: Ke("Apply Prod Stat"),
                      inline: !0,
                    },
                    l.default.createElement(ni, {
                      label: "Apply Prod Stat time range",
                      options: ["Option 1 (TBC)", "Option 2 (TBC)"],
                      value: h.prodStat,
                      defaultValue: null,
                      onChange: (L) => v({ prodStat: L }),
                    }),
                  ),
                ),
              R &&
                l.default.createElement(
                  Fe,
                  { kind: "ghost", onClick: x },
                  "Clear",
                ),
            ),
            l.default.createElement(
              ce,
              {
                req: ["FR-3.1-021", "FR-3.1-018", "FR-3.1-017"],
                trk: Ke("Reset removed"),
                inline: !0,
              },
              l.default.createElement(
                "div",
                { className: "actions" },
                l.default.createElement(
                  Fe,
                  { onClick: F, disabled: d.length > 0 || S === "loading" },
                  "Apply",
                ),
              ),
            ),
          ),
          d.map((L) =>
            l.default.createElement(G1, { key: L.msg, kind: "warn" }, L.msg),
          ),
          S === "results" &&
            I &&
            !pend &&
            I.unmatched &&
            I.unmatched.length > 0 &&
            Xt !== p.reqId &&
            l.default.createElement(
              "div",
              {
                className: "msg-bar",
                role: "status",
                "data-name":
                  "Message bar / Informative / Unmatched search terms",
              },
              l.default.createElement(
                "span",
                { className: "msg-bar-ic" },
                l.default.createElement(M.Info, { size: 24 }),
              ),
              l.default.createElement(
                "div",
                { className: "msg-bar-text" },
                l.default.createElement(
                  "p",
                  { className: "msg-bar-title" },
                  "Unmatched search terms (",
                  I.unmatched.length,
                  ")",
                ),
                l.default.createElement(
                  "p",
                  { className: "msg-bar-sub" },
                  "No records were found for ",
                  I.unmatched.map((L) => `\u2018${L}\u2019`).join(", "),
                  ".",
                ),
              ),
              l.default.createElement(
                "button",
                {
                  type: "button",
                  className: "icon-btn msg-bar-x",
                  "aria-label": "Dismiss",
                  onClick: () => wa(p.reqId),
                },
                l.default.createElement(M.X, { size: 20 }),
              ),
            ),
          l.default.createElement(
            ce,
            {
              req: ["FR-3.2-005", "FR-3.2-006", "FR-3.4-001", "FR-9-001"],
              trk: Ke("Toolbar layout", "Toolbar buttons in pre-search"),
            },
            l.default.createElement(
              "div",
              { className: "toolbar" },
              S === "loading"
                ? l.default.createElement(
                    "span",
                    { className: "muted" },
                    "Loading results...",
                  )
                : noPrev ? null : I
                  ? l.default.createElement(
                      "span",
                      { className: "result-count" },
                      "Result: ",
                      l.default.createElement("b", null, pend ? "-" : ku),
                      l.default.createElement(C3, {
                        text: "Financial figures may differ by up to 0.0001 due to rounding.",
                      }),
                    )
                  : l.default.createElement(
                      "span",
                      { className: "muted" },
                      "No search yet",
                    ),
              W &&
                !pend &&
                l.default.createElement(ni, {
                  chip: !1,
                  label: "Displayed as:",
                  title: "Displayed as",
                  options: ["CNY", "USD", "KRW", "Original"],
                  value: Zs,
                  onChange: (L) => w({ displayAs: L }),
                }),
              l.default.createElement("span", { className: "spacer" }),
              W &&
                !pend &&
                l.default.createElement(
                  l.default.Fragment,
                  null,
                  l.default.createElement(
                    "button",
                    {
                      className: "tool",
                      onClick: () =>
                        i({
                          text: "Export CSV is a stub in this prototype (FR-9). Export uses the current criteria and the selected timezone.",
                        }),
                    },
                    l.default.createElement(M.Download, { size: 14 }),
                    " Export",
                  ),
                  l.default.createElement(
                    "button",
                    {
                      className: "tool",
                      onClick: () => u({ type: "DLG", patch: { grand: !0 } }),
                    },
                    l.default.createElement(M.Table, { size: 14 }),
                    " Grand total",
                  ),
                ),
              l.default.createElement(
                "button",
                {
                  className: "tool tool-icon",
                  onClick: () => u({ type: "DLG", patch: { exchange: !0 } }),
                  "aria-label": "Exchange rate",
                  title: "Exchange rate",
                },
                l.default.createElement(M.Exchange, { size: 16 }),
              ),
            ),
          ),
          S === "error" &&
            !noPrev &&
            l.default.createElement(
              G1,
              {
                action: l.default.createElement(
                  Fe,
                  {
                    kind: "ghost",
                    onClick: () =>
                      w({
                        applied: H.applied,
                        sort: H.sort,
                        page: H.page,
                        displayAs: H.displayAs,
                      }),
                  },
                  "Retry",
                ),
              },
              z.code === 403
                ? z.message
                : `We could not load the results. ${z.message}.`,
              " ",
              G ? "Showing the previous results until a search succeeds." : "",
              " [copy TBC]",
            ),
          l.default.createElement(
            ce,
            {
              req: [
                "FR-3.2-001",
                "FR-3.2-002",
                "FR-3.3-001",
                "FR-7-001",
                "FR-7-002",
              ],
              trk: Ke(
                "Column pairing",
                "Column width rule",
                "Which marker applies",
                "Sort click cycle",
                "Sorting fallback",
                "Multi-level rows",
              ),
              className: "tbl-reg",
            },
            S === "pristine" &&
              l.default.createElement(
                "div",
                {
                  className: "empty-table",
                  "data-name": "Order history table / empty",
                },
                l.default.createElement(
                  "div",
                  { className: "empty-group" },
                  l.default.createElement("div", {
                    className: "empty-illus",
                    "aria-hidden": "true",
                    dangerouslySetInnerHTML: { __html: xc },
                  }),
                  l.default.createElement(
                    "p",
                    { className: "empty-title" },
                    "Apply filters to view records",
                  ),
                  l.default.createElement(
                    "p",
                    { className: "empty-sub" },
                    "Choose custom filters above, or quick load pre-selected criteria.",
                  ),
                ),
                l.default.createElement(
                  "button",
                  {
                    type: "button",
                    className: "btn-secondary-lg",
                    onClick: () => {
                      let L = Us();
                      (u({ type: "DRAFT", patch: L }), w({ applied: T(L) }));
                    },
                  },
                  "Apply defaults",
                ),
              ),
            noPrev &&
              l.default.createElement(
                "div",
                {
                  className: "empty-table",
                  "data-name": "Order history table / search failed",
                  role: "alert",
                },
                l.default.createElement(
                  "div",
                  { className: "empty-group" },
                  l.default.createElement("div", {
                    className: "empty-illus",
                    "aria-hidden": "true",
                    dangerouslySetInnerHTML: { __html: g1 },
                  }),
                  l.default.createElement(
                    "p",
                    { className: "empty-title" },
                    "Search failed",
                  ),
                  l.default.createElement(
                    "p",
                    { className: "empty-sub" },
                    "Something went wrong. Please try again.",
                  ),
                ),
                l.default.createElement(
                  "button",
                  {
                    type: "button",
                    className: "btn-secondary-lg",
                    onClick: () =>
                      w({
                        applied: H.applied,
                        sort: H.sort,
                        page: H.page,
                        displayAs: H.displayAs,
                      }),
                  },
                  "Retry",
                ),
              ),
            S === "empty" &&
              l.default.createElement(
                "div",
                {
                  className: "empty-table",
                  "data-name": "Order history table / no results",
                },
                l.default.createElement(
                  "div",
                  { className: "empty-group" },
                  l.default.createElement("div", {
                    className: "empty-illus",
                    "aria-hidden": "true",
                    dangerouslySetInnerHTML: { __html: y1 },
                  }),
                  l.default.createElement(
                    "p",
                    { className: "empty-title" },
                    "No results found",
                  ),
                  l.default.createElement(
                    "p",
                    { className: "empty-sub" },
                    "Adjust your search or filters and try again.",
                  ),
                ),
              ),
            S === "loading" &&
              l.default.createElement(O1, {
                columns: G
                  ? z1
                  : mu(
                      rr(H.applied ? H.applied.categories : []),
                      {
                        displayAs: Zs,
                        showMainOrderId:
                          !H.applied ||
                          !H.applied.categories.length ||
                          H.applied.categories.includes("Slots"),
                      },
                      a,
                      t.tz,
                      P,
                    ),
                rows: [],
                rowKey: () => 0,
                loading: !0,
                sort: null,
              }),
            B &&
              I.total > 0 &&
              l.default.createElement(
                "div",
                { className: S === "error" ? "dim" : "" },
                l.default.createElement(O1, {
                  columns: pend ? pendCols : z1,
                  rows: pend ? pendRows : G.rows,
                  rowKey: (L, N) => (pend ? `pend-${N}` : `${I.page}-${N}`),
                  sort: I.sort,
                  onSort: pend ? void 0 : ue,
                }),
              ),
          ),
          l.default.createElement("div", { style: { height: 120 } }),
          I &&
            S === "results" &&
            !pend &&
            l.default.createElement(
              ce,
              { req: "FR-7-001", inline: !0 },
              l.default.createElement(uu, {
                page: I.page,
                pages: I.pages,
                onPage: (L) => w({ page: L }),
              }),
            ),
          p.dlg.game &&
            l.default.createElement(v3, {
              scene: p.dlg.game,
              ctx: o,
              displayAs0: Zs,
              prefs: a,
              tz: t.tz,
              onClose: () => u({ type: "DLG", patch: { game: null } }),
            }),
          p.dlg.exchange &&
            l.default.createElement(k3, {
              tz: t.tz,
              ctx: o,
              onClose: () => u({ type: "DLG", patch: { exchange: !1 } }),
            }),
          p.dlg.grand &&
            H.applied &&
            l.default.createElement(b3, {
              query: H,
              ctx: o,
              prefs: a,
              onClose: () => u({ type: "DLG", patch: { grand: !1 } }),
            }),
          p.dlg.grand &&
            !H.applied &&
            l.default.createElement(
              li,
              {
                title: "Grand total",
                onClose: () => u({ type: "DLG", patch: { grand: !1 } }),
              },
              l.default.createElement(
                "div",
                { className: "muted pad" },
                "Apply a search first. The Grand total uses the applied filters.",
              ),
            ),
        )
      : l.default.createElement(
          "div",
          { className: "page-pad" },
          l.default.createElement(vt, { w: 220, h: 28 }),
          l.default.createElement("div", { style: { height: 16 } }),
          l.default.createElement(vt, { w: "100%", h: 44, r: 22 }),
          l.default.createElement("div", { style: { height: 16 } }),
          l.default.createElement(vt, { w: "70%", h: 32, r: 16 }),
        );
  }
  function x3({ onStart: e, onScenarios: t }) {
    let a = ga.filter((n) => n.status === "Agreed" && !n.prdVersionLanded),
      r = ga.filter((n) => n.status === "Open").length,
      i = ga.filter((n) => n.status === "Parked").length,
      s = yu.reduce((n, o) => ((n[o.scope] = (n[o.scope] || 0) + 1), n), {});
    return l.default.createElement(
      "div",
      { className: "intro" },
      l.default.createElement(
        "div",
        { className: "intro-card" },
        l.default.createElement(
          "span",
          { className: "eyebrow" },
          "Prototype v0.2",
        ),
        l.default.createElement("h1", null, "GDC back office: Order history"),
        l.default.createElement(
          "p",
          { className: "lead" },
          "A clickable prototype built from the PRD. The PRD is the single source of truth: anything not in the PRD is shown as a tagged assumption.",
        ),
        l.default.createElement(
          "div",
          { className: "intro-grid" },
          l.default.createElement(
            "div",
            { className: "box" },
            l.default.createElement("h3", null, "PRD implemented"),
            l.default.createElement(
              "div",
              { className: "big" },
              tr.prd.current,
            ),
            l.default.createElement(
              "div",
              { className: "muted" },
              "Dated ",
              tr.prd.history[0].date,
              " \xB7 page last updated ",
              tr.prd.pageLastUpdated,
            ),
            l.default.createElement(
              "div",
              { className: "muted" },
              "Data availability and query-limit doc ",
              tr.dataAvailabilityDoc.current,
            ),
            l.default.createElement(
              "div",
              { className: "muted" },
              "Config build ",
              h1.meta.configHash,
            ),
          ),
          l.default.createElement(
            "div",
            { className: "box" },
            l.default.createElement("h3", null, "Agreed, not yet in the PRD"),
            a.length === 0
              ? l.default.createElement(
                  "div",
                  { className: "muted" },
                  "None. No tracker row has PM status \u201CAgreed\u201D yet.",
                )
              : a.map((n) =>
                  l.default.createElement(
                    "div",
                    { key: n.id },
                    l.default.createElement("b", null, n.id),
                    " ",
                    n.title,
                  ),
                ),
            l.default.createElement(
              "div",
              { className: "muted spaced" },
              ga.length,
              " tracker rows: ",
              r,
              " open, ",
              i,
              " parked. Changes follow: tracker row, PM decision (Agreed), PRD updated, prototype follows.",
            ),
          ),
          l.default.createElement(
            "div",
            { className: "box" },
            l.default.createElement("h3", null, "What is built"),
            l.default.createElement(
              "div",
              { className: "muted" },
              s.main,
              " requirements in the main flow, ",
              s.stub,
              " stubs (CSV export, translation, module access), ",
              s.policy,
              " policy notes, ",
              s.excluded,
              " excluded (LCBO or Phase 1 only).",
            ),
            l.default.createElement(
              "div",
              { className: "muted spaced" },
              "Case A and B, filters, search tags, Apply, loading, results, sorting, pagination, empty, error, validation, and the Game result, Exchange rate and Grand total pop-ups. Sorting, totals and paging run in a mock API.",
            ),
          ),
          l.default.createElement(
            "div",
            { className: "box" },
            l.default.createElement("h3", null, "Known limits of this version"),
            Fc.map((n) =>
              l.default.createElement(
                "div",
                { key: n.id, className: "kd" },
                l.default.createElement("b", null, n.id),
                " ",
                n.item,
                ": ",
                n.detail,
              ),
            ),
            l.default.createElement(
              "div",
              { className: "kd" },
              l.default.createElement("b", null, "KD-006"),
              " Side-by-side check against Janus and LCBO is not done yet; chip, dialog and date picker measurements are approximated.",
            ),
            l.default.createElement(
              "div",
              { className: "kd" },
              l.default.createElement("b", null, "KD-007"),
              " Navigation follows the GDC-BO IA file. The logo is a text placeholder (IA uses a PlayTech asset; GDC logo not supplied). Language, My account and the other groups are stubs.",
            ),
          ),
        ),
        l.default.createElement(
          "div",
          { className: "intro-actions" },
          l.default.createElement(Fe, { onClick: e }, "Open the prototype"),
          l.default.createElement(
            Fe,
            { kind: "ghost", onClick: t },
            "Choose a scenario",
          ),
        ),
        l.default.createElement(
          "p",
          { className: "muted small" },
          "Use ",
          l.default.createElement("b", null, "Spec"),
          " to see requirement IDs on each region and ",
          l.default.createElement("b", null, "Assumptions"),
          " to see where the prototype filled a PRD gap. Try searching for the player \u201CDave\u201D.",
        ),
      ),
    );
  }
  function F3({ spec: e, onClose: t, feedback: a, addFeedback: r }) {
    let i = (0, l.useMemo)(
        () =>
          Array.from(
            new Map(e.req.flatMap((d) => f3(d)).map((d) => [d.id, d])).values(),
          ),
        [e],
      ),
      s = (0, l.useMemo)(
        () =>
          ga.filter(
            (d) =>
              e.trk.includes(d.id) || i.some((y) => y.tracker.includes(d.id)),
          ),
        [e, i],
      ),
      [n, o] = (0, l.useState)(""),
      [p, u] = (0, l.useState)("Tracker row"),
      [f, m] = (0, l.useState)(""),
      [g, C] = (0, l.useState)(!1),
      [b, w] = (0, l.useState)(!1),
      T = b ? i : i.slice(0, 40),
      h = ["requirement,type,note"].concat(
        a.map((d) => `${d.req},${d.kind},"${d.note.replace(/"/g, '""')}"`),
      ).join(`
`);
    return l.default.createElement(
      "aside",
      { className: "spec-panel" },
      l.default.createElement(
        "div",
        { className: "spec-head" },
        l.default.createElement("strong", null, "Spec"),
        l.default.createElement(
          "button",
          { className: "icon-btn", onClick: t, "aria-label": "Close spec" },
          l.default.createElement(M.X, { size: 16 }),
        ),
      ),
      l.default.createElement(
        "div",
        { className: "spec-body" },
        s.length > 0 &&
          l.default.createElement(
            l.default.Fragment,
            null,
            l.default.createElement("h4", null, "Assumptions and tracker rows"),
            s.map((d) =>
              l.default.createElement(
                "div",
                { key: d.id, className: "trk" },
                l.default.createElement(
                  "div",
                  null,
                  l.default.createElement("b", null, d.id),
                  " ",
                  l.default.createElement(
                    "span",
                    { className: `pill pill-${d.severity.toLowerCase()}` },
                    d.severity,
                  ),
                  " ",
                  l.default.createElement(
                    "span",
                    { className: "pill" },
                    d.type,
                  ),
                  " ",
                  l.default.createElement(
                    "span",
                    { className: "pill" },
                    d.status,
                  ),
                ),
                l.default.createElement(
                  "div",
                  { className: "trk-title" },
                  d.title,
                ),
                l.default.createElement(
                  "div",
                  { className: "muted" },
                  d.prototypeAssumption,
                ),
                l.default.createElement(
                  "div",
                  { className: "muted" },
                  "Proposed: ",
                  d.proposedResolution,
                ),
              ),
            ),
          ),
        l.default.createElement("h4", null, "Requirements (", i.length, ")"),
        T.map((d) =>
          l.default.createElement(
            "div",
            { key: d.id, className: `rq rq-${d.status}` },
            l.default.createElement(
              "div",
              null,
              l.default.createElement("code", null, d.id),
              " ",
              l.default.createElement("span", { className: "pill" }, d.scope),
              " ",
              d.status !== "clear" &&
                l.default.createElement(
                  "span",
                  { className: "pill" },
                  d.status,
                ),
              " ",
              d.tracker.map((y) =>
                l.default.createElement(
                  "span",
                  { key: y, className: "pill pill-trk" },
                  y,
                ),
              ),
            ),
            l.default.createElement("div", null, d.text),
          ),
        ),
        i.length > 40 &&
          !b &&
          l.default.createElement(
            Fe,
            { kind: "ghost", onClick: () => w(!0) },
            "Show all ",
            i.length,
          ),
        l.default.createElement("h4", null, "Feedback on a requirement"),
        l.default.createElement(
          "select",
          { value: n, onChange: (d) => o(d.target.value) },
          l.default.createElement(
            "option",
            { value: "" },
            "Choose a requirement ID",
          ),
          i.map((d) =>
            l.default.createElement("option", { key: d.id, value: d.id }, d.id),
          ),
        ),
        l.default.createElement(
          "select",
          { value: p, onChange: (d) => u(d.target.value) },
          l.default.createElement("option", null, "Tracker row"),
          l.default.createElement("option", null, "No change"),
        ),
        l.default.createElement("textarea", {
          placeholder:
            "What did you notice? If nothing needs to change, say why.",
          value: f,
          onChange: (d) => m(d.target.value),
        }),
        l.default.createElement(
          Fe,
          {
            disabled: !n || !f.trim(),
            onClick: () => {
              (r({ req: n, kind: p, note: f.trim() }), m(""));
            },
          },
          "Save feedback",
        ),
        a.length > 0 &&
          l.default.createElement(
            l.default.Fragment,
            null,
            l.default.createElement(
              "div",
              { className: "muted spaced" },
              a.length,
              " saved on this device (not yet in the tracker)",
            ),
            l.default.createElement(
              Fe,
              { kind: "ghost", onClick: () => C(!g) },
              g ? "Hide" : "Show",
              " as CSV to paste",
            ),
            g &&
              l.default.createElement("textarea", {
                readOnly: !0,
                rows: 6,
                value: h,
                onFocus: (d) => d.target.select(),
              }),
          ),
      ),
    );
  }
  function S3({
    onClose: e,
    presets: t,
    scenario: a,
    setScenario: r,
    prefs: i,
    setPrefs: s,
    assumptions: n,
    setAssumptions: o,
    scenarioApi: p,
  }) {
    let u = t.reduce(
      (f, m) => ((f[m.group] = f[m.group] || []).push(m), f),
      {},
    );
    return l.default.createElement(
      "aside",
      { className: "spec-panel scen-panel" },
      l.default.createElement(
        "div",
        { className: "spec-head" },
        l.default.createElement("strong", null, "Scenarios and settings"),
        l.default.createElement(
          "button",
          { className: "icon-btn", onClick: e, "aria-label": "Close" },
          l.default.createElement(M.X, { size: 16 }),
        ),
      ),
      l.default.createElement(
        "div",
        { className: "spec-body" },
        Object.entries(u).map(([f, m]) =>
          l.default.createElement(
            "div",
            { key: f },
            l.default.createElement("h4", null, f),
            m.map((g) =>
              l.default.createElement(
                "button",
                { key: g.id, className: "preset", onClick: () => g.fn() },
                l.default.createElement("span", null, g.label),
                l.default.createElement("em", null, g.hint),
              ),
            ),
          ),
        ),
        l.default.createElement("h4", null, "User and environment"),
        l.default.createElement(
          "label",
          { className: "row-l" },
          "User role",
          l.default.createElement(
            "select",
            { value: a.role, onChange: (f) => p.setRole(f.target.value) },
            Object.entries(pt).map(([f, m]) =>
              l.default.createElement("option", { key: f, value: f }, m.label),
            ),
          ),
        ),
        l.default.createElement(
          "label",
          { className: "row-l" },
          "Timezone",
          l.default.createElement(
            "select",
            { value: a.tz, onChange: (f) => r({ ...a, tz: f.target.value }) },
            Object.keys(ne).map((f) =>
              l.default.createElement(
                "option",
                { key: f, value: f },
                ne[f].label,
              ),
            ),
          ),
        ),
        l.default.createElement(
          "label",
          { className: "row-l" },
          "Mock API speed",
          l.default.createElement(
            "select",
            { value: a.speed, onChange: (f) => p.setSpeed(f.target.value) },
            l.default.createElement("option", { value: "fast" }, "Fast"),
            l.default.createElement("option", { value: "normal" }, "Normal"),
            l.default.createElement("option", { value: "slow" }, "Slow"),
          ),
        ),
        l.default.createElement(
          "div",
          { className: "row-l" },
          "Failure injection",
          l.default.createElement(
            "span",
            null,
            l.default.createElement(
              Fe,
              {
                kind: "ghost",
                onClick: () => {
                  Y.failSearch = 1;
                },
              },
              "Fail next search",
            ),
            l.default.createElement(
              Fe,
              {
                kind: "ghost",
                onClick: () => {
                  Y.failPopup = 1;
                },
              },
              "Fail next pop-up",
            ),
            l.default.createElement(
              Fe,
              {
                kind: "ghost",
                onClick: () => {
                  Y.failTable = 1;
                },
              },
              "Fail one pop-up table",
            ),
          ),
        ),
        l.default.createElement(
          "label",
          { className: "check-row" },
          l.default.createElement("input", {
            type: "checkbox",
            checked: a.thirdParty,
            onChange: (f) => p.setThirdParty(f.target.checked),
          }),
          " Game result 3rd-party API is ready",
        ),
        l.default.createElement("h4", null, "Preferences (prototype only)"),
        l.default.createElement(
          "label",
          { className: "row-l" },
          "Decimal places",
          l.default.createElement(
            "select",
            {
              value: i.decimals,
              onChange: (f) => s({ ...i, decimals: +f.target.value }),
            },
            [0, 1, 2, 3, 4].map((f) =>
              l.default.createElement("option", { key: f }, f),
            ),
          ),
        ),
        l.default.createElement(
          "label",
          { className: "row-l" },
          "Negative format",
          l.default.createElement(
            "select",
            { value: i.neg, onChange: (f) => s({ ...i, neg: f.target.value }) },
            l.default.createElement("option", { value: "-" }, "-1,234.00"),
            l.default.createElement("option", { value: "()" }, "(1,234.00)"),
          ),
        ),
        l.default.createElement(
          "label",
          { className: "check-row" },
          l.default.createElement("input", {
            type: "checkbox",
            checked: i.negColour,
            onChange: (f) => s({ ...i, negColour: f.target.checked }),
          }),
          " Negative values in colour",
        ),
        l.default.createElement("h4", null, "Assumption switches"),
        l.default.createElement(
          "label",
          { className: "check-row" },
          l.default.createElement("input", {
            type: "checkbox",
            checked: n.nameLink,
            onChange: (f) => o({ ...n, nameLink: f.target.checked }),
          }),
          " Player name also opens Game result (",
          hu("What opens the Game result"),
          ")",
        ),
      ),
    );
  }
  var I1 = [
      {
        key: "order",
        label: "Order History",
        icon: "GdcOrderHistory",
        children: [
          { key: "oh", label: "Order history" },
          { key: "th", label: "Transaction history", stub: !0 },
        ],
      },
      {
        key: "fin",
        label: "Finance Management",
        icon: "GdcFinance",
        children: [],
      },
      {
        key: "sys",
        label: "System Management",
        icon: "GdcSystem",
        children: [],
      },
    ],
    D3 = { root: "All PIDs", cs: "9 PIDs", operator: "2 PIDs" };
  var railSvg = {"logo": "<svg width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M18.108 3C18.4228 3 18.7353 3.01031 19.0454 3.02885V21.6923H32.875C31.2044 28.191 25.2269 33 18.108 33C9.69504 33 2.875 26.2843 2.875 18C2.875 9.71573 9.69504 3 18.108 3ZM13.0529 23.5385C13.362 24.9734 13.7884 26.2845 14.3171 27.4002C15.1568 29.172 16.1191 30.1974 17.0241 30.6472C17.0728 30.6512 17.1217 30.6546 17.1706 30.6581V23.5385H13.0529ZM19.0454 30.6581C19.0946 30.6546 19.1437 30.6504 19.1928 30.6463C19.4543 30.5163 19.7242 30.3399 19.9965 30.1019C20.6695 29.5137 21.3256 28.6098 21.8988 27.4002C22.4205 26.2994 22.85 24.9919 23.1631 23.5385H19.0454V30.6581ZM6.50748 23.5385C7.94628 26.4552 10.4861 28.7473 13.5948 29.8918C13.2387 29.3714 12.9112 28.7975 12.619 28.1809C11.9759 26.8239 11.4783 25.2441 11.1387 23.5385H6.50748ZM25.0773 23.5385C24.736 25.2528 24.2366 26.8313 23.597 28.1809C23.3028 28.8017 22.9759 29.374 22.6229 29.8909C25.7308 28.7462 28.27 26.4546 29.7085 23.5385H25.0773ZM5.77329 14.3077C5.41305 15.4761 5.21854 16.7157 5.21854 18C5.21854 19.2843 5.41305 20.5239 5.77329 21.6923H10.8412C10.6891 20.4931 10.6087 19.2527 10.6087 18C10.6087 16.7473 10.6891 15.5069 10.8412 14.3077H5.77329ZM12.7307 14.3077C12.5698 15.4923 12.4835 16.734 12.4835 18C12.4835 19.266 12.5698 20.5077 12.7307 21.6923H17.1706V14.3077H12.7307ZM13.5948 6.10727C10.486 7.25174 7.94633 9.54471 6.50748 12.4615H11.1387C11.4783 10.7559 11.9759 9.17606 12.619 7.81911C12.9113 7.20229 13.2385 6.62785 13.5948 6.10727ZM17.0223 5.35276C16.1177 5.80305 15.1563 6.82897 14.3171 8.59976C13.7884 9.71551 13.362 11.0265 13.0529 12.4615H17.1706V5.34105C17.121 5.34455 17.0716 5.34871 17.0223 5.35276Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"url(#rl0)\"/><rect x=\"24.875\" y=\"8\" width=\"2\" height=\"2\" fill=\"#035E96\"/><rect x=\"21.875\" y=\"5\" width=\"3\" height=\"3\" fill=\"#035E96\"/><rect x=\"26.875\" y=\"19\" width=\"3\" height=\"3\" fill=\"#035E96\"/><rect x=\"14.875\" y=\"11\" width=\"10\" height=\"4\" fill=\"url(#rl1)\"/><rect x=\"22.875\" y=\"16\" width=\"2\" height=\"3\" fill=\"#035E96\"/><rect x=\"29.875\" y=\"16\" width=\"3\" height=\"3\" fill=\"#0972E2\"/><rect x=\"25.875\" y=\"12\" width=\"4\" height=\"4\" fill=\"#0972E2\"/><rect x=\"27.875\" y=\"3\" width=\"5\" height=\"5\" fill=\"#0972E2\"/><defs><linearGradient id=\"rl0\" x1=\"17.875\" y1=\"2.30769\" x2=\"17.875\" y2=\"33.6923\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0.65\" stop-color=\"#06396E\"/><stop offset=\"1\" stop-color=\"#0972E2\"/></linearGradient><linearGradient id=\"rl1\" x1=\"29.875\" y1=\"15\" x2=\"13.875\" y2=\"15\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#0972E2\"/><stop offset=\"1\" stop-color=\"white\"/></linearGradient></defs></svg>", "nav": ["<svg width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 8C0 3.58172 3.58172 0 8 0H28C32.4183 0 36 3.58172 36 8V28C36 32.4183 32.4183 36 28 36H8C3.58172 36 0 32.4183 0 28V8Z\" fill=\"#0972E2\" fill-opacity=\"0.12\"/><path d=\"M14.5 18H17.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke=\"#0972E2\"/><path d=\"M14.5 15.2998H17.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke=\"#0972E2\"/><path d=\"M19 9.75C19.0481 9.75 19.095 9.75502 19.1406 9.76367C19.1435 9.76422 19.1465 9.76406 19.1494 9.76465C19.1611 9.76702 19.1721 9.77248 19.1836 9.77539C19.2194 9.78446 19.2551 9.79343 19.2891 9.80762C19.3158 9.81881 19.3401 9.83453 19.3652 9.84863C19.3824 9.85825 19.4006 9.86598 19.417 9.87695C19.4552 9.90258 19.4906 9.93184 19.5234 9.96387C19.5256 9.96596 19.5282 9.96761 19.5303 9.96973L23.0303 13.4697C23.166 13.6054 23.25 13.7929 23.25 14V17.1572C25.4066 17.7123 27 19.6702 27 22C27 24.7614 24.7614 27 22 27C21.0333 27 20.1311 26.725 19.3662 26.25H13C12.3096 26.25 11.75 25.6903 11.75 25V11C11.75 10.3096 12.3096 9.75 13 9.75H19ZM22 18.5C20.067 18.5 18.5 20.067 18.5 22C18.5 23.933 20.067 25.5 22 25.5C23.933 25.5 25.5 23.933 25.5 22C25.5 20.067 23.933 18.5 22 18.5ZM13.25 24.75H17.8242C17.3036 23.961 17 23.016 17 22C17 19.3224 19.1047 17.1361 21.75 17.0059V14.75H19C18.5858 14.75 18.25 14.4142 18.25 14V11.25H13.25V24.75ZM19.75 13.25H20.6895L19.75 12.3105V13.25Z\" fill=\"#0972E2\"/><path d=\"M22 20.0996V21.9996L23.2 23.1996\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"#0972E2\"/><path d=\"M32.3974 16.1383C32.6602 16.3972 32.9386 16.6906 33.1558 16.9695C33.264 17.1084 33.3687 17.2586 33.4493 17.4103C33.5128 17.5298 33.5918 17.7056 33.6106 17.9086L33.615 17.9972L33.6106 18.0858C33.5919 18.2889 33.5128 18.4646 33.4493 18.5842C33.3687 18.7358 33.264 18.8861 33.1558 19.025C32.9386 19.3038 32.6602 19.5973 32.3974 19.8561C32.1315 20.1179 31.8674 20.358 31.6709 20.5319C31.5724 20.6191 31.49 20.6903 31.432 20.74C31.403 20.7649 31.3798 20.7845 31.3639 20.798C31.3559 20.8047 31.3498 20.81 31.3454 20.8137C31.3433 20.8155 31.3416 20.8168 31.3404 20.8178L31.3385 20.8197H31.3381C31.0555 21.0557 30.6352 21.0181 30.3992 20.7356C30.1631 20.4531 30.2009 20.0326 30.4834 19.7965L30.4841 19.7958C30.4849 19.7952 30.4861 19.794 30.4878 19.7926C30.4912 19.7898 30.4966 19.7855 30.5035 19.7797C30.5173 19.768 30.5379 19.7502 30.5644 19.7275C30.6178 19.6818 30.6949 19.6154 30.7873 19.5337C30.9728 19.3694 31.2184 19.1458 31.4619 18.906C31.7083 18.6633 31.9391 18.417 32.1039 18.2055C32.1697 18.121 32.2175 18.0511 32.2498 17.997C32.2175 17.9429 32.1696 17.8733 32.1039 17.7889C31.9391 17.5774 31.7083 17.3311 31.4619 17.0885C31.2184 16.8486 30.9728 16.625 30.7873 16.4608C30.6949 16.379 30.618 16.3124 30.5647 16.2667C30.5381 16.244 30.5173 16.2264 30.5035 16.2147C30.4966 16.2089 30.4912 16.2046 30.4878 16.2018C30.4861 16.2004 30.4849 16.1992 30.4841 16.1986L30.4834 16.1979C30.2009 15.9619 30.1631 15.5414 30.3992 15.2588C30.6352 14.9763 31.0558 14.9385 31.3383 15.1745L31.3404 15.1766C31.3416 15.1776 31.3433 15.179 31.3454 15.1808C31.3498 15.1844 31.3559 15.1897 31.3639 15.1964C31.3798 15.2099 31.403 15.2295 31.432 15.2544C31.49 15.3041 31.5724 15.3753 31.6709 15.4625C31.8674 15.6364 32.1316 15.8765 32.3974 16.1383Z\" fill=\"#505258\"/></svg>", "<svg width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M23.833 9.04199C25.0987 9.04199 26.125 10.0683 26.125 11.334V23.9619C26.125 25.5491 24.55 26.6568 23.0566 26.1191L21.7559 25.6504C21.5017 25.5589 21.2219 25.5698 20.9756 25.6807L18.9404 26.5957C18.3425 26.8647 17.6575 26.8647 17.0596 26.5957L15.0244 25.6807C14.7781 25.5698 14.4983 25.5589 14.2441 25.6504L12.9434 26.1191C11.45 26.6568 9.875 25.5491 9.875 23.9619V11.334C9.875 10.0683 10.9013 9.04199 12.167 9.04199H23.833ZM12.167 10.292C11.5917 10.292 11.125 10.7587 11.125 11.334V23.9619C11.125 24.6832 11.8408 25.1864 12.5195 24.9424L13.8213 24.4746C14.3803 24.2734 14.9953 24.2964 15.5371 24.54L17.5732 25.4561C17.8449 25.5781 18.1561 25.5783 18.4277 25.4561L20.4629 24.54C21.0047 24.2964 21.6197 24.2734 22.1787 24.4746L23.4805 24.9424C24.1592 25.1864 24.875 24.6832 24.875 23.9619V11.334C24.875 10.7587 24.4083 10.292 23.833 10.292H12.167ZM18.001 12.792C18.346 12.7922 18.626 13.0719 18.626 13.417V13.7178C20.0015 13.9329 20.795 15.0708 20.9014 15.8896C20.9454 16.2317 20.7034 16.5444 20.3613 16.5889C20.0195 16.633 19.707 16.3925 19.6621 16.0508C19.6149 15.6876 19.1172 14.9329 18.1572 14.9326C16.8945 14.9326 16.5041 15.6094 16.458 15.7578L16.4541 15.7715L16.4492 15.7852C16.3876 15.9564 16.3784 16.19 16.4736 16.3623C16.5476 16.4959 16.7722 16.749 17.5293 16.8027C18.619 16.88 19.5384 16.9865 20.1631 17.3145C20.5043 17.4936 20.7859 17.7508 20.957 18.1162C21.1222 18.469 21.1568 18.8626 21.123 19.2676C21.0475 20.1737 20.5746 20.7705 19.9512 21.1055C19.5312 21.3309 19.06 21.4286 18.626 21.46V21.75C18.626 22.0951 18.346 22.3748 18.001 22.375C17.6558 22.375 17.376 22.0952 17.376 21.75V21.3838C16.9867 21.3099 16.5746 21.1864 16.2012 20.998C15.5695 20.6794 14.9237 20.105 14.876 19.1787C14.8583 18.834 15.124 18.5402 15.4688 18.5225C15.8131 18.5052 16.1062 18.7699 16.124 19.1143C16.1389 19.4035 16.329 19.6636 16.7637 19.8828C17.1966 20.1011 17.7515 20.208 18.1768 20.2217C18.6145 20.2358 19.0473 20.1723 19.3594 20.0049C19.6324 19.8583 19.8396 19.6233 19.8779 19.1631C19.901 18.8851 19.8655 18.7326 19.8252 18.6465C19.7908 18.5731 19.7295 18.4983 19.582 18.4209C19.2294 18.2358 18.5847 18.1309 17.4414 18.0498C16.4126 17.9769 15.7225 17.5864 15.3799 16.9668C15.0661 16.3989 15.1286 15.7845 15.2637 15.3896C15.2646 15.3867 15.2657 15.3838 15.2666 15.3809C15.2687 15.3748 15.2703 15.3683 15.2725 15.3623H15.2734C15.4665 14.7783 16.1264 13.9933 17.376 13.7559V13.417C17.376 13.0718 17.6558 12.792 18.001 12.792Z\" fill=\"#292A2E\"/><path d=\"M32.3974 16.1383C32.6602 16.3972 32.9386 16.6906 33.1558 16.9695C33.264 17.1084 33.3687 17.2586 33.4493 17.4103C33.5128 17.5298 33.5918 17.7056 33.6106 17.9086L33.615 17.9972L33.6106 18.0858C33.5919 18.2889 33.5128 18.4646 33.4493 18.5842C33.3687 18.7358 33.264 18.8861 33.1558 19.025C32.9386 19.3038 32.6602 19.5973 32.3974 19.8561C32.1315 20.1179 31.8674 20.358 31.6709 20.5319C31.5724 20.6191 31.49 20.6903 31.432 20.74C31.403 20.7649 31.3798 20.7845 31.3639 20.798C31.3559 20.8047 31.3498 20.81 31.3454 20.8137C31.3433 20.8155 31.3416 20.8168 31.3404 20.8178L31.3385 20.8197H31.3381C31.0555 21.0557 30.6352 21.0181 30.3992 20.7356C30.1631 20.4531 30.2009 20.0326 30.4834 19.7965L30.4841 19.7958C30.4849 19.7952 30.4861 19.794 30.4878 19.7926C30.4912 19.7898 30.4966 19.7855 30.5035 19.7797C30.5173 19.768 30.5379 19.7502 30.5644 19.7275C30.6178 19.6818 30.6949 19.6154 30.7873 19.5337C30.9728 19.3694 31.2184 19.1458 31.4619 18.906C31.7083 18.6633 31.9391 18.417 32.1039 18.2055C32.1697 18.121 32.2175 18.0511 32.2498 17.997C32.2175 17.9429 32.1696 17.8733 32.1039 17.7889C31.9391 17.5774 31.7083 17.3311 31.4619 17.0885C31.2184 16.8486 30.9728 16.625 30.7873 16.4608C30.6949 16.379 30.618 16.3124 30.5647 16.2667C30.5381 16.244 30.5173 16.2264 30.5035 16.2147C30.4966 16.2089 30.4912 16.2046 30.4878 16.2018C30.4861 16.2004 30.4849 16.1992 30.4841 16.1986L30.4834 16.1979C30.2009 15.9619 30.1631 15.5414 30.3992 15.2588C30.6352 14.9763 31.0558 14.9385 31.3383 15.1745L31.3404 15.1766C31.3416 15.1776 31.3433 15.179 31.3454 15.1808C31.3498 15.1844 31.3559 15.1897 31.3639 15.1964C31.3798 15.2099 31.403 15.2295 31.432 15.2544C31.49 15.3041 31.5724 15.3753 31.6709 15.4625C31.8674 15.6364 32.1316 15.8765 32.3974 16.1383Z\" fill=\"#505258\"/></svg>", "<svg width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M19.667 13.8333C19.667 15.6743 18.1746 17.1667 16.3337 17.1667C14.4927 17.1667 13.0003 15.6743 13.0003 13.8333C13.0003 11.9924 14.4927 10.5 16.3337 10.5C18.1746 10.5 19.667 11.9924 19.667 13.8333ZM18.417 13.8333C18.417 14.9839 17.4842 15.9167 16.3337 15.9167C15.1831 15.9167 14.2503 14.9839 14.2503 13.8333C14.2503 12.6827 15.1831 11.75 16.3337 11.75C17.4842 11.75 18.417 12.6827 18.417 13.8333Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"#292A2E\"/><path d=\"M23.0003 22.3055C23.0003 21.9444 22.8872 21.5895 22.6516 21.3158C21.1234 19.5407 18.8597 18.4167 16.3337 18.4167C13.8075 18.4167 11.544 19.5407 10.0157 21.3158C9.78013 21.5895 9.66699 21.9444 9.66699 22.3055V23.8333C9.66699 24.7538 10.4132 25.5 11.3337 25.5H21.3337C22.2542 25.5 23.0003 24.7538 23.0003 23.8333V22.3055ZM21.3337 24.25C21.5637 24.25 21.7503 24.0634 21.7503 23.8333V22.3055C21.7503 22.1987 21.7171 22.1462 21.7043 22.1313C20.4034 20.6202 18.4806 19.6667 16.3337 19.6667C14.1867 19.6667 12.2639 20.6202 10.963 22.1313C10.9503 22.1462 10.917 22.1987 10.917 22.3055V23.8333C10.917 24.0634 11.1035 24.25 11.3337 24.25H21.3337Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"#292A2E\"/><path d=\"M24.667 18.8333C24.3218 18.8333 24.042 18.5535 24.042 18.2083V16.125H21.9587C21.6135 16.125 21.3337 15.8452 21.3337 15.5C21.3337 15.1548 21.6135 14.875 21.9587 14.875H24.042V12.7917C24.042 12.4465 24.3218 12.1667 24.667 12.1667C25.0122 12.1667 25.292 12.4465 25.292 12.7917V14.875H27.3753C27.7205 14.875 28.0003 15.1548 28.0003 15.5C28.0003 15.8452 27.7205 16.125 27.3753 16.125H25.292V18.2083C25.292 18.5535 25.0122 18.8333 24.667 18.8333Z\" fill=\"#292A2E\"/><path d=\"M32.3974 16.1383C32.6602 16.3972 32.9386 16.6906 33.1558 16.9695C33.264 17.1084 33.3687 17.2586 33.4493 17.4103C33.5128 17.5298 33.5918 17.7056 33.6106 17.9086L33.615 17.9972L33.6106 18.0858C33.5919 18.2889 33.5128 18.4646 33.4493 18.5842C33.3687 18.7358 33.264 18.8861 33.1558 19.025C32.9386 19.3038 32.6602 19.5973 32.3974 19.8561C32.1315 20.1179 31.8674 20.358 31.6709 20.5319C31.5724 20.6191 31.49 20.6903 31.432 20.74C31.403 20.7649 31.3798 20.7845 31.3639 20.798C31.3559 20.8047 31.3498 20.81 31.3454 20.8137C31.3433 20.8155 31.3416 20.8168 31.3404 20.8178L31.3385 20.8197H31.3381C31.0555 21.0557 30.6352 21.0181 30.3992 20.7356C30.1631 20.4531 30.2009 20.0326 30.4834 19.7965L30.4841 19.7958C30.4849 19.7952 30.4861 19.794 30.4878 19.7926C30.4912 19.7898 30.4966 19.7855 30.5035 19.7797C30.5173 19.768 30.5379 19.7502 30.5644 19.7275C30.6178 19.6818 30.6949 19.6154 30.7873 19.5337C30.9728 19.3694 31.2184 19.1458 31.4619 18.906C31.7083 18.6633 31.9391 18.417 32.1039 18.2055C32.1697 18.121 32.2175 18.0511 32.2498 17.997C32.2175 17.9429 32.1696 17.8733 32.1039 17.7889C31.9391 17.5774 31.7083 17.3311 31.4619 17.0885C31.2184 16.8486 30.9728 16.625 30.7873 16.4608C30.6949 16.379 30.618 16.3124 30.5647 16.2667C30.5381 16.244 30.5173 16.2264 30.5035 16.2147C30.4966 16.2089 30.4912 16.2046 30.4878 16.2018C30.4861 16.2004 30.4849 16.1992 30.4841 16.1986L30.4834 16.1979C30.2009 15.9619 30.1631 15.5414 30.3992 15.2588C30.6352 14.9763 31.0558 14.9385 31.3383 15.1745L31.3404 15.1766C31.3416 15.1776 31.3433 15.179 31.3454 15.1808C31.3498 15.1844 31.3559 15.1897 31.3639 15.1964C31.3798 15.2099 31.403 15.2295 31.432 15.2544C31.49 15.3041 31.5724 15.3753 31.6709 15.4625C31.8674 15.6364 32.1316 15.8765 32.3974 16.1383Z\" fill=\"#505258\"/></svg>"], "portal": "<svg width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path transform=\"translate(0 0)\" d=\"M13.4167 9.875C13.9888 9.875 14.4649 9.8742 14.849 9.91325C15.2435 9.95338 15.6095 10.0411 15.9395 10.2616C16.1897 10.4288 16.4046 10.6437 16.5718 10.8939C16.7922 11.2238 16.88 11.5899 16.9201 11.9844C16.9591 12.3685 16.9583 12.8446 16.9583 13.4167C16.9583 13.9888 16.9591 14.4649 16.9201 14.849C16.88 15.2435 16.7922 15.6095 16.5718 15.9395C16.4046 16.1897 16.1897 16.4046 15.9395 16.5718C15.6095 16.7922 15.2435 16.88 14.849 16.9201C14.4649 16.9591 13.9888 16.9583 13.4167 16.9583C12.8446 16.9583 12.3685 16.9591 11.9844 16.9201C11.5899 16.88 11.2238 16.7922 10.8939 16.5718C10.6437 16.4046 10.4288 16.1897 10.2616 15.9395C10.0411 15.6095 9.95338 15.2435 9.91325 14.849C9.8742 14.4649 9.875 13.9888 9.875 13.4167C9.875 12.8446 9.8742 12.3685 9.91325 11.9844C9.95338 11.5899 10.0411 11.2238 10.2616 10.8939C10.4288 10.6437 10.6437 10.4288 10.8939 10.2616C11.2238 10.0411 11.5899 9.95338 11.9844 9.91325C12.3685 9.8742 12.8446 9.875 13.4167 9.875ZM13.4167 11.125C12.8185 11.125 12.4167 11.1256 12.1105 11.1567C11.8149 11.1868 11.6784 11.2404 11.5881 11.3008C11.4743 11.3768 11.3768 11.4743 11.3008 11.5881C11.2404 11.6784 11.1868 11.8149 11.1567 12.1105C11.1256 12.4167 11.125 12.8185 11.125 13.4167C11.125 14.0149 11.1256 14.4167 11.1567 14.7228C11.1868 15.0184 11.2404 15.1549 11.3008 15.2453C11.3768 15.359 11.4743 15.4566 11.5881 15.5326C11.6784 15.5929 11.8149 15.6465 12.1105 15.6766C12.4167 15.7077 12.8185 15.7083 13.4167 15.7083C14.0149 15.7083 14.4167 15.7077 14.7228 15.6766C15.0184 15.6465 15.1549 15.5929 15.2453 15.5326C15.359 15.4566 15.4566 15.359 15.5326 15.2453C15.5929 15.1549 15.6465 15.0184 15.6766 14.7228C15.7077 14.4167 15.7083 14.0149 15.7083 13.4167C15.7083 12.8185 15.7077 12.4167 15.6766 12.1105C15.6465 11.8149 15.5929 11.6784 15.5326 11.5881C15.4566 11.4743 15.359 11.3768 15.2453 11.3008C15.1549 11.2404 15.0184 11.1868 14.7228 11.1567C14.4167 11.1256 14.0149 11.125 13.4167 11.125Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"#292A2E\"/><path transform=\"translate(9.1667 0)\" d=\"M13.4167 9.875C13.9888 9.875 14.4649 9.8742 14.849 9.91325C15.2435 9.95338 15.6095 10.0411 15.9395 10.2616C16.1897 10.4288 16.4046 10.6437 16.5718 10.8939C16.7922 11.2238 16.88 11.5899 16.9201 11.9844C16.9591 12.3685 16.9583 12.8446 16.9583 13.4167C16.9583 13.9888 16.9591 14.4649 16.9201 14.849C16.88 15.2435 16.7922 15.6095 16.5718 15.9395C16.4046 16.1897 16.1897 16.4046 15.9395 16.5718C15.6095 16.7922 15.2435 16.88 14.849 16.9201C14.4649 16.9591 13.9888 16.9583 13.4167 16.9583C12.8446 16.9583 12.3685 16.9591 11.9844 16.9201C11.5899 16.88 11.2238 16.7922 10.8939 16.5718C10.6437 16.4046 10.4288 16.1897 10.2616 15.9395C10.0411 15.6095 9.95338 15.2435 9.91325 14.849C9.8742 14.4649 9.875 13.9888 9.875 13.4167C9.875 12.8446 9.8742 12.3685 9.91325 11.9844C9.95338 11.5899 10.0411 11.2238 10.2616 10.8939C10.4288 10.6437 10.6437 10.4288 10.8939 10.2616C11.2238 10.0411 11.5899 9.95338 11.9844 9.91325C12.3685 9.8742 12.8446 9.875 13.4167 9.875ZM13.4167 11.125C12.8185 11.125 12.4167 11.1256 12.1105 11.1567C11.8149 11.1868 11.6784 11.2404 11.5881 11.3008C11.4743 11.3768 11.3768 11.4743 11.3008 11.5881C11.2404 11.6784 11.1868 11.8149 11.1567 12.1105C11.1256 12.4167 11.125 12.8185 11.125 13.4167C11.125 14.0149 11.1256 14.4167 11.1567 14.7228C11.1868 15.0184 11.2404 15.1549 11.3008 15.2453C11.3768 15.359 11.4743 15.4566 11.5881 15.5326C11.6784 15.5929 11.8149 15.6465 12.1105 15.6766C12.4167 15.7077 12.8185 15.7083 13.4167 15.7083C14.0149 15.7083 14.4167 15.7077 14.7228 15.6766C15.0184 15.6465 15.1549 15.5929 15.2453 15.5326C15.359 15.4566 15.4566 15.359 15.5326 15.2453C15.5929 15.1549 15.6465 15.0184 15.6766 14.7228C15.7077 14.4167 15.7083 14.0149 15.7083 13.4167C15.7083 12.8185 15.7077 12.4167 15.6766 12.1105C15.6465 11.8149 15.5929 11.6784 15.5326 11.5881C15.4566 11.4743 15.359 11.3768 15.2453 11.3008C15.1549 11.2404 15.0184 11.1868 14.7228 11.1567C14.4167 11.1256 14.0149 11.125 13.4167 11.125Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"#292A2E\"/><path transform=\"translate(0 9.1667)\" d=\"M13.4167 9.875C13.9888 9.875 14.4649 9.8742 14.849 9.91325C15.2435 9.95338 15.6095 10.0411 15.9395 10.2616C16.1897 10.4288 16.4046 10.6437 16.5718 10.8939C16.7922 11.2238 16.88 11.5899 16.9201 11.9844C16.9591 12.3685 16.9583 12.8446 16.9583 13.4167C16.9583 13.9888 16.9591 14.4649 16.9201 14.849C16.88 15.2435 16.7922 15.6095 16.5718 15.9395C16.4046 16.1897 16.1897 16.4046 15.9395 16.5718C15.6095 16.7922 15.2435 16.88 14.849 16.9201C14.4649 16.9591 13.9888 16.9583 13.4167 16.9583C12.8446 16.9583 12.3685 16.9591 11.9844 16.9201C11.5899 16.88 11.2238 16.7922 10.8939 16.5718C10.6437 16.4046 10.4288 16.1897 10.2616 15.9395C10.0411 15.6095 9.95338 15.2435 9.91325 14.849C9.8742 14.4649 9.875 13.9888 9.875 13.4167C9.875 12.8446 9.8742 12.3685 9.91325 11.9844C9.95338 11.5899 10.0411 11.2238 10.2616 10.8939C10.4288 10.6437 10.6437 10.4288 10.8939 10.2616C11.2238 10.0411 11.5899 9.95338 11.9844 9.91325C12.3685 9.8742 12.8446 9.875 13.4167 9.875ZM13.4167 11.125C12.8185 11.125 12.4167 11.1256 12.1105 11.1567C11.8149 11.1868 11.6784 11.2404 11.5881 11.3008C11.4743 11.3768 11.3768 11.4743 11.3008 11.5881C11.2404 11.6784 11.1868 11.8149 11.1567 12.1105C11.1256 12.4167 11.125 12.8185 11.125 13.4167C11.125 14.0149 11.1256 14.4167 11.1567 14.7228C11.1868 15.0184 11.2404 15.1549 11.3008 15.2453C11.3768 15.359 11.4743 15.4566 11.5881 15.5326C11.6784 15.5929 11.8149 15.6465 12.1105 15.6766C12.4167 15.7077 12.8185 15.7083 13.4167 15.7083C14.0149 15.7083 14.4167 15.7077 14.7228 15.6766C15.0184 15.6465 15.1549 15.5929 15.2453 15.5326C15.359 15.4566 15.4566 15.359 15.5326 15.2453C15.5929 15.1549 15.6465 15.0184 15.6766 14.7228C15.7077 14.4167 15.7083 14.0149 15.7083 13.4167C15.7083 12.8185 15.7077 12.4167 15.6766 12.1105C15.6465 11.8149 15.5929 11.6784 15.5326 11.5881C15.4566 11.4743 15.359 11.3768 15.2453 11.3008C15.1549 11.2404 15.0184 11.1868 14.7228 11.1567C14.4167 11.1256 14.0149 11.125 13.4167 11.125Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"#292A2E\"/><path transform=\"translate(9.1667 9.1667)\" d=\"M13.4167 9.875C13.9888 9.875 14.4649 9.8742 14.849 9.91325C15.2435 9.95338 15.6095 10.0411 15.9395 10.2616C16.1897 10.4288 16.4046 10.6437 16.5718 10.8939C16.7922 11.2238 16.88 11.5899 16.9201 11.9844C16.9591 12.3685 16.9583 12.8446 16.9583 13.4167C16.9583 13.9888 16.9591 14.4649 16.9201 14.849C16.88 15.2435 16.7922 15.6095 16.5718 15.9395C16.4046 16.1897 16.1897 16.4046 15.9395 16.5718C15.6095 16.7922 15.2435 16.88 14.849 16.9201C14.4649 16.9591 13.9888 16.9583 13.4167 16.9583C12.8446 16.9583 12.3685 16.9591 11.9844 16.9201C11.5899 16.88 11.2238 16.7922 10.8939 16.5718C10.6437 16.4046 10.4288 16.1897 10.2616 15.9395C10.0411 15.6095 9.95338 15.2435 9.91325 14.849C9.8742 14.4649 9.875 13.9888 9.875 13.4167C9.875 12.8446 9.8742 12.3685 9.91325 11.9844C9.95338 11.5899 10.0411 11.2238 10.2616 10.8939C10.4288 10.6437 10.6437 10.4288 10.8939 10.2616C11.2238 10.0411 11.5899 9.95338 11.9844 9.91325C12.3685 9.8742 12.8446 9.875 13.4167 9.875ZM13.4167 11.125C12.8185 11.125 12.4167 11.1256 12.1105 11.1567C11.8149 11.1868 11.6784 11.2404 11.5881 11.3008C11.4743 11.3768 11.3768 11.4743 11.3008 11.5881C11.2404 11.6784 11.1868 11.8149 11.1567 12.1105C11.1256 12.4167 11.125 12.8185 11.125 13.4167C11.125 14.0149 11.1256 14.4167 11.1567 14.7228C11.1868 15.0184 11.2404 15.1549 11.3008 15.2453C11.3768 15.359 11.4743 15.4566 11.5881 15.5326C11.6784 15.5929 11.8149 15.6465 12.1105 15.6766C12.4167 15.7077 12.8185 15.7083 13.4167 15.7083C14.0149 15.7083 14.4167 15.7077 14.7228 15.6766C15.0184 15.6465 15.1549 15.5929 15.2453 15.5326C15.359 15.4566 15.4566 15.359 15.5326 15.2453C15.5929 15.1549 15.6465 15.0184 15.6766 14.7228C15.7077 14.4167 15.7083 14.0149 15.7083 13.4167C15.7083 12.8185 15.7077 12.4167 15.6766 12.1105C15.6465 11.8149 15.5929 11.6784 15.5326 11.5881C15.4566 11.4743 15.359 11.3768 15.2453 11.3008C15.1549 11.2404 15.0184 11.1868 14.7228 11.1567C14.4167 11.1256 14.0149 11.125 13.4167 11.125Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"#292A2E\"/><path d=\"M32.3974 16.1383C32.6602 16.3972 32.9386 16.6906 33.1558 16.9695C33.264 17.1084 33.3687 17.2586 33.4493 17.4103C33.5128 17.5298 33.5918 17.7056 33.6106 17.9086L33.615 17.9972L33.6106 18.0858C33.5919 18.2889 33.5128 18.4646 33.4493 18.5842C33.3687 18.7358 33.264 18.8861 33.1558 19.025C32.9386 19.3038 32.6602 19.5973 32.3974 19.8561C32.1315 20.1179 31.8674 20.358 31.6709 20.5319C31.5724 20.6191 31.49 20.6903 31.432 20.74C31.403 20.7649 31.3798 20.7845 31.3639 20.798C31.3559 20.8047 31.3498 20.81 31.3454 20.8137C31.3433 20.8155 31.3416 20.8168 31.3404 20.8178L31.3385 20.8197H31.3381C31.0555 21.0557 30.6352 21.0181 30.3992 20.7356C30.1631 20.4531 30.2009 20.0326 30.4834 19.7965L30.4841 19.7958C30.4849 19.7952 30.4861 19.794 30.4878 19.7926C30.4912 19.7898 30.4966 19.7855 30.5035 19.7797C30.5173 19.768 30.5379 19.7502 30.5644 19.7275C30.6178 19.6818 30.6949 19.6154 30.7873 19.5337C30.9728 19.3694 31.2184 19.1458 31.4619 18.906C31.7083 18.6633 31.9391 18.417 32.1039 18.2055C32.1697 18.121 32.2175 18.0511 32.2498 17.997C32.2175 17.9429 32.1696 17.8733 32.1039 17.7889C31.9391 17.5774 31.7083 17.3311 31.4619 17.0885C31.2184 16.8486 30.9728 16.625 30.7873 16.4608C30.6949 16.379 30.618 16.3124 30.5647 16.2667C30.5381 16.244 30.5173 16.2264 30.5035 16.2147C30.4966 16.2089 30.4912 16.2046 30.4878 16.2018C30.4861 16.2004 30.4849 16.1992 30.4841 16.1986L30.4834 16.1979C30.2009 15.9619 30.1631 15.5414 30.3992 15.2588C30.6352 14.9763 31.0558 14.9385 31.3383 15.1745L31.3404 15.1766C31.3416 15.1776 31.3433 15.179 31.3454 15.1808C31.3498 15.1844 31.3559 15.1897 31.3639 15.1964C31.3798 15.2099 31.403 15.2295 31.432 15.2544C31.49 15.3041 31.5724 15.3753 31.6709 15.4625C31.8674 15.6364 32.1316 15.8765 32.3974 16.1383Z\" fill=\"#505258\"/></svg>", "set": "<svg width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M19.7619 11.9998C19.7618 11.5508 19.3645 11.125 18.7959 11.125H17.2058C16.6372 11.125 16.2399 11.5508 16.2398 11.9998C16.2398 13.422 14.7179 14.3261 13.4688 13.6462L13.3842 13.6006C12.9014 13.3378 12.3002 13.507 12.043 13.9269L11.2471 15.2257C11.0043 15.6223 11.1322 16.147 11.5954 16.3993C12.8634 17.0895 12.8634 18.9105 11.5954 19.6007C11.1322 19.853 11.0043 20.3777 11.2471 20.7743L12.043 22.0731C12.3002 22.493 12.9014 22.6622 13.3842 22.3994L13.4688 22.3538C14.7179 21.6739 16.2398 22.578 16.2398 24.0002C16.2399 24.4492 16.6372 24.875 17.2058 24.875H18.7959C19.3645 24.875 19.7618 24.4492 19.7619 24.0002C19.7619 22.578 21.2838 21.6739 22.5329 22.3538L22.6176 22.3994C23.1003 22.6622 23.7015 22.493 23.9587 22.0731L24.7546 20.7743C24.9974 20.3777 24.8695 19.853 24.4063 19.6007C23.1384 18.9105 23.1384 17.0895 24.4063 16.3993C24.8695 16.147 24.9974 15.6223 24.7546 15.2257L23.9587 13.9269C23.7015 13.507 23.1003 13.3378 22.6176 13.6006L22.5329 13.6462C21.2838 14.3261 19.7619 13.422 19.7619 11.9998ZM19.8759 18C19.8759 16.9645 19.0364 16.125 18.0009 16.125C16.9653 16.125 16.1259 16.9645 16.1259 18C16.1259 19.0355 16.9653 19.875 18.0009 19.875C19.0364 19.875 19.8759 19.0355 19.8759 18ZM21.1259 18C21.1259 19.7259 19.7267 21.125 18.0009 21.125C16.275 21.125 14.8759 19.7259 14.8759 18C14.8759 16.2741 16.275 14.875 18.0009 14.875C19.7267 14.875 21.1259 16.2741 21.1259 18ZM21.0119 11.9998C21.0119 12.4737 21.5194 12.7749 21.9356 12.5483L22.0202 12.5028C23.0592 11.9372 24.4034 12.2594 25.0248 13.2743L25.8207 14.5731C26.4564 15.6114 26.0621 16.9217 25.0036 17.4979C24.6061 17.7147 24.6061 18.2853 25.0036 18.5021C26.0621 19.0783 26.4564 20.3886 25.8207 21.4269L25.0248 22.7257C24.4034 23.7406 23.0592 24.0627 22.0202 23.4972L21.9356 23.4517C21.5194 23.2251 21.0119 23.5263 21.0119 24.0002C21.0118 25.2078 19.9845 26.125 18.7959 26.125H17.2058C16.0172 26.125 14.9899 25.2078 14.9898 24.0002C14.9898 23.5263 14.4823 23.2251 14.0661 23.4517L13.9815 23.4972C12.9425 24.0628 11.5984 23.7406 10.9769 22.7257L10.181 21.4269C9.54529 20.3886 9.93959 19.0783 10.9981 18.5021C11.3957 18.2853 11.3957 17.7147 10.9981 17.4979C9.93959 16.9217 9.54529 15.6114 10.181 14.5731L10.9769 13.2743C11.5984 12.2594 12.9425 11.9372 13.9815 12.5028L14.0661 12.5483C14.4823 12.7749 14.9898 12.4737 14.9898 11.9998C14.9899 10.7922 16.0172 9.875 17.2058 9.875H18.7959C19.9845 9.875 21.0118 10.7922 21.0119 11.9998Z\" fill=\"#292A2E\"/></svg>", "lang": "<svg width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 18C0 8.05888 8.05888 0 18 0C27.9411 0 36 8.05888 36 18C36 27.9411 27.9411 36 18 36C8.05888 36 0 27.9411 0 18Z\" fill=\"#F0F1F2\"/><path d=\"M18 26.75C22.8325 26.75 26.75 22.8325 26.75 18C26.75 13.1675 22.8325 9.25 18 9.25C13.1675 9.25 9.25 13.1675 9.25 18C9.25 22.8325 13.1675 26.75 18 26.75ZM18 25.5C18.419 25.5 18.8301 25.4656 19.2304 25.3996L19.3728 25.2073C19.8643 24.5439 20.2931 23.5685 20.6035 22.375H15.3965C15.7069 23.5685 16.1357 24.5439 16.6272 25.2073L16.7696 25.3996C17.1699 25.4656 17.581 25.5 18 25.5ZM15.1298 21.125C14.9977 20.3493 14.9122 19.5097 14.8847 18.625H21.1153C21.0878 19.5097 21.0023 20.3493 20.8702 21.125H15.1298ZM21.8914 22.375C21.6706 23.3062 21.3795 24.1481 21.0292 24.8631C22.2593 24.3194 23.3158 23.4546 24.0924 22.375H21.8914ZM24.8199 21.125H22.1367C22.2621 20.3313 22.3404 19.4917 22.3658 18.625H25.4743C25.4012 19.5109 25.1742 20.3532 24.8199 21.125ZM13.8633 21.125H11.1801C10.8258 20.3532 10.5988 19.5109 10.5257 18.625H13.6342C13.6596 19.4917 13.7379 20.3313 13.8633 21.125ZM11.9076 22.375H14.1086C14.3294 23.3062 14.6205 24.1481 14.9708 24.8631C13.7407 24.3194 12.6842 23.4546 11.9076 22.375ZM14.8847 17.375C14.9122 16.4903 14.9977 15.6507 15.1298 14.875H20.8702C21.0023 15.6507 21.0878 16.4903 21.1153 17.375H14.8847ZM16.6272 10.7926C16.1357 11.456 15.7069 12.4315 15.3965 13.625H20.6035C20.2931 12.4315 19.8643 11.456 19.3728 10.7926L19.2304 10.6004C18.8301 10.5344 18.4191 10.5 18 10.5C17.5809 10.5 17.1699 10.5344 16.7696 10.6004L16.6272 10.7926ZM22.3658 17.375C22.3404 16.5083 22.2621 15.6687 22.1367 14.875H24.8199C25.1742 15.6468 25.4012 16.4891 25.4743 17.375H22.3658ZM21.8914 13.625H24.0924C23.3158 12.5454 22.2593 11.6806 21.0292 11.1369C21.3795 11.8519 21.6706 12.6938 21.8914 13.625ZM11.9076 13.625H14.1086C14.3294 12.6938 14.6205 11.8519 14.9708 11.1369C13.7407 11.6806 12.6842 12.5454 11.9076 13.625ZM13.8633 14.875H11.1801C10.8258 15.6468 10.5988 16.4891 10.5257 17.375H13.6342C13.6596 16.5083 13.7379 15.6687 13.8633 14.875Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"#292A2E\"/></svg>", "me": "<svg width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 18C0 8.05888 8.05888 0 18 0C27.9411 0 36 8.05888 36 18C36 27.9411 27.9411 36 18 36C8.05888 36 0 27.9411 0 18Z\" fill=\"#F0F1F2\"/><path d=\"M21.333 13.8333C21.333 15.6743 19.8406 17.1667 17.9997 17.1667C16.1587 17.1667 14.6663 15.6743 14.6663 13.8333C14.6663 11.9924 16.1587 10.5 17.9997 10.5C19.8406 10.5 21.333 11.9924 21.333 13.8333ZM20.083 13.8333C20.083 14.9839 19.1503 15.9167 17.9997 15.9167C16.8491 15.9167 15.9163 14.9839 15.9163 13.8333C15.9163 12.6827 16.8491 11.75 17.9997 11.75C19.1503 11.75 20.083 12.6827 20.083 13.8333Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"#292A2E\"/><path d=\"M24.6663 22.3055C24.6663 21.9444 24.5532 21.5895 24.3176 21.3158C22.7894 19.5407 20.5258 18.4167 17.9997 18.4167C15.4736 18.4167 13.21 19.5407 11.6817 21.3158C11.4461 21.5895 11.333 21.9444 11.333 22.3055V23.8333C11.333 24.7538 12.0792 25.5 12.9997 25.5H22.9997C23.9202 25.5 24.6663 24.7538 24.6663 23.8333V22.3055ZM22.9997 24.25C23.2298 24.25 23.4163 24.0634 23.4163 23.8333V22.3055C23.4163 22.1987 23.3831 22.1462 23.3703 22.1313C22.0694 20.6202 20.1466 19.6667 17.9997 19.6667C15.8528 19.6667 13.9299 20.6202 12.629 22.1313C12.6163 22.1462 12.583 22.1987 12.583 22.3055V23.8333C12.583 24.0634 12.7696 24.25 12.9997 24.25H22.9997Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" fill=\"#292A2E\"/></svg>"};
  function T3({
    open: e,
    setOpen: t,
    active: a,
    setActive: r,
    scenario: i,
    onStub: s,
  }) {
    let n = (I1.find((m) => m.children.some((g) => g.key === a)) || {}).key,
      [o, p] = (0, l.useState)("order"),
      ri = (h) =>
        l.default.createElement("span", {
          className: "rail-ic",
          "aria-hidden": "true",
          dangerouslySetInnerHTML: { __html: h },
        }),
      u = (m, ix) =>
        l.default.createElement(
          "button",
          {
            key: m.key,
            className: `rail-btn ${n === m.key ? "rail-on" : ""}`,
            "aria-label": m.label,
            onClick: () => {
              (t(!0), p(m.key));
            },
          },
          ri(railSvg.nav[ix]),
          l.default.createElement("span", { className: "rail-tip" }, m.label),
        ),
      f = [
        { key: "set", label: "Setting", icon: "GdcSettings" },
        { key: "portal", label: "Other portal", icon: "GdcOtherPortal" },
      ];
    return l.default.createElement(
      l.default.Fragment,
      null,
      l.default.createElement(
        "nav",
        { className: "rail", "aria-label": "Main navigation" },
        l.default.createElement(
          "div",
          { className: "rail-logo", "aria-label": "PlayTech" },
          l.default.createElement("span", {
            "aria-hidden": "true",
            dangerouslySetInnerHTML: { __html: railSvg.logo },
          }),
        ),
        l.default.createElement(
          "div",
          { className: "rail-core" },
          l.default.createElement("div", { className: "rail-group" }, I1.map(u)),
          l.default.createElement("span", { className: "rail-line" }),
          l.default.createElement(
            "div",
            { className: "rail-secondary" },
            [f[1], f[0]].map((m) =>
              l.default.createElement(
                "button",
                {
                  key: m.key,
                  className: "rail-btn",
                  "aria-label": m.label,
                  onClick: () => s(`${m.label} is outside this prototype.`),
                },
                ri(railSvg[m.key]),
                l.default.createElement("span", { className: "rail-tip" }, m.label),
              ),
            ),
          ),
        ),
        l.default.createElement(
          "div",
          { className: "rail-others" },
          l.default.createElement(
            "button",
            {
              className: "rail-btn",
              "aria-label": "Language",
              onClick: () =>
                s(
                  "Language switching is outside this prototype. Translation is a stub (FR-10).",
                ),
            },
            ri(railSvg.lang),
            l.default.createElement("span", { className: "rail-tip" }, "Language"),
          ),
          l.default.createElement(
            "button",
            {
              className: "rail-btn",
              "aria-label": "My account",
              onClick: () => s("My account is outside this prototype."),
            },
            ri(railSvg.me),
            l.default.createElement("span", { className: "rail-tip" }, "My account"),
          ),
        ),
      ),
      l.default.createElement(
        "aside",
        {
          className: `nav-panel ${e ? "nav-panel-open" : ""}`,
          "aria-label": "Navigation panel",
          "aria-hidden": !e,
          onMouseLeave: () => t(!1),
        },
        l.default.createElement(
          "div",
          { className: "nav-logo" },
          l.default.createElement("svg", {
            width: "122",
            height: "36",
            viewBox: L1.vb,
            role: "img",
            "aria-label": "PlayTech",
            dangerouslySetInnerHTML: { __html: L1.body },
          }),
        ),
        l.default.createElement(
          "div",
          { className: "nav-core" },
          I1.map((m) => {
            let g = M[m.icon],
              C = n === m.key,
              b = o === m.key;
            return l.default.createElement(
              "div",
              { key: m.key, className: "nav-group" },
              l.default.createElement(
                "button",
                {
                  className: `nav-l1 ${C ? "on" : ""}`,
                  onClick: () => {
                    if (!m.children.length) {
                      (s(`${m.label} is outside this prototype.`), t(!1));
                      return;
                    }
                    p(b ? null : m.key);
                  },
                  "aria-expanded": b,
                },
                l.default.createElement(g, { size: 20 }),
                l.default.createElement("span", null, m.label),
                l.default.createElement(
                  "span",
                  { className: `chev ${b ? "chev-open" : ""}` },
                  b
                    ? l.default.createElement(M.GdcTrailDown, { size: 16 })
                    : l.default.createElement(M.GdcTrailRight, { size: 16 }),
                ),
              ),
              b &&
                m.children.map((w) =>
                  l.default.createElement(
                    "button",
                    {
                      key: w.key,
                      className: `nav-l2 ${a === w.key ? "on" : ""}`,
                      onClick: () => {
                        if (w.stub) {
                          s(`${w.label} is outside this prototype.`);
                          return;
                        }
                        (r(w.key), t(!1));
                      },
                    },
                    w.label,
                  ),
                ),
            );
          }),
        ),
        l.default.createElement(
          "div",
          { className: "nav-foot" },
          l.default.createElement("div", { className: "nav-divider" }),
          f.map((m) => {
            let g = M[m.icon];
            return l.default.createElement(
              "button",
              {
                key: m.key,
                className: "nav-l1 nav-low",
                onClick: () => s(`${m.label} is outside this prototype.`),
              },
              l.default.createElement(g, { size: 20 }),
              l.default.createElement("span", null, m.label),
            );
          }),
          l.default.createElement(
            "button",
            {
              className: "lang-chip",
              onClick: () => s("Language switching is outside this prototype."),
            },
            l.default.createElement(M.Globe, { size: 16 }),
            l.default.createElement("span", null, "English"),
            l.default.createElement(M.GdcDropdown, { size: 16 }),
          ),
          l.default.createElement(
            "div",
            { className: "profile" },
            l.default.createElement("b", null, "Username 1234567"),
            l.default.createElement(
              "span",
              { className: "muted" },
              "Scope: ",
              D3[i.role],
            ),
            l.default.createElement(
              "span",
              { className: "muted" },
              "Role: ",
              pt[i.role].label,
            ),
            l.default.createElement(
              "button",
              {
                className: "logout",
                onClick: () => s("Log out is not wired in this prototype."),
              },
              "Log out",
            ),
          ),
          l.default.createElement(
            "div",
            { className: "version" },
            "Version 1.0.10 \xB7 prototype 0.1",
          ),
        ),
      ),
    );
  }
  function H1() {
    let [e, t] = (0, l.useState)("intro"),
      [a, r] = (0, l.useState)({ spec: !1, assume: !1 }),
      [i, s] = (0, l.useState)({
        role: "root",
        tz: "GMT+8",
        speed: "normal",
        thirdParty: !0,
      }),
      [n, o] = (0, l.useState)({
        decimals: 4,
        neg: "-",
        negColour: !0,
        displayAs: "CNY",
      }),
      [p, u] = (0, l.useState)({ nameLink: !1 }),
      [f, m] = (0, l.useState)(null),
      [g, C] = (0, l.useState)(!1),
      [b, w] = (0, l.useState)("oh"),
      [T, h] = (0, l.useState)({ req: [], trk: [] }),
      [d, y] = (0, l.useState)(null),
      [v, F] = (0, l.useState)([]),
      [k, R] = (0, l.useState)(() => {
        try {
          return JSON.parse(localStorage.getItem("gdc-oh-feedback") || "[]");
        } catch {
          return [];
        }
      }),
      x = (z) =>
        R((H) => {
          let I = [...H, z];
          try {
            localStorage.setItem("gdc-oh-feedback", JSON.stringify(I));
          } catch {}
          return I;
        }),
      P = (0, l.useMemo)(
        () => ({
          setRole: (z) => s((H) => ({ ...H, role: z })),
          setSpeed: (z) => {
            ((Y.speed = z), s((H) => ({ ...H, speed: z })));
          },
          setThirdParty: (z) => {
            ((Y.thirdParty = z), s((H) => ({ ...H, thirdParty: z })));
          },
        }),
        [],
      ),
      S = (0, l.useCallback)((z) => F(z), []),
      G = (0, l.useMemo)(
        () => ({
          overlay: a,
          scenario: i,
          prefs: n,
          toast: d,
          setToast: y,
          registerPresets: S,
          assumptions: p,
          openSpec: (z) => {
            (h(z), m("spec"));
          },
        }),
        [a, i, n, d, S, p],
      );
    return (
      (0, l.useEffect)(() => {
        document.body.classList.toggle("panel-open", !!f && e === "page");
      }, [f, e]),
      l.default.createElement(
        B1.Provider,
        { value: G },
        e === "intro" &&
          l.default.createElement(x3, {
            onStart: () => t("page"),
            onScenarios: () => {
              (t("page"), m("scen"));
            },
          }),
        e === "page" &&
          l.default.createElement(
            "div",
            { className: "shell" },
            l.default.createElement(T3, {
              open: g,
              setOpen: C,
              active: b,
              setActive: w,
              scenario: i,
              onStub: (z) => y({ text: z }),
            }),
            l.default.createElement(
              "main",
              { className: "main" },
              l.default.createElement(
                "div",
                { className: "main-inner" },
                l.default.createElement(w3, { scenarioApi: P }),
              ),
            ),
          ),
        e === "page" &&
          f === "spec" &&
          l.default.createElement(F3, {
            spec: T,
            onClose: () => m(null),
            feedback: k,
            addFeedback: x,
          }),
        e === "page" &&
          f === "scen" &&
          l.default.createElement(S3, {
            onClose: () => m(null),
            presets: v,
            scenario: i,
            setScenario: s,
            prefs: n,
            setPrefs: o,
            assumptions: p,
            setAssumptions: u,
            scenarioApi: P,
          }),
        l.default.createElement(
          "div",
          {
            className: "protobar",
            role: "toolbar",
            "aria-label": "Prototype controls",
          },
          l.default.createElement(
            "span",
            { className: "pb-ver" },
            "PRD ",
            tr.prd.current,
          ),
          l.default.createElement(
            "button",
            {
              className: `pb ${a.spec ? "pb-on" : ""}`,
              onClick: () => {
                (r({ ...a, spec: !a.spec }), t("page"));
              },
            },
            "Spec",
          ),
          l.default.createElement(
            "button",
            {
              className: `pb ${a.assume ? "pb-on" : ""}`,
              onClick: () => {
                (r({ ...a, assume: !a.assume }), t("page"));
              },
            },
            "Assumptions",
          ),
          l.default.createElement(
            "button",
            {
              className: `pb ${f === "scen" ? "pb-on" : ""}`,
              onClick: () => {
                (t("page"), m(f === "scen" ? null : "scen"));
              },
            },
            "Scenarios",
          ),
          l.default.createElement(
            "button",
            {
              className: "pb",
              onClick: () => {
                (t("intro"), m(null));
              },
            },
            "About",
          ),
        ),
        l.default.createElement(du, { toast: d, onClose: () => y(null) }),
      )
    );
  }
  (0, Ru.createRoot)(document.getElementById("root")).render(
    vu.default.createElement(H1, null),
  );
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
