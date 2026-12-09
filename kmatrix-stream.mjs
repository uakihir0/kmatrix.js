import {
  VOID3gxj6tk5isa35 as VOID,
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  LinkedHashMap1zhqxkxv3xnkl as LinkedHashMap,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  ArrayList3it5z8td81qkl as ArrayList,
  joinToString1cxrrlmo0chqs as joinToString,
  PrimitiveClasses$getInstance13wbaztpz3e2d as PrimitiveClasses$getInstance,
  arrayOf1akklvh2at202 as arrayOf,
  createKType31ecntyyaay3k as createKType,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  closeFinally1sadm0w9gt3u4 as closeFinally,
  getKClass3t8tygqu4lcxf as getKClass,
  isInterface3d6p8outrmvmk as isInterface,
  fromInt2ii0rejb1w62w as fromInt,
  multiply2k9eolhnz1bjv as multiply,
  Exceptiondt2hlxn7j7vw as Exception,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  shiftLeft3tsh2sstjchzn as shiftLeft,
  Random$Default$getInstancee1f46otjvolq as Random$Default$getInstance,
  add2suhfggl4zvkk as add,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
  protoOf180f3jzyo7rfj as protoOf,
  RuntimeException1r3t0zl97011n as RuntimeException,
  captureStack1fzi4aczwc4hg as captureStack,
} from './kotlin-kotlin-stdlib.mjs';
import {
  flow3tazazxj2t7g4 as flow,
  delayp0o4nsccwai as delay,
} from './kotlinx-coroutines-core.mjs';
import {
  encodeURLParameter1u3y18ab0iker as encodeURLParameter,
  ContentType$Application$getInstance3vhi2qmce4cj0 as ContentType$Application$getInstance,
  HttpMethod$Companion$getInstance29j9s2wnmk34z as HttpMethod$Companion$getInstance,
} from './ktor-ktor-http.mjs';
import {
  HttpClient3584jcajl7sef as HttpClient,
  HttpRequestBuilder15f2nnx9sjuv1 as HttpRequestBuilder,
  url2l6iw5ri21nxb as url,
  header3kx6g3yb4df1r as header,
  HttpStatement3zxb33q8lku as HttpStatement,
  get_HttpTimeout3mcrbvfnvmyx2 as get_HttpTimeout,
} from './ktor-ktor-client-core.mjs';
import { TypeInfo2nbxsuf4v8os2 as TypeInfo } from './ktor-ktor-utils.mjs';
import { SyncResponse9w6o34sib0b5 as SyncResponse } from './kmatrix-core.mjs';
import {
  serializer1i4e9ym37oxmo as serializer,
  KSerializerzf77vz1967fq as KSerializer,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import { IOException1wyutdmfe71nu as IOException } from './kotlinx-io-kotlinx-io-core.mjs';
import { jsonu6qnfo3b405p as json } from './ktor-ktor-serialization-kotlinx-json.mjs';
import { get_ContentNegotiationcp59ye9rorjc as get_ContentNegotiation } from './ktor-ktor-client-content-negotiation.mjs';
import { Jsonsmkyu9xjl7fv as Json } from './kotlinx-serialization-kotlinx-serialization-json.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class MatrixStream {}
function syncStreamWithTimeout(timeout, maxRetry, $super) {
  timeout = timeout === VOID ? 30000n : timeout;
  maxRetry = maxRetry === VOID ? 5 : maxRetry;
  return $super === VOID ? this.g5i(timeout, maxRetry) : $super.g5i.call(this, timeout, maxRetry);
}
function syncStreamWithRequest(request, maxRetry, $super) {
  maxRetry = maxRetry === VOID ? 5 : maxRetry;
  return $super === VOID ? this.h5i(request, maxRetry) : $super.h5i.call(this, request, maxRetry);
}
class MatrixStreamFactory {
  g42(uri, accessToken) {
    return new MatrixStreamImpl(uri, accessToken);
  }
  instance(uri, accessToken, $super) {
    accessToken = accessToken === VOID ? '' : accessToken;
    return $super === VOID ? this.g42(uri, accessToken) : $super.g42.call(this, uri, accessToken);
  }
}
class MatrixStreamImpl$defaultConfig$1 {
  constructor() {
    this.u5i_1 = 30000n;
    this.v5i_1 = 5;
    this.w5i_1 = 1000n;
    this.x5i_1 = 30000n;
    this.y5i_1 = true;
  }
  z5i(_set____db54di) {
    this.u5i_1 = _set____db54di;
  }
  v4i() {
    return this.u5i_1;
  }
  a5j(_set____db54di) {
    this.v5i_1 = _set____db54di;
  }
  r5i() {
    return this.v5i_1;
  }
  s5i() {
    return this.w5i_1;
  }
  t5i() {
    return this.x5i_1;
  }
  c4f() {
    return this.y5i_1;
  }
}
class MatrixStreamImpl$copy$1 {
  constructor(this$0) {
    this.m5i_1 = this$0.l5i_1.u5i_1;
    this.n5i_1 = this$0.l5i_1.v5i_1;
    this.o5i_1 = this$0.l5i_1.w5i_1;
    this.p5i_1 = this$0.l5i_1.x5i_1;
    this.q5i_1 = this$0.l5i_1.y5i_1;
  }
  z5i(_set____db54di) {
    this.m5i_1 = _set____db54di;
  }
  v4i() {
    return this.m5i_1;
  }
  a5j(_set____db54di) {
    this.n5i_1 = _set____db54di;
  }
  r5i() {
    return this.n5i_1;
  }
  s5i() {
    return this.o5i_1;
  }
  t5i() {
    return this.p5i_1;
  }
  c4f() {
    return this.q5i_1;
  }
}
class MatrixStreamImpl {
  constructor(uri, accessToken) {
    this.i5i_1 = uri;
    this.j5i_1 = accessToken;
    this.k5i_1 = Json(VOID, MatrixStreamImpl$MatrixStreamImpl$json$lambda);
    this.l5i_1 = new MatrixStreamImpl$defaultConfig$1();
  }
  uri() {
    return this.i5i_1;
  }
  accessToken() {
    return this.j5i_1;
  }
  g5i(timeout, maxRetry) {
    var config = MatrixStreamImpl$copy(this, this.l5i_1);
    if (timeout == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      config.z5i(timeout);
    }
    // Inline function 'kotlin.let' call
    config.a5j(maxRetry);
    return MatrixStreamImpl$syncStreamInternal(this, null, config);
  }
  h5i(request, maxRetry) {
    var config = MatrixStreamImpl$copy(this, this.l5i_1);
    // Inline function 'kotlin.let' call
    config.a5j(maxRetry);
    return MatrixStreamImpl$syncStreamInternal(this, request, config);
  }
}
class MatrixStreamException extends RuntimeException {
  constructor(message, cause) {
    return new.target.e5j(message, cause);
  }
  static e5j(message, cause) {
    cause = cause === VOID ? null : cause;
    var $this = this.v(message, cause);
    captureStack($this, $this.d5j_1);
    return $this;
  }
}
//endregion
var MatrixStreamFactory$instance;
function MatrixStreamFactory$getInstance() {
  return MatrixStreamFactory$instance;
}
function MatrixStreamImpl$syncStreamInternal($this, request, config) {
  return flow(MatrixStreamImpl$MatrixStreamImpl$syncStreamInternal$slambda(request, config, $this));
}
function *MatrixStreamImpl$fetchSync($this, uri, accessToken, since, request, timeout, $completion) {
  // Inline function 'kotlin.collections.buildMap' call
  // Inline function 'kotlin.collections.buildMapInternal' call
  // Inline function 'kotlin.apply' call
  var this_0 = LinkedHashMap.e7();
  if (!(since == null)) {
    this_0.j6('since', since);
  }
  if (timeout > 0n) {
    this_0.j6('timeout', timeout.toString());
  }
  var tmp1_safe_receiver = request == null ? null : request.filter;
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    this_0.j6('filter', tmp1_safe_receiver);
  }
  var tmp3_safe_receiver = request == null ? null : request.fullState;
  if (tmp3_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    this_0.j6('full_state', tmp3_safe_receiver.toString());
  }
  var tmp5_safe_receiver = request == null ? null : request.setPresence;
  if (tmp5_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    this_0.j6('set_presence', tmp5_safe_receiver);
  }
  var queryParams = this_0.f7();
  var tmp;
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!queryParams.w3()) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList.s4(queryParams.l4());
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = queryParams.z4().y3();
    while (_iterator__ex2g4s.z3()) {
      var item = _iterator__ex2g4s.a4();
      var tmp$ret$14 = item.a5() + '=' + encodeURLParameter(item.b5());
      destination.j4(tmp$ret$14);
    }
    var params = joinToString(destination, '&');
    tmp = uri + '/_matrix/client/v3/sync?' + params;
  } else {
    tmp = uri + '/_matrix/client/v3/sync?timeout=' + timeout.toString();
  }
  var url_0 = tmp;
  var lastException = null;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 3)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      try {
        var tmp0 = HttpClient(MatrixStreamImpl$MatrixStreamImpl$fetchSync$lambda(timeout, $this));
        var tmp$ret$17;
        $l$block: {
          // Inline function 'kotlin.use' call
          var exception = null;
          try {
            // Inline function 'io.ktor.client.request.get' call
            // Inline function 'io.ktor.client.request.get' call
            // Inline function 'kotlin.apply' call
            var this_1 = new HttpRequestBuilder();
            url(this_1, url_0);
            header(this_1, 'Authorization', 'Bearer ' + accessToken);
            header(this_1, 'Accept', ContentType$Application$getInstance().k2u_1.toString());
            // Inline function 'io.ktor.client.request.get' call
            this_1.a3j_1 = HttpMethod$Companion$getInstance().a32_1;
            // Inline function 'io.ktor.client.request.request' call
            // Inline function 'io.ktor.client.call.body' call
            var tmp_0 = (yield* (new HttpStatement(this_1, tmp0)).r3y($completion)).b3k();
            // Inline function 'io.ktor.util.reflect.typeInfo' call
            var tmp_1 = PrimitiveClasses$getInstance().wf();
            var tmp_2 = !(null == null) && typeof null === 'string';
            // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
            var tmp_3;
            try {
              tmp_3 = createKType(PrimitiveClasses$getInstance().wf(), arrayOf([]), false);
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
            var tmp$ret$28 = tmp_3;
            var tmp$ret$27 = new TypeInfo(tmp_1, tmp_2, tmp$ret$28);
            var tmp_5 = ensureNotNull(yield* tmp_0.a3k(tmp$ret$27, $completion));
            tmp$ret$17 = typeof tmp_5 === 'string' ? tmp_5 : THROW_CCE();
            break $l$block;
          } catch ($p_0) {
            if ($p_0 instanceof Error) {
              var e = $p_0;
              exception = e;
              throw e;
            } else {
              throw $p_0;
            }
          }
          finally {
            closeFinally(tmp0, exception);
          }
        }
        var body = tmp$ret$17;
        // Inline function 'kotlinx.serialization.json.Json.decodeFromString' call
        var this_2 = $this.k5i_1;
        // Inline function 'kotlinx.serialization.serializer' call
        var this_3 = this_2.g1e();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_4 = serializer(this_3, createKType(getKClass(SyncResponse), arrayOf([]), false));
        var tmp$ret$30 = isInterface(this_4, KSerializer) ? this_4 : THROW_CCE();
        return this_2.t1e(tmp$ret$30, body);
      } catch ($p_1) {
        if ($p_1 instanceof Exception) {
          var e_0 = $p_1;
          lastException = e_0;
          if (e_0 instanceof IOException) {
            // Inline function 'kotlin.Long.times' call
            var other = index + 1 | 0;
            var tmp$ret$32 = multiply(1000n, fromInt(other));
            yield* delay(tmp$ret$32, $completion);
          } else {
            throw e_0;
          }
        } else {
          throw $p_1;
        }
      }
    }
     while (inductionVariable < 3);
  var tmp0_elvis_lhs = lastException;
  throw tmp0_elvis_lhs == null ? IOException.v2g('Unknown error fetching sync') : tmp0_elvis_lhs;
}
function MatrixStreamImpl$copy($this, $receiver) {
  // Inline function 'kotlin.apply' call
  var this_0 = new MatrixStreamImpl$copy$1($this);
  this_0.m5i_1 = $receiver.v4i();
  this_0.n5i_1 = $receiver.r5i();
  this_0.o5i_1 = $receiver.s5i();
  this_0.p5i_1 = $receiver.t5i();
  this_0.q5i_1 = $receiver.c4f();
  return this_0;
}
function MatrixStreamImpl$MatrixStreamImpl$json$lambda($this$Json) {
  $this$Json.x21_1 = true;
  $this$Json.v21_1 = true;
  return Unit$instance;
}
function MatrixStreamImpl$MatrixStreamImpl$syncStreamInternal$slambda($request, $config, this$0) {
  return constructCallableReference(($this$flow, $completion) => orPromise($completion, function *($completion) {
    var tmp0_safe_receiver = $request;
    var since = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.since;
    var retryCount = 0;
    while ($config.c4f()) {
      try {
        var response = yield* /*#__NOINLINE__*/MatrixStreamImpl$fetchSync(this$0, this$0.i5i_1, this$0.j5i_1, since, $request, $config.v4i(), $completion);
        since = response.nextBatch;
        retryCount = 0;
        yield* $this$flow.q1a(response, $completion);
      } catch ($p) {
        if ($p instanceof Exception) {
          var e = $p;
          if (retryCount >= $config.r5i()) {
            throw MatrixStreamException.e5j('Max retry count reached: ' + retryCount, e);
          }
          var tmp0 = multiply($config.s5i(), shiftLeft(1n, retryCount));
          // Inline function 'kotlin.comparisons.minOf' call
          var b = $config.t5i();
          var tmp$ret$0 = tmp0 <= b ? tmp0 : b;
          var backoff = add(tmp$ret$0, Random$Default$getInstance().pm(1000n));
          yield* delay(backoff, $completion);
          retryCount = retryCount + 1 | 0;
        } else {
          throw $p;
        }
      }
    }
    return Unit$instance;
  }), 1);
}
function MatrixStreamImpl$MatrixStreamImpl$fetchSync$lambda$lambda($timeout) {
  return ($this$install) => {
    $this$install.o3s(add($timeout, 5000n));
    return Unit$instance;
  };
}
function MatrixStreamImpl$MatrixStreamImpl$fetchSync$lambda$lambda_0(this$0) {
  return ($this$install) => {
    json($this$install, this$0.k5i_1);
    return Unit$instance;
  };
}
function MatrixStreamImpl$MatrixStreamImpl$fetchSync$lambda($timeout, this$0) {
  return ($this$HttpClient) => {
    var tmp = get_HttpTimeout();
    $this$HttpClient.j3j(tmp, MatrixStreamImpl$MatrixStreamImpl$fetchSync$lambda$lambda($timeout));
    var tmp_0 = get_ContentNegotiation();
    $this$HttpClient.j3j(tmp_0, MatrixStreamImpl$MatrixStreamImpl$fetchSync$lambda$lambda_0(this$0));
    return Unit$instance;
  };
}
//region block: post-declaration
initMetadataForInterface(MatrixStream, 'MatrixStream');
initMetadataForObject(MatrixStreamFactory, 'MatrixStreamFactory');
initMetadataForClass(MatrixStreamImpl$defaultConfig$1);
initMetadataForClass(MatrixStreamImpl$copy$1);
protoOf(MatrixStreamImpl).syncStreamWithTimeout = syncStreamWithTimeout;
protoOf(MatrixStreamImpl).syncStreamWithRequest = syncStreamWithRequest;
initMetadataForClass(MatrixStreamImpl, 'MatrixStreamImpl', VOID, VOID, [MatrixStream], [5]);
initMetadataForClass(MatrixStreamException, 'MatrixStreamException');
//endregion
//region block: init
MatrixStreamFactory$instance = new MatrixStreamFactory();
//endregion
//region block: exports
MatrixStreamFactory.getInstance = MatrixStreamFactory$getInstance;
export {
  MatrixStreamFactory as MatrixStreamFactory,
  MatrixStreamImpl as MatrixStreamImpl,
};
export {
  MatrixStreamFactory$instance as MatrixStreamFactory$instance2xjsc51m3shti,
};
//endregion

//# sourceMappingURL=kmatrix-stream.mjs.map
