import {
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  Enum3alwj03lh1n41 as Enum,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  VOID3gxj6tk5isa35 as VOID,
  split2bvyvnrlcifjv as split,
  lastOrNull1aq5oz189qoe1 as lastOrNull,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  toString1pkumu07cwy4m as toString,
  ArrayList3it5z8td81qkl as ArrayList,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  copyToArray2j022khrow2yi as copyToArray,
  getKClass3t8tygqu4lcxf as getKClass,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  first58ocm7j58k3q as first,
  closeFinally1sadm0w9gt3u4 as closeFinally,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  PrimitiveClasses$getInstance13wbaztpz3e2d as PrimitiveClasses$getInstance,
  isByteArray4nnzfn1x4o3w as isByteArray,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  decodeToString1x4faah2liw2p as decodeToString,
  constructCallableReference23y65rf941mch as constructCallableReference,
  lazy2hsh8ze7j6ikd as lazy,
  KProperty1ca4yb4wlo496 as KProperty1,
  getPropertyCallableRef3hckxc0xueiaj as getPropertyCallableRef,
  isBlank1dvkhjjvox3p0 as isBlank,
} from './kotlin-kotlin-stdlib.mjs';
import { toByteArray1i3ns5jnoqlv6 as toByteArray } from './ktor-ktor-io.mjs';
import {
  ContentType$Text$getInstance2n0fbbag7eq4k as ContentType$Text$getInstance,
  ContentType$Image$getInstance2m1rm2vxrh8my as ContentType$Image$getInstance,
  ContentType$Video$getInstance1fh8aeg6yml64 as ContentType$Video$getInstance,
  ContentType1svlpabm9v7iz as ContentType,
  ContentType$Application$getInstance3vhi2qmce4cj0 as ContentType$Application$getInstance,
  URLBuilder1nlnzfhn643pn as URLBuilder,
  takeFromkqlcz7c6dx2r as takeFrom,
  ContentType$MultiPart$getInstance5h1nld8q49pe as ContentType$MultiPart$getInstance,
  contentType1lwcfjsjo0z8g as contentType,
  Headers$Companion$getInstance72dans54qq1a as Headers$Companion$getInstance,
  HeadersBuilder3h7sn3kkvu98m as HeadersBuilder,
  append2z8giuo6jcxrf as append,
  OutgoingContent3t2ohmyam9o76 as OutgoingContent,
  NullBody$instance22vwyocs8eppk as NullBody$instance,
  Parameters$Companion$getInstance25cbdbruarm2m as Parameters$Companion$getInstance,
  ParametersBuilder1ry9ntvvg567r as ParametersBuilder,
  HttpMethod$Companion$getInstance29j9s2wnmk34z as HttpMethod$Companion$getInstance,
  ByteArrayContent9zol65b22hp0 as ByteArrayContent,
  Urlowwyg1lanrqp as Url,
} from './ktor-ktor-http.mjs';
import {
  HttpClient3584jcajl7sef as HttpClient,
  HttpRequestBuilder15f2nnx9sjuv1 as HttpRequestBuilder,
  url1ln4fngdmzeq5 as url,
  headers24pki7ce1busg as headers,
  timeout39ggydbhmf7b9 as timeout,
  FormBuilder2h86ly8mj760k as FormBuilder,
  formData16t43gxqji6d8 as formData,
  MultiPartFormDataContent67pixgga9hu4 as MultiPartFormDataContent,
  FormDataContent25s3w8cik3m7q as FormDataContent,
  HttpStatement3zxb33q8lku as HttpStatement,
  ProxyBuilder$instance1fqpnkd31ded1 as ProxyBuilder$instance,
} from './ktor-ktor-client-core.mjs';
import {
  TypeInfo2nbxsuf4v8os2 as TypeInfo,
  toMap1agg4casweo9p as toMap,
} from './ktor-ktor-utils.mjs';
import { Jsonsmkyu9xjl7fv as Json } from './kotlinx-serialization-kotlinx-serialization-json.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class HttpParameter$Type extends Enum {}
class HttpParameter$Companion {
  l40(key, value) {
    return new HttpParameter(HttpParameter$Type$QUERY$getInstance(), key, value);
  }
  m40(key, fileName, fileBody) {
    return new HttpParameter(HttpParameter$Type$FILE$getInstance(), key, null, fileName, fileBody);
  }
  n40(json) {
    return new HttpParameter(HttpParameter$Type$JSON$getInstance(), 'json', null, 'file.json', toByteArray(json));
  }
}
class HttpParameter {
  constructor(type, key, value, fileName, fileBody) {
    value = value === VOID ? null : value;
    fileName = fileName === VOID ? null : fileName;
    fileBody = fileBody === VOID ? null : fileBody;
    this.o40_1 = type;
    this.p40_1 = key;
    this.q40_1 = value;
    this.r40_1 = fileName;
    this.s40_1 = fileBody;
  }
  t40() {
    var tmp0_safe_receiver = this.r40_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, ['.']);
    return tmp1_safe_receiver == null ? null : lastOrNull(tmp1_safe_receiver);
  }
  u40() {
    switch (this.t40()) {
      case 'txt':
        return ContentType$Text$getInstance().f2w_1;
      case 'html':
        return ContentType$Text$getInstance().i2w_1;
      case 'css':
        return ContentType$Text$getInstance().g2w_1;
      case 'csv':
        return ContentType$Text$getInstance().h2w_1;
      case 'jpg':
      case 'jpeg':
        return ContentType$Image$getInstance().m2v_1;
      case 'png':
        return ContentType$Image$getInstance().o2v_1;
      case 'gif':
        return ContentType$Image$getInstance().j2v_1;
      case 'svg':
        return ContentType$Image$getInstance().p2v_1;
      case 'mpeg':
        return ContentType$Video$getInstance().q2w_1;
      case 'mp4':
        return ContentType$Video$getInstance().r2w_1;
      case 'mov':
        return ContentType$Video$getInstance().t2w_1;
      case 'webm':
        return ContentType.c2u('video', 'webm');
      case 'json':
        return ContentType$Application$getInstance().k2u_1;
      case 'xml':
        return ContentType$Application$getInstance().q2u_1;
      case 'zip':
        return ContentType$Application$getInstance().t2u_1;
      case 'pdf':
        return ContentType$Application$getInstance().w2u_1;
    }
    return ContentType$Application$getInstance().n2u_1;
  }
}
class HttpRequest {
  constructor() {
    this.v40_1 = 'https';
    this.w40_1 = null;
    this.x40_1 = null;
    this.y40_1 = null;
    this.z40_1 = null;
    this.a41_1 = null;
    this.b41_1 = 'kHttpClient/1.0';
    // Inline function 'kotlin.collections.mutableListOf' call
    this.c41_1 = ArrayList.u4();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.d41_1 = LinkedHashMap.e7();
    this.e41_1 = false;
    this.f41_1 = false;
    this.g41_1 = true;
    this.h41_1 = false;
    this.i41_1 = null;
    this.j41_1 = null;
    this.k41_1 = null;
  }
  n41(url) {
    // Inline function 'kotlin.also' call
    this.z40_1 = url;
    return this;
  }
  o41(accept) {
    // Inline function 'kotlin.also' call
    this.a41_1 = accept;
    return this;
  }
  p41(key, value) {
    // Inline function 'kotlin.also' call
    // Inline function 'kotlin.collections.set' call
    this.d41_1.j6(key, value);
    return this;
  }
  q41(key, value) {
    // Inline function 'kotlin.also' call
    this.c41_1.j4(HttpParameter$Companion$instance.l40(key, toString(value)));
    return this;
  }
  m40(key, fileName, fileBody) {
    // Inline function 'kotlin.also' call
    this.c41_1.j4(HttpParameter$Companion$instance.m40(key, fileName, fileBody));
    return this;
  }
  n40(json) {
    // Inline function 'kotlin.also' call
    this.c41_1.j4(HttpParameter$Companion$instance.n40(json));
    return this;
  }
  *r41($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().a32_1, $completion);
  }
  *s41($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().b32_1, $completion);
  }
  *t41($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().c32_1, $completion);
  }
  *u41($completion) {
    return yield* /*#__NOINLINE__*/HttpRequest$proceed(this, HttpMethod$Companion$getInstance().e32_1, $completion);
  }
}
class HttpResponse$Companion {
  constructor() {
    HttpResponse$Companion$instance = this;
    this.l41_1 = Json(VOID, HttpResponse$Companion$HttpResponse$Companion$mapper$lambda);
  }
  *m41(response, $completion) {
    var tmp = response.d3k().y34_1;
    var tmp_0 = toMap(response.z31());
    // Inline function 'io.ktor.client.call.body' call
    var tmp_1 = response.b3k();
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp_2 = PrimitiveClasses$getInstance().ag();
    var tmp_3 = !(null == null) && isByteArray(null);
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_4;
    try {
      tmp_4 = createKType(PrimitiveClasses$getInstance().ag(), arrayOf([]), false);
    } catch ($p) {
      var tmp_5;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_5 = null;
      } else {
        throw $p;
      }
      tmp_4 = tmp_5;
    }
    var tmp$ret$2 = tmp_4;
    var tmp$ret$1 = new TypeInfo(tmp_2, tmp_3, tmp$ret$2);
    var tmp_6 = ensureNotNull(yield* tmp_1.a3k(tmp$ret$1, $completion));
    var tmp$ret$0 = isByteArray(tmp_6) ? tmp_6 : THROW_CCE();
    return new HttpResponse(tmp, tmp_0, tmp$ret$0);
  }
}
class HttpResponse {
  constructor(status, headers, body) {
    HttpResponse$Companion$getInstance();
    HttpResponse$static_init();
    this.v41_1 = status;
    this.w41_1 = headers;
    this.x41_1 = body;
    this.y41_1 = lazy(HttpResponse$HttpResponse$stringBody$delegate$lambda(this));
  }
  z41() {
    var tmp0 = this.y41_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('stringBody', 1, tmp, HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf(), null);
    return tmp0.b5();
  }
}
//endregion
var HttpParameter$Type$static_init_state;
function HttpParameter$Type$static_init() {
  var state = HttpParameter$Type$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(HttpParameter$Type);
  }
  HttpParameter$Type$static_init_state = 0;
  try {
    HttpParameter$Type$QUERY$instance = new HttpParameter$Type('QUERY', 0);
    HttpParameter$Type$PARAM$instance = new HttpParameter$Type('PARAM', 1);
    HttpParameter$Type$FILE$instance = new HttpParameter$Type('FILE', 2);
    HttpParameter$Type$JSON$instance = new HttpParameter$Type('JSON', 3);
  } catch ($p) {
    var reason = $p;
    HttpParameter$Type$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
var HttpParameter$Type$QUERY$instance;
var HttpParameter$Type$PARAM$instance;
var HttpParameter$Type$FILE$instance;
var HttpParameter$Type$JSON$instance;
function HttpParameter$Type$QUERY$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$QUERY$instance;
}
function HttpParameter$Type$PARAM$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$PARAM$instance;
}
function HttpParameter$Type$FILE$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$FILE$instance;
}
function HttpParameter$Type$JSON$getInstance() {
  HttpParameter$Type$static_init();
  return HttpParameter$Type$JSON$instance;
}
var HttpParameter$Companion$instance;
function *HttpRequest$proceed($this, method, $completion) {
  var req = $this;
  var tmp0 = HttpClient(HttpRequest$HttpRequest$proceed$lambda(req));
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.use' call
    var exception = null;
    try {
      var tmp0_safe_receiver = $this.a41_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.collections.set' call
        $this.d41_1.j6('Accept', tmp0_safe_receiver);
      }
      var tmp1_safe_receiver = $this.b41_1;
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp0_0 = $this.d41_1;
        // Inline function 'kotlin.collections.set' call
        var key = 'User-Agent';
        tmp0_0.j6(key, tmp1_safe_receiver);
      }
      var tmp = HttpResponse$Companion$getInstance();
      // Inline function 'io.ktor.client.request.request' call
      // Inline function 'kotlin.apply' call
      var this_0 = new HttpRequestBuilder();
      this_0.a3j_1 = method;
      if (!(req.z40_1 == null)) {
        // Inline function 'kotlin.checkNotNull' call
        var tmp0_1 = req.z40_1;
        var tmp$ret$12;
        $l$block: {
          // Inline function 'kotlin.checkNotNull' call
          if (tmp0_1 == null) {
            var message = 'Required value was null.';
            throw IllegalStateException.k1(toString(message));
          } else {
            tmp$ret$12 = tmp0_1;
            break $l$block;
          }
        }
        var tmp_0 = tmp$ret$12;
        takeFrom(this_0.z3i_1, URLBuilder(tmp_0));
      } else {
        url(this_0, req.v40_1, req.w40_1, req.y40_1, req.x40_1);
      }
      headers(this_0, HttpRequest$HttpRequest$proceed$lambda_0(req));
      timeout(this_0, HttpRequest$HttpRequest$proceed$lambda_1(req));
      if (!$this.e41_1 && !$this.f41_1 && req.c41_1.l4() === 1 && HttpRequest$canSendOnly($this, first(req.c41_1))) {
        var param = first(req.c41_1);
        // Inline function 'io.ktor.client.request.setBody' call
        var body = new ByteArrayContent(ensureNotNull(param.s40_1), param.u40());
        if (body == null) {
          this_0.c3j_1 = NullBody$instance;
          // Inline function 'io.ktor.util.reflect.typeInfo' call
          var tmp_1 = getKClass(ByteArrayContent);
          var tmp_2 = null instanceof ByteArrayContent;
          // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
          var tmp_3;
          try {
            tmp_3 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
          } catch ($p) {
            var tmp_4;
            if ($p instanceof Error) {
              var _unused_var__etf5q3 = $p;
              tmp_4 = null;
            } else {
              throw $p;
            }
            tmp_3 = tmp_4;
          }
          var tmp$ret$16 = tmp_3;
          var tmp$ret$15 = new TypeInfo(tmp_1, tmp_2, tmp$ret$16);
          this_0.t3m(tmp$ret$15);
        } else {
          if (body instanceof OutgoingContent) {
            this_0.c3j_1 = body;
            this_0.t3m(null);
          } else {
            this_0.c3j_1 = body;
            // Inline function 'io.ktor.util.reflect.typeInfo' call
            var tmp_5 = getKClass(ByteArrayContent);
            var tmp_6 = null instanceof ByteArrayContent;
            // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
            var tmp_7;
            try {
              tmp_7 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
            } catch ($p_0) {
              var tmp_8;
              if ($p_0 instanceof Error) {
                var _unused_var__etf5q3_0 = $p_0;
                tmp_8 = null;
              } else {
                throw $p_0;
              }
              tmp_7 = tmp_8;
            }
            var tmp$ret$18 = tmp_7;
            var tmp$ret$17 = new TypeInfo(tmp_5, tmp_6, tmp$ret$18);
            this_0.t3m(tmp$ret$17);
          }
        }
      } else {
        if (method.equals(HttpMethod$Companion$getInstance().a32_1)) {
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s = req.c41_1.y3();
          while (_iterator__ex2g4s.z3()) {
            var element = _iterator__ex2g4s.a4();
            if (element.o40_1.f4_1 === 0) {
              this_0.z3i_1.n35_1.p2o(element.p40_1, ensureNotNull(element.q40_1));
            } else {
              throw IllegalStateException.k1('Request Body is not supported in the GET method.');
            }
          }
        } else {
          // Inline function 'kotlin.collections.filter' call
          var tmp0_2 = req.c41_1;
          // Inline function 'kotlin.collections.filterTo' call
          var destination = ArrayList.u4();
          var _iterator__ex2g4s_0 = tmp0_2.y3();
          while (_iterator__ex2g4s_0.z3()) {
            var element_0 = _iterator__ex2g4s_0.a4();
            if (element_0.o40_1.equals(HttpParameter$Type$QUERY$getInstance())) {
              destination.j4(element_0);
            }
          }
          var queries = destination;
          // Inline function 'kotlin.collections.filter' call
          var tmp0_3 = req.c41_1;
          // Inline function 'kotlin.collections.filterTo' call
          var destination_0 = ArrayList.u4();
          var _iterator__ex2g4s_1 = tmp0_3.y3();
          while (_iterator__ex2g4s_1.z3()) {
            var element_1 = _iterator__ex2g4s_1.a4();
            if (element_1.o40_1.equals(HttpParameter$Type$PARAM$getInstance())) {
              destination_0.j4(element_1);
            }
          }
          var params = destination_0;
          // Inline function 'kotlin.collections.filter' call
          var tmp0_4 = req.c41_1;
          // Inline function 'kotlin.collections.filterTo' call
          var destination_1 = ArrayList.u4();
          var _iterator__ex2g4s_2 = tmp0_4.y3();
          while (_iterator__ex2g4s_2.z3()) {
            var element_2 = _iterator__ex2g4s_2.a4();
            if (element_2.o40_1.equals(HttpParameter$Type$FILE$getInstance())) {
              destination_1.j4(element_2);
            }
          }
          var files = destination_1;
          // Inline function 'kotlin.collections.isNotEmpty' call
          if (!queries.w3()) {
            // Inline function 'kotlin.collections.forEach' call
            var _iterator__ex2g4s_3 = queries.y3();
            while (_iterator__ex2g4s_3.z3()) {
              var element_3 = _iterator__ex2g4s_3.a4();
              this_0.z3i_1.n35_1.p2o(element_3.p40_1, ensureNotNull(element_3.q40_1));
            }
          }
          var tmp_9;
          // Inline function 'kotlin.collections.isNotEmpty' call
          if (!params.w3()) {
            tmp_9 = true;
          } else {
            // Inline function 'kotlin.collections.isNotEmpty' call
            tmp_9 = !files.w3();
          }
          if (tmp_9) {
            if ($this.f41_1) {
              // Inline function 'kotlin.collections.isNotEmpty' call
              if (!files.w3()) {
                throw IllegalStateException.k1('ApplicationFormUrlEncoded cannot send files.');
              }
              contentType(this_0, ContentType$Application$getInstance().v2u_1);
              // Inline function 'io.ktor.http.Parameters$Companion.build' call
              Parameters$Companion$getInstance();
              // Inline function 'kotlin.apply' call
              var this_1 = ParametersBuilder();
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_4 = params.y3();
              while (_iterator__ex2g4s_4.z3()) {
                var element_4 = _iterator__ex2g4s_4.a4();
                this_1.p2o(element_4.p40_1, ensureNotNull(element_4.q40_1));
              }
              var tmp$ret$36 = this_1.b2x();
              // Inline function 'io.ktor.client.request.setBody' call
              var body_0 = new FormDataContent(tmp$ret$36);
              if (body_0 == null) {
                this_0.c3j_1 = NullBody$instance;
                // Inline function 'io.ktor.util.reflect.typeInfo' call
                var tmp_10 = getKClass(FormDataContent);
                var tmp_11 = null instanceof FormDataContent;
                // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                var tmp_12;
                try {
                  tmp_12 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                } catch ($p_1) {
                  var tmp_13;
                  if ($p_1 instanceof Error) {
                    var _unused_var__etf5q3_1 = $p_1;
                    tmp_13 = null;
                  } else {
                    throw $p_1;
                  }
                  tmp_12 = tmp_13;
                }
                var tmp$ret$43 = tmp_12;
                var tmp$ret$42 = new TypeInfo(tmp_10, tmp_11, tmp$ret$43);
                this_0.t3m(tmp$ret$42);
              } else {
                if (body_0 instanceof OutgoingContent) {
                  this_0.c3j_1 = body_0;
                  this_0.t3m(null);
                } else {
                  this_0.c3j_1 = body_0;
                  // Inline function 'io.ktor.util.reflect.typeInfo' call
                  var tmp_14 = getKClass(FormDataContent);
                  var tmp_15 = null instanceof FormDataContent;
                  // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                  var tmp_16;
                  try {
                    tmp_16 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                  } catch ($p_2) {
                    var tmp_17;
                    if ($p_2 instanceof Error) {
                      var _unused_var__etf5q3_2 = $p_2;
                      tmp_17 = null;
                    } else {
                      throw $p_2;
                    }
                    tmp_16 = tmp_17;
                  }
                  var tmp$ret$45 = tmp_16;
                  var tmp$ret$44 = new TypeInfo(tmp_14, tmp_15, tmp$ret$45);
                  this_0.t3m(tmp$ret$44);
                }
              }
            } else {
              contentType(this_0, ContentType$MultiPart$getInstance().y2v_1);
              // Inline function 'io.ktor.client.request.forms.formData' call
              // Inline function 'kotlin.apply' call
              var this_2 = new FormBuilder();
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_5 = params.y3();
              while (_iterator__ex2g4s_5.z3()) {
                var element_5 = _iterator__ex2g4s_5.a4();
                this_2.g3x(element_5.p40_1, ensureNotNull(element_5.q40_1));
              }
              // Inline function 'kotlin.collections.forEach' call
              var _iterator__ex2g4s_6 = files.y3();
              while (_iterator__ex2g4s_6.z3()) {
                var element_6 = _iterator__ex2g4s_6.a4();
                var tmp_18 = ensureNotNull(element_6.s40_1);
                // Inline function 'io.ktor.http.Headers$Companion.build' call
                Headers$Companion$getInstance();
                // Inline function 'kotlin.apply' call
                var this_3 = new HeadersBuilder();
                append(this_3, 'Content-Type', element_6.u40());
                this_3.p2o('Content-Disposition', 'filename=' + element_6.r40_1);
                var tmp$ret$53 = this_3.b2x();
                this_2.h3x(element_6.p40_1, tmp_18, tmp$ret$53);
              }
              // Inline function 'kotlin.collections.toTypedArray' call
              var this_4 = this_2.i3x();
              var tmp$ret$56 = copyToArray(this_4);
              var tmp$ret$46 = formData(tmp$ret$56.slice());
              // Inline function 'io.ktor.client.request.setBody' call
              var body_1 = new MultiPartFormDataContent(tmp$ret$46);
              if (body_1 == null) {
                this_0.c3j_1 = NullBody$instance;
                // Inline function 'io.ktor.util.reflect.typeInfo' call
                var tmp_19 = getKClass(MultiPartFormDataContent);
                var tmp_20 = null instanceof MultiPartFormDataContent;
                // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                var tmp_21;
                try {
                  tmp_21 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                } catch ($p_3) {
                  var tmp_22;
                  if ($p_3 instanceof Error) {
                    var _unused_var__etf5q3_3 = $p_3;
                    tmp_22 = null;
                  } else {
                    throw $p_3;
                  }
                  tmp_21 = tmp_22;
                }
                var tmp$ret$59 = tmp_21;
                var tmp$ret$58 = new TypeInfo(tmp_19, tmp_20, tmp$ret$59);
                this_0.t3m(tmp$ret$58);
              } else {
                if (body_1 instanceof OutgoingContent) {
                  this_0.c3j_1 = body_1;
                  this_0.t3m(null);
                } else {
                  this_0.c3j_1 = body_1;
                  // Inline function 'io.ktor.util.reflect.typeInfo' call
                  var tmp_23 = getKClass(MultiPartFormDataContent);
                  var tmp_24 = null instanceof MultiPartFormDataContent;
                  // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
                  var tmp_25;
                  try {
                    tmp_25 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                  } catch ($p_4) {
                    var tmp_26;
                    if ($p_4 instanceof Error) {
                      var _unused_var__etf5q3_4 = $p_4;
                      tmp_26 = null;
                    } else {
                      throw $p_4;
                    }
                    tmp_25 = tmp_26;
                  }
                  var tmp$ret$61 = tmp_25;
                  var tmp$ret$60 = new TypeInfo(tmp_23, tmp_24, tmp$ret$61);
                  this_0.t3m(tmp$ret$60);
                }
              }
            }
          }
        }
      }
      // Inline function 'io.ktor.client.request.request' call
      var tmp$ret$8 = yield* (new HttpStatement(this_0, tmp0)).r3y($completion);
      tmp$ret$0 = yield* tmp.m41(tmp$ret$8, $completion);
      break $l$block_0;
    } catch ($p_5) {
      if ($p_5 instanceof Error) {
        var e = $p_5;
        exception = e;
        throw e;
      } else {
        throw $p_5;
      }
    }
    finally {
      closeFinally(tmp0, exception);
    }
  }
  return tmp$ret$0;
}
function HttpRequest$canSendOnly($this, param) {
  if (param.o40_1.equals(HttpParameter$Type$JSON$getInstance()))
    return true;
  var tmp0_subject = param.u40();
  return tmp0_subject.equals(ContentType$Application$getInstance().k2u_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().m2v_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().o2v_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().j2v_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().q2w_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().r2w_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().t2w_1) ? true : tmp0_subject.equals(ContentType.c2u('video', 'webm')) ? true : false;
}
function HttpRequest$HttpRequest$proceed$lambda($req) {
  return ($this$HttpClient) => {
    applySystemProxy($this$HttpClient);
    if ($req.h41_1) {
      applySkipSSLValidation($this$HttpClient);
    }
    $this$HttpClient.l3i_1 = $req.g41_1;
    return Unit$instance;
  };
}
function HttpRequest$HttpRequest$proceed$lambda_0($req) {
  return ($this$headers) => {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = $req.d41_1.z4().y3();
    while (_iterator__ex2g4s.z3()) {
      var element = _iterator__ex2g4s.a4();
      // Inline function 'kotlin.collections.component1' call
      var k = element.a5();
      // Inline function 'kotlin.collections.component2' call
      var v = element.b5();
      $this$headers.p2o(k, v);
    }
    return Unit$instance;
  };
}
function HttpRequest$HttpRequest$proceed$lambda_1($req) {
  return ($this$timeout) => {
    $this$timeout.o3s($req.i41_1);
    $this$timeout.p3s($req.j41_1);
    $this$timeout.q3s($req.k41_1);
    return Unit$instance;
  };
}
var HttpResponse$Companion$instance;
function HttpResponse$Companion$getInstance() {
  HttpResponse$static_init();
  return HttpResponse$Companion$instance;
}
function HttpResponse$Companion$HttpResponse$Companion$mapper$lambda($this$Json) {
  $this$Json.x21_1 = true;
  return Unit$instance;
}
var HttpResponse$static_init_state;
function HttpResponse$static_init() {
  var state = HttpResponse$static_init_state;
  if (!state)
    return Unit$instance;
  if (state === 2) {
    staticInitializationFailureWithClassName(HttpResponse);
  }
  HttpResponse$static_init_state = 0;
  try {
    if (HttpResponse$Companion$instance === VOID)
      new HttpResponse$Companion();
  } catch ($p) {
    var reason = $p;
    HttpResponse$static_init_state = 2;
    staticInitializationFailure(reason);
  }
}
function HttpResponse$HttpResponse$stringBody$delegate$lambda(this$0) {
  return () => decodeToString(this$0.x41_1);
}
function HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf() {
  return constructCallableReference((p0) => p0.z41(), 1, 0, 32);
}
function applySystemProxy(_this__u8e3s4) {
  var proxyUrl = proxyUrlFromEnv();
  // Inline function 'kotlin.text.isNullOrBlank' call
  if (!(proxyUrl == null || isBlank(proxyUrl))) {
    _this__u8e3s4.i3j(applySystemProxy$lambda(proxyUrl));
  }
}
function applySystemProxy$lambda($proxyUrl) {
  return ($this$engine) => {
    $this$engine.e3n_1 = ProxyBuilder$instance.k40(Url($proxyUrl));
    return Unit$instance;
  };
}
function applySkipSSLValidation(_this__u8e3s4) {
  throw IllegalStateException.k1('Skip SSL Validation is not supported on JS target.');
}
function proxyUrlFromEnv() {
  return null;
}
//region block: post-declaration
initMetadataForClass(HttpParameter$Type, 'Type');
initMetadataForCompanion(HttpParameter$Companion);
initMetadataForClass(HttpParameter, 'HttpParameter');
initMetadataForClass(HttpRequest, 'HttpRequest', HttpRequest, VOID, VOID, [0, 1]);
initMetadataForCompanion(HttpResponse$Companion, VOID, VOID, [1]);
initMetadataForClass(HttpResponse, 'HttpResponse');
//endregion
//region block: init
HttpParameter$Type$static_init_state = 1;
HttpParameter$Companion$instance = new HttpParameter$Companion();
HttpResponse$static_init_state = 1;
//endregion
//region block: exports
export {
  HttpRequest as HttpRequest3gg7t5d9j2hk9,
};
//endregion

//# sourceMappingURL=khttpclient.mjs.map
