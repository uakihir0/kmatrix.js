import {
  ArrayList3it5z8td81qkl as ArrayList,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  orPromise1iucc2to2udt2 as orPromise,
  constructCallableReference23y65rf941mch as constructCallableReference,
  toString1pkumu07cwy4m as toString,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  THROW_CCE2g6jy02ryeudk as THROW_CCE,
  isInterface3d6p8outrmvmk as isInterface,
  $3l5vvh8yg0ier as $,
  equals2au1ep9vhcato as equals,
  FunctionAdapter3lcrrz3moet5b as FunctionAdapter,
  hashCodeq5arwsb9dgti as hashCode,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  VOID3gxj6tk5isa35 as VOID,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  getKClassFromExpression348iqjl4fnx2f as getKClassFromExpression,
  KtMap140uvy3s5zad8 as KtMap,
  KtSetjrjc7fhfd6b9 as KtSet,
  firstOrNull1gk7vzkf4h3nq as firstOrNull,
  StringCompanionObject$instance2dx16b5pp3v3z as StringCompanionObject$instance,
  isArray1hxjqtqy632bc as isArray,
  KtList3hktaavzmj137 as KtList,
  Exceptiondt2hlxn7j7vw as Exception,
  joinToString1cxrrlmo0chqs as joinToString,
  to2cs3ny02qtbcb as to,
  filterNotNull3qfgcwmxhwfxe as filterNotNull,
  collectionSizeOrDefault36dulx8yinfqm as collectionSizeOrDefault,
  HashSet2dzve9y63nf0v as HashSet,
  singleOrNullrknfaxokm1sl as singleOrNull,
  Collection1k04j3hzsbod0 as Collection,
  KClass1cc9rfeybg8hs as KClass,
  emptyList1g2z5xcrvp2zy as emptyList,
} from './kotlin-kotlin-stdlib.mjs';
import {
  KSerializerzf77vz1967fq as KSerializer,
  BinaryFormat3f3aelhmz0ro1 as BinaryFormat,
  StringFormat2r2ka8mzcb3mi as StringFormat,
  SerializationExceptioneqrdve3ts2n9 as SerializationException,
  serializerOrNull31x2b6nu6gruj as serializerOrNull,
  serializer1rka18p0rjk4x as serializer,
  MapSerializer11kmegt3g5c1g as MapSerializer,
  SetSerializert3lb0yy9iftr as SetSerializer,
  serializer1x79l67jvwntn as serializer_0,
  ListSerializer1hxuk9dx5n9du as ListSerializer,
  get_nullable197rfua9r7fsz as get_nullable,
} from './kotlinx-serialization-kotlinx-serialization-core.mjs';
import {
  ByteArrayContent9zol65b22hp0 as ByteArrayContent,
  withCharsetIfNeeded3sz33ys0x9vfx as withCharsetIfNeeded,
  TextContent1rb6ftlpvl1d2 as TextContent,
} from './ktor-ktor-http.mjs';
import {
  FlowCollector26clgpmzihvke as FlowCollector,
  asFlow3ngsnn5xpz8pw as asFlow,
  firstOrNull1sz36fdcyca21 as firstOrNull_0,
} from './kotlinx-coroutines-core.mjs';
import { KotlinxSerializerJsonSchemaInference2pgk3rid93x2d as KotlinxSerializerJsonSchemaInference } from './ktor-ktor-openapi-schema.mjs';
import {
  readBuffery45c0omfxhxc as readBuffer,
  ByteReadChannel2ndu7k90iil3s as ByteReadChannel,
  discard3ugntd47xyll6 as discard,
  readText27783kyxjxi1g as readText,
} from './ktor-ktor-io.mjs';
import { readByteArray1ri21h2rciakw as readByteArray } from './kotlinx-io-kotlinx-io-core.mjs';
import { JsonConvertExceptiongnc5x6xwaf77 as JsonConvertException } from './ktor-ktor-serialization.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class KotlinxSerializationConverter$sam$kotlinx_coroutines_flow_FlowCollector$0 {
  constructor(function_0) {
    this.w5h_1 = function_0;
  }
  *q1a(value, $completion) {
    return yield* $(this.w5h_1(value, $completion), $completion);
  }
  r6() {
    return this.w5h_1;
  }
  equals(other) {
    var tmp;
    if (!(other == null) && isInterface(other, FlowCollector)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.r6(), other.r6());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  hashCode() {
    return hashCode(this.r6());
  }
}
class KotlinxSerializationConverter$serialize$$inlined$map$1 {
  constructor($this, $contentType, $charset, $typeInfo, $value) {
    this.x5h_1 = $this;
    this.y5h_1 = $contentType;
    this.z5h_1 = $charset;
    this.a5i_1 = $typeInfo;
    this.b5i_1 = $value;
  }
  *p1a(collector, $completion) {
    var tmp = _no_name_provided_$KotlinxSerializationConverter$serialize$o$collect$slambda_xqkywh(collector, this.y5h_1, this.z5h_1, this.a5i_1, this.b5i_1);
    yield* this.x5h_1.n1a(new KotlinxSerializationConverter$sam$kotlinx_coroutines_flow_FlowCollector$0(tmp), $completion);
    return Unit$instance;
  }
  n1a(collector, $completion) {
    return this.p1a(collector, $completion);
  }
}
class KotlinxSerializationConverter {
  constructor(format) {
    this.c5i_1 = format;
    this.d5i_1 = extensions(this.c5i_1);
    this.e5i_1 = new KotlinxSerializerJsonSchemaInference(this.c5i_1.g1e());
    var tmp;
    var tmp_0 = this.c5i_1;
    if (isInterface(tmp_0, BinaryFormat)) {
      tmp = true;
    } else {
      var tmp_1 = this.c5i_1;
      tmp = isInterface(tmp_1, StringFormat);
    }
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message = 'Only binary and string formats are supported, ' + toString(this.c5i_1) + ' is not supported.';
      throw IllegalArgumentException.t(toString(message));
    }
  }
  *f5i(contentType, charset, typeInfo, value, $completion) {
    // Inline function 'kotlinx.coroutines.flow.map' call
    // Inline function 'kotlinx.coroutines.flow.unsafeTransform' call
    var this_0 = asFlow(this.d5i_1);
    // Inline function 'kotlinx.coroutines.flow.internal.unsafeFlow' call
    var tmp = new KotlinxSerializationConverter$serialize$$inlined$map$1(this_0, contentType, charset, typeInfo, value);
    var fromExtension = yield* firstOrNull_0(tmp, KotlinxSerializationConverter$KotlinxSerializationConverter$serialize$slambda(), $completion);
    if (!(fromExtension == null))
      return fromExtension;
    var tmp_0;
    try {
      tmp_0 = serializerForTypeInfo(this.c5i_1.g1e(), typeInfo);
    } catch ($p) {
      var tmp_1;
      if ($p instanceof SerializationException) {
        var cause = $p;
        tmp_1 = guessSerializer(value, this.c5i_1.g1e());
      } else {
        throw $p;
      }
      tmp_0 = tmp_1;
    }
    var serializer = tmp_0;
    return KotlinxSerializationConverter$serializeContent(this, serializer, this.c5i_1, value, contentType, charset);
  }
  q5h(contentType, charset, typeInfo, value, $completion) {
    return this.f5i(contentType, charset, typeInfo, value, $completion);
  }
  *u3g(charset, typeInfo, content, $completion) {
    var contentPacket = yield* readBuffer(content, $completion);
    var _iterator__ex2g4s = this.d5i_1.y3();
    $l$loop: while (_iterator__ex2g4s.z3()) {
      var ext = _iterator__ex2g4s.a4();
      var tmp0_elvis_lhs = yield* ext.u3g(charset, typeInfo, ByteReadChannel(contentPacket), $completion);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        continue $l$loop;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      return tmp;
    }
    var serializer = serializerForTypeInfo(this.c5i_1.g1e(), typeInfo);
    try {
      var tmp1_subject = this.c5i_1;
      var tmp_0;
      if (isInterface(tmp1_subject, StringFormat)) {
        tmp_0 = this.c5i_1.t1e(serializer, readText(contentPacket, charset));
      } else {
        if (isInterface(tmp1_subject, BinaryFormat)) {
          tmp_0 = this.c5i_1.v1e(serializer, readByteArray(contentPacket));
        } else {
          discard(contentPacket);
          // Inline function 'kotlin.error' call
          var message = 'Unsupported format ' + toString(this.c5i_1);
          throw IllegalStateException.k1(toString(message));
        }
      }
      return tmp_0;
    } catch ($p) {
      if ($p instanceof Error) {
        var cause = $p;
        throw JsonConvertException.n3g('Illegal input: ' + cause.message, cause);
      } else {
        throw $p;
      }
    }
  }
}
//endregion
function extensions(format) {
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = get_providers();
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList.u4();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.y3();
  while (_iterator__ex2g4s.z3()) {
    var element = _iterator__ex2g4s.a4();
    var tmp0_safe_receiver = element.v5h(format);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.j4(tmp0_safe_receiver);
    }
  }
  return destination;
}
function serialization(_this__u8e3s4, contentType, format) {
  _this__u8e3s4.s3g(contentType, new KotlinxSerializationConverter(format));
}
function _no_name_provided_$KotlinxSerializationConverter$serialize$o$collect$slambda_xqkywh($$this$unsafeFlow, $contentType, $charset, $typeInfo, $value) {
  return constructCallableReference((value, $completion) => orPromise($completion, function *($completion) {
    var tmp0 = $$this$unsafeFlow;
    var tmp$ret$1 = yield* value.q5h($contentType, $charset, $typeInfo, $value, $completion);
    yield* tmp0.q1a(tmp$ret$1, $completion);
    return Unit$instance;
  }), 1);
}
function KotlinxSerializationConverter$serializeContent($this, serializer, format, value, contentType, charset) {
  var tmp;
  if (isInterface(format, StringFormat)) {
    var content = format.s1e(isInterface(serializer, KSerializer) ? serializer : THROW_CCE(), value);
    tmp = new TextContent(content, withCharsetIfNeeded(contentType, charset));
  } else {
    if (isInterface(format, BinaryFormat)) {
      var content_0 = format.u1e(isInterface(serializer, KSerializer) ? serializer : THROW_CCE(), value);
      tmp = new ByteArrayContent(content_0, contentType);
    } else {
      // Inline function 'kotlin.error' call
      var message = 'Unsupported format ' + toString(format);
      throw IllegalStateException.k1(toString(message));
    }
  }
  return tmp;
}
function KotlinxSerializationConverter$KotlinxSerializationConverter$serialize$slambda() {
  return constructCallableReference((it, $completion) => orPromise($completion, function *($completion) {
    return !(it == null);
  }), 1);
}
function serializerForTypeInfo(_this__u8e3s4, typeInfo) {
  var module_0 = _this__u8e3s4;
  var tmp0_safe_receiver = typeInfo.j2s_1;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    var tmp_0;
    if (tmp0_safe_receiver.o3().w3()) {
      tmp_0 = null;
    } else {
      var tmp0_elvis_lhs = serializerOrNull(module_0, tmp0_safe_receiver);
      tmp_0 = tmp0_elvis_lhs == null ? checkTypeParameters(tmp0_safe_receiver, typeInfo, module_0) : tmp0_elvis_lhs;
    }
    tmp = tmp_0;
  }
  var tmp1_elvis_lhs = tmp;
  var tmp2_elvis_lhs = tmp1_elvis_lhs == null ? module_0.v1f(typeInfo.h2s_1) : tmp1_elvis_lhs;
  var serializer_0 = tmp2_elvis_lhs == null ? serializer(typeInfo.h2s_1) : tmp2_elvis_lhs;
  return maybeNullable(serializer_0, typeInfo.i2s_1);
}
function guessSerializer(value, module_0) {
  var tmp;
  if (value == null) {
    tmp = get_nullable(serializer_0(StringCompanionObject$instance));
  } else {
    if (isInterface(value, KtList)) {
      tmp = ListSerializer(elementSerializer(value, module_0));
    } else {
      if (isArray(value)) {
        var tmp1_safe_receiver = firstOrNull(value);
        var tmp_0;
        if (tmp1_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_0 = guessSerializer(tmp1_safe_receiver, module_0);
        }
        var tmp2_elvis_lhs = tmp_0;
        tmp = tmp2_elvis_lhs == null ? ListSerializer(serializer_0(StringCompanionObject$instance)) : tmp2_elvis_lhs;
      } else {
        if (isInterface(value, KtSet)) {
          tmp = SetSerializer(elementSerializer(value, module_0));
        } else {
          if (isInterface(value, KtMap)) {
            var keySerializer = elementSerializer(value.d6(), module_0);
            var valueSerializer = elementSerializer(value.e6(), module_0);
            tmp = MapSerializer(keySerializer, valueSerializer);
          } else {
            var tmp3_elvis_lhs = module_0.v1f(getKClassFromExpression(value));
            tmp = tmp3_elvis_lhs == null ? serializer(getKClassFromExpression(value)) : tmp3_elvis_lhs;
          }
        }
      }
    }
  }
  var tmp_1 = tmp;
  return isInterface(tmp_1, KSerializer) ? tmp_1 : THROW_CCE();
}
function checkTypeParameters(type, typeInfo, module_0) {
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = type.o3();
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList.u4();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.y3();
  while (_iterator__ex2g4s.z3()) {
    var element = _iterator__ex2g4s.a4();
    var tmp;
    try {
      var tmp0_safe_receiver = element.bo_1;
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.takeIf' call
        var tmp_1;
        if (serializerOrNull(module_0, tmp0_safe_receiver) == null) {
          tmp_1 = tmp0_safe_receiver;
        } else {
          tmp_1 = null;
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } catch ($p) {
      if ($p instanceof Exception) {
        var _unused_var__etf5q3 = $p;
        return null;
      } else {
        throw $p;
      }
    }
    var tmp0_safe_receiver_0 = tmp;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.j4(tmp0_safe_receiver_0);
    }
  }
  var nonSerializableArgs = destination;
  if (nonSerializableArgs.w3())
    return null;
  var argNames = joinToString(nonSerializableArgs, VOID, VOID, VOID, VOID, VOID, checkTypeParameters$lambda);
  var tmp_2;
  if (nonSerializableArgs.l4() === 1) {
    tmp_2 = to('', 'is');
  } else {
    tmp_2 = to('s', 'are');
  }
  var _destruct__k2r9zo = tmp_2;
  var s = _destruct__k2r9zo.sj();
  var be = _destruct__k2r9zo.tj();
  throw SerializationException.g1f('Serializer for type argument' + s + ' ' + argNames + ' ' + be + " not found for '" + typeInfo.h2s_1.s3() + "'. " + ('Ensure that the listed type' + s + ' ' + be + " marked as '@Serializable'."));
}
function maybeNullable(_this__u8e3s4, nullable) {
  var tmp;
  if (nullable) {
    tmp = get_nullable(isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE());
  } else {
    tmp = _this__u8e3s4;
  }
  return tmp;
}
function elementSerializer(_this__u8e3s4, module_0) {
  // Inline function 'kotlin.collections.map' call
  var this_0 = filterNotNull(_this__u8e3s4);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList.s4(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.y3();
  while (_iterator__ex2g4s.z3()) {
    var item = _iterator__ex2g4s.a4();
    var tmp$ret$2 = guessSerializer(item, module_0);
    destination.j4(tmp$ret$2);
  }
  // Inline function 'kotlin.collections.distinctBy' call
  var set = HashSet.pb();
  var list = ArrayList.u4();
  var _iterator__ex2g4s_0 = destination.y3();
  while (_iterator__ex2g4s_0.z3()) {
    var e = _iterator__ex2g4s_0.a4();
    var key = e.v1d().f1g();
    if (set.j4(key)) {
      list.j4(e);
    }
  }
  var serializers = list;
  if (serializers.l4() > 1) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList.s4(collectionSizeOrDefault(serializers, 10));
    var _iterator__ex2g4s_1 = serializers.y3();
    while (_iterator__ex2g4s_1.z3()) {
      var item_0 = _iterator__ex2g4s_1.a4();
      var tmp$ret$7 = item_0.v1d().f1g();
      destination_0.j4(tmp$ret$7);
    }
    // Inline function 'kotlin.error' call
    var message = 'Serializing collections of different element types is not yet supported. ' + ('Selected serializers: ' + toString(destination_0));
    throw IllegalStateException.k1(toString(message));
  }
  var tmp0_elvis_lhs = singleOrNull(serializers);
  var selected = tmp0_elvis_lhs == null ? serializer_0(StringCompanionObject$instance) : tmp0_elvis_lhs;
  if (selected.v1d().y1f()) {
    return selected;
  }
  var tmp$ret$9;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.w3();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$9 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s_2 = _this__u8e3s4.y3();
    while (_iterator__ex2g4s_2.z3()) {
      var element = _iterator__ex2g4s_2.a4();
      if (element == null) {
        tmp$ret$9 = true;
        break $l$block_0;
      }
    }
    tmp$ret$9 = false;
  }
  return maybeNullable(selected, tmp$ret$9);
}
function checkTypeParameters$lambda(it) {
  var clz = it.n3();
  var tmp;
  if (!(clz == null) && isInterface(clz, KClass)) {
    tmp = "'" + clz.s3() + "'";
  } else {
    tmp = "'" + toString(it) + "'";
  }
  return tmp;
}
function get_providers() {
  return emptyList();
}
//region block: post-declaration
initMetadataForClass(KotlinxSerializationConverter$sam$kotlinx_coroutines_flow_FlowCollector$0, 'sam$kotlinx_coroutines_flow_FlowCollector$0', VOID, VOID, [FlowCollector, FunctionAdapter], [1]);
initMetadataForClass(KotlinxSerializationConverter$serialize$$inlined$map$1, VOID, VOID, VOID, VOID, [1]);
initMetadataForClass(KotlinxSerializationConverter, 'KotlinxSerializationConverter', VOID, VOID, VOID, [4, 3]);
//endregion
//region block: exports
export {
  serialization as serialization1fpeds7cruos4,
};
//endregion

//# sourceMappingURL=ktor-ktor-serialization-kotlinx.mjs.map
