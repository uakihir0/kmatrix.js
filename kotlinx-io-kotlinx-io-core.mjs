import {
  IndexOutOfBoundsException1qfr429iumro0 as IndexOutOfBoundsException,
  IllegalArgumentException2asla15b5jaob as IllegalArgumentException,
  subtract2orl8z9upxd9l as subtract,
  Unit$instance3kz1zqli6gr1r as Unit$instance,
  staticInitializationFailureWithClassName361v7ih158jx0 as staticInitializationFailureWithClassName,
  Char$__init__impl__fq95zlrzocepzq3zgi as Char$__init__impl__fq95zl,
  charArrayOf27f4r3dozbrk1 as charArrayOf,
  staticInitializationFailure3bt9sgdbkogwk as staticInitializationFailure,
  toString1pkumu07cwy4m as toString,
  toShort36kaw0zjdq3ex as toShort,
  add2suhfggl4zvkk as add,
  ensureNotNull1e947j3ixpazm as ensureNotNull,
  fromInt2ii0rejb1w62w as fromInt,
  convertToInty04h231mmjoh as convertToInt,
  protoOf180f3jzyo7rfj as protoOf,
  StringBuildermazzzhj6kkai as StringBuilder,
  initMetadataForClassbxx6q50dy2s7 as initMetadataForClass,
  VOID3gxj6tk5isa35 as VOID,
  IllegalStateExceptionkoljg5n0nrlr as IllegalStateException,
  AutoCloseable1l5p57f9lp7kv as AutoCloseable,
  initMetadataForCompanion1wyw17z38v6ac as initMetadataForCompanion,
  createThis2j2avj17cvnv2 as createThis,
  arrayCopytctsywo3h7gj as arrayCopy,
  toByte4i43936u611k as toByte,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
  initMetadataForInterface1egvbzx539z91 as initMetadataForInterface,
  multiply2k9eolhnz1bjv as multiply,
  charCodeAt1yspne1d8erbm as charCodeAt,
  Char$toInt_impl_972ymf28v1p2u6jau5g as Char$toInt_impl_972ymf,
  charArray2ujmm1qusno00 as charArray,
  numberToChar93r9buh19yek as numberToChar,
  concatToString3cxf0c1gqonpo as concatToString,
  captureStack1fzi4aczwc4hg as captureStack,
  Exceptiondt2hlxn7j7vw as Exception,
} from './kotlin-kotlin-stdlib.mjs';
import { UnsafeByteStringOperations$instance2qzwn5iz9dqfo as UnsafeByteStringOperations$instance } from './kotlinx-io-kotlinx-io-bytestring.mjs';
//region block: imports
var imul = Math.imul;
//endregion
//region block: pre-declaration
class Source {}
class Sink {}
function write$default(source, startIndex, endIndex, $super) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  endIndex = endIndex === VOID ? source.length : endIndex;
  var tmp;
  if ($super === VOID) {
    this.b2f(source, startIndex, endIndex);
    tmp = Unit$instance;
  } else {
    tmp = $super.b2f.call(this, source, startIndex, endIndex);
  }
  return tmp;
}
class Buffer {
  constructor() {
    this.k2d_1 = null;
    this.l2d_1 = null;
    this.m2d_1 = 0n;
  }
  l4() {
    return this.m2d_1;
  }
  r2d() {
    return this;
  }
  s2d() {
    return this.l4() === 0n;
  }
  t2d(byteCount) {
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException.t(toString(message));
    }
    if (this.l4() < byteCount) {
      throw EOFException.q2d("Buffer doesn't contain required number of bytes (size: " + this.l4().toString() + ', required: ' + byteCount.toString() + ')');
    }
  }
  u2d(byteCount) {
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount: ' + byteCount.toString() + ' < 0';
      throw IllegalArgumentException.t(toString(message));
    }
    return this.l4() >= byteCount;
  }
  v2d() {
    var tmp0_elvis_lhs = this.k2d_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      Buffer$throwEof(this, 1n);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var segment = tmp;
    var segmentSize = segment.l4();
    if (segmentSize === 0) {
      this.d2e();
      return this.v2d();
    }
    var v = segment.e2e();
    this.m2d_1 = subtract(this.m2d_1, 1n);
    if (segmentSize === 1) {
      this.d2e();
    }
    return v;
  }
  f2e() {
    var tmp0_elvis_lhs = this.k2d_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      Buffer$throwEof(this, 2n);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var segment = tmp;
    var segmentSize = segment.l4();
    if (segmentSize < 2) {
      this.t2d(2n);
      if (segmentSize === 0) {
        this.d2e();
        return this.f2e();
      }
      // Inline function 'kotlinx.io.and' call
      var tmp_0 = (this.v2d() & 255) << 8;
      // Inline function 'kotlinx.io.and' call
      var tmp$ret$1 = this.v2d() & 255;
      return toShort(tmp_0 | tmp$ret$1);
    }
    var v = segment.g2e();
    this.m2d_1 = subtract(this.m2d_1, 2n);
    if (segmentSize === 2) {
      this.d2e();
    }
    return v;
  }
  h2e() {
    return Unit$instance;
  }
  i2e(out, startIndex, endIndex) {
    checkBounds(this.l4(), startIndex, endIndex);
    if (startIndex === endIndex)
      return Unit$instance;
    var currentOffset = startIndex;
    var remainingByteCount = subtract(endIndex, startIndex);
    out.m2d_1 = add(out.m2d_1, remainingByteCount);
    var s = this.k2d_1;
    while (currentOffset >= fromInt(ensureNotNull(s).y2d_1 - s.x2d_1 | 0)) {
      currentOffset = subtract(currentOffset, fromInt(s.y2d_1 - s.x2d_1 | 0));
      s = s.b2e_1;
    }
    while (remainingByteCount > 0n) {
      var copy = ensureNotNull(s).j2e();
      copy.x2d_1 = copy.x2d_1 + convertToInt(currentOffset) | 0;
      var tmp0 = copy.x2d_1 + convertToInt(remainingByteCount) | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = copy.y2d_1;
      copy.y2d_1 = Math.min(tmp0, b);
      // Inline function 'kotlinx.io.Buffer.pushSegment' call
      if (out.k2d_1 == null) {
        out.k2d_1 = copy;
        out.l2d_1 = copy;
      } else if (false) {
        out.l2d_1 = ensureNotNull(out.l2d_1).k2e(copy).l2e();
        if (ensureNotNull(out.l2d_1).c2e_1 == null) {
          out.k2d_1 = out.l2d_1;
        }
      } else {
        out.l2d_1 = ensureNotNull(out.l2d_1).k2e(copy);
      }
      remainingByteCount = subtract(remainingByteCount, fromInt(copy.y2d_1 - copy.x2d_1 | 0));
      currentOffset = 0n;
      s = s.b2e_1;
    }
  }
  m2e() {
    var result = this.l4();
    if (result === 0n)
      return 0n;
    var tail = ensureNotNull(this.l2d_1);
    if (tail.y2d_1 < 8192 && tail.a2e_1) {
      result = subtract(result, fromInt(tail.y2d_1 - tail.x2d_1 | 0));
    }
    return result;
  }
  n2e(position) {
    if (position < 0n || position >= this.l4()) {
      throw IndexOutOfBoundsException.f1('position (' + position.toString() + ') is not within the range [0..size(' + this.l4().toString() + '))');
    }
    if (position === 0n) {
      return ensureNotNull(this.k2d_1).o2e(0);
    }
    $l$block_1: {
      // Inline function 'kotlinx.io.seek' call
      if (this.k2d_1 == null) {
        return ensureNotNull(null).o2e(convertToInt(subtract(position, -1n)));
      }
      if (subtract(this.l4(), position) < position) {
        var s = this.l2d_1;
        var offset = this.l4();
        $l$loop: while (!(s == null) && offset > position) {
          offset = subtract(offset, fromInt(s.y2d_1 - s.x2d_1 | 0));
          if (offset <= position)
            break $l$loop;
          s = s.c2e_1;
        }
        var tmp0 = s;
        var offset_0 = offset;
        return ensureNotNull(tmp0).o2e(convertToInt(subtract(position, offset_0)));
      } else {
        var s_0 = this.k2d_1;
        var offset_1 = 0n;
        $l$loop_0: while (!(s_0 == null)) {
          var tmp0_0 = offset_1;
          // Inline function 'kotlin.Long.plus' call
          var other = s_0.y2d_1 - s_0.x2d_1 | 0;
          var nextOffset = add(tmp0_0, fromInt(other));
          if (nextOffset > position)
            break $l$loop_0;
          s_0 = s_0.b2e_1;
          offset_1 = nextOffset;
        }
        var tmp0_1 = s_0;
        var offset_2 = offset_1;
        return ensureNotNull(tmp0_1).o2e(convertToInt(subtract(position, offset_2)));
      }
    }
  }
  f6() {
    return this.p2e(this.l4());
  }
  p2e(byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException.t(toString(message));
    }
    var remainingByteCount = byteCount;
    while (remainingByteCount > 0n) {
      var tmp0_elvis_lhs = this.k2d_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        throw EOFException.q2d('Buffer exhausted before skipping ' + byteCount.toString() + ' bytes.');
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var head = tmp;
      var tmp0 = remainingByteCount;
      // Inline function 'kotlinx.io.minOf' call
      var b = head.y2d_1 - head.x2d_1 | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_0 = fromInt(b);
      var tmp$ret$3 = tmp0 <= b_0 ? tmp0 : b_0;
      var toSkip = convertToInt(tmp$ret$3);
      this.m2d_1 = subtract(this.m2d_1, fromInt(toSkip));
      remainingByteCount = subtract(remainingByteCount, fromInt(toSkip));
      head.x2d_1 = head.x2d_1 + toSkip | 0;
      if (head.x2d_1 === head.y2d_1) {
        this.d2e();
      }
    }
  }
  q2e(sink, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var tmp0_elvis_lhs = this.k2d_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return -1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var tmp0 = endIndex - startIndex | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = s.l4();
    var toCopy = Math.min(tmp0, b);
    s.r2e(sink, startIndex, startIndex + toCopy | 0);
    this.m2d_1 = subtract(this.m2d_1, fromInt(toCopy));
    if (isEmpty(s)) {
      this.d2e();
    }
    return toCopy;
  }
  s2e(sink, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException.t(toString(message));
    }
    if (this.l4() === 0n)
      return -1n;
    var bytesWritten = byteCount > this.l4() ? this.l4() : byteCount;
    sink.t2e(this, bytesWritten);
    return bytesWritten;
  }
  u2e(sink, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException.t(toString(message));
    }
    if (this.l4() < byteCount) {
      sink.t2e(this, this.l4());
      throw EOFException.q2d('Buffer exhausted before writing ' + byteCount.toString() + ' bytes. Only ' + this.l4().toString() + ' bytes were written.');
    }
    sink.t2e(this, byteCount);
  }
  v2e(sink) {
    var byteCount = this.l4();
    if (byteCount > 0n) {
      sink.t2e(this, byteCount);
    }
    return byteCount;
  }
  w2e() {
    return buffered(new PeekSource(this));
  }
  x2e(minimumCapacity) {
    // Inline function 'kotlin.require' call
    if (!(minimumCapacity >= 1 && minimumCapacity <= 8192)) {
      var message = 'unexpected capacity (' + minimumCapacity + '), should be in range [1, ' + 8192 + ']';
      throw IllegalArgumentException.t(toString(message));
    }
    if (this.l2d_1 == null) {
      var result = SegmentPool$instance.a2f();
      this.k2d_1 = result;
      this.l2d_1 = result;
      return result;
    }
    var t = ensureNotNull(this.l2d_1);
    if ((t.y2d_1 + minimumCapacity | 0) > 8192 || !t.a2e_1) {
      var newTail = t.k2e(SegmentPool$instance.a2f());
      this.l2d_1 = newTail;
      return newTail;
    }
    return t;
  }
  b2f(source, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = source.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var currentOffset = startIndex;
    while (currentOffset < endIndex) {
      var tail = this.x2e(1);
      var tmp0 = endIndex - currentOffset | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = tail.c2f();
      var toCopy = Math.min(tmp0, b);
      tail.d2f(source, currentOffset, currentOffset + toCopy | 0);
      currentOffset = currentOffset + toCopy | 0;
    }
    var tmp0_0 = this.m2d_1;
    // Inline function 'kotlin.Long.plus' call
    var other = endIndex - startIndex | 0;
    this.m2d_1 = add(tmp0_0, fromInt(other));
  }
  f2f(source, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException.t(toString(message));
    }
    var remainingByteCount = byteCount;
    while (remainingByteCount > 0n) {
      var read = source.s2e(this, remainingByteCount);
      if (read === -1n) {
        throw EOFException.q2d('Source exhausted before reading ' + byteCount.toString() + ' bytes. ' + ('Only ' + subtract(byteCount, remainingByteCount).toString() + ' were read.'));
      }
      remainingByteCount = subtract(remainingByteCount, read);
    }
  }
  t2e(source, byteCount) {
    // Inline function 'kotlin.require' call
    if (!!(source === this)) {
      var message = 'source == this';
      throw IllegalArgumentException.t(toString(message));
    }
    checkOffsetAndCount(source.m2d_1, 0n, byteCount);
    var remainingByteCount = byteCount;
    while (remainingByteCount > 0n) {
      if (remainingByteCount < fromInt(ensureNotNull(source.k2d_1).l4())) {
        var tail = this.l2d_1;
        var tmp;
        if (!(tail == null) && tail.a2e_1) {
          var tmp0 = remainingByteCount;
          // Inline function 'kotlin.Long.plus' call
          var other = tail.y2d_1;
          var tmp0_0 = add(tmp0, fromInt(other));
          // Inline function 'kotlin.Long.minus' call
          var other_0 = tail.g2f() ? 0 : tail.x2d_1;
          tmp = subtract(tmp0_0, fromInt(other_0)) <= 8192n;
        } else {
          tmp = false;
        }
        if (tmp) {
          ensureNotNull(source.k2d_1).i2f(tail, convertToInt(remainingByteCount));
          source.m2d_1 = subtract(source.m2d_1, remainingByteCount);
          this.m2d_1 = add(this.m2d_1, remainingByteCount);
          return Unit$instance;
        } else {
          source.k2d_1 = ensureNotNull(source.k2d_1).h2f(convertToInt(remainingByteCount));
        }
      }
      var segmentToMove = ensureNotNull(source.k2d_1);
      var movedByteCount = fromInt(segmentToMove.l4());
      source.k2d_1 = segmentToMove.j2f();
      if (source.k2d_1 == null) {
        source.l2d_1 = null;
      }
      // Inline function 'kotlinx.io.Buffer.pushSegment' call
      if (this.k2d_1 == null) {
        this.k2d_1 = segmentToMove;
        this.l2d_1 = segmentToMove;
      } else if (true) {
        this.l2d_1 = ensureNotNull(this.l2d_1).k2e(segmentToMove).l2e();
        if (ensureNotNull(this.l2d_1).c2e_1 == null) {
          this.k2d_1 = this.l2d_1;
        }
      } else {
        this.l2d_1 = ensureNotNull(this.l2d_1).k2e(segmentToMove);
      }
      source.m2d_1 = subtract(source.m2d_1, movedByteCount);
      this.m2d_1 = add(this.m2d_1, movedByteCount);
      remainingByteCount = subtract(remainingByteCount, movedByteCount);
    }
  }
  k2f(source) {
    var totalBytesRead = 0n;
    $l$loop: while (true) {
      var readCount = source.s2e(this, 8192n);
      if (readCount === -1n)
        break $l$loop;
      totalBytesRead = add(totalBytesRead, readCount);
    }
    return totalBytesRead;
  }
  l2f(byte) {
    this.x2e(1).m2f(byte);
    this.m2d_1 = add(this.m2d_1, 1n);
  }
  n2f(short) {
    this.x2e(2).o2f(short);
    this.m2d_1 = add(this.m2d_1, 2n);
  }
  y7() {
    return Unit$instance;
  }
  toString() {
    if (this.l4() === 0n)
      return 'Buffer(size=0)';
    var maxPrintableBytes = 64;
    // Inline function 'kotlinx.io.minOf' call
    var b = this.l4();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = fromInt(maxPrintableBytes);
    var tmp$ret$0 = a <= b ? a : b;
    var len = convertToInt(tmp$ret$0);
    var builder = StringBuilder.xc(imul(len, 2) + (this.l4() > fromInt(maxPrintableBytes) ? 1 : 0) | 0);
    var bytesWritten = 0;
    // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.forEachSegment' call
    var curr = this.k2d_1;
    while (!(curr == null)) {
      var tmp0 = get_SegmentReadContextImpl();
      var segment = curr;
      var idx = 0;
      while (bytesWritten < len && idx < segment.l4()) {
        var _unary__edvuaz = idx;
        idx = _unary__edvuaz + 1 | 0;
        var b_0 = tmp0.p2f(segment, _unary__edvuaz);
        bytesWritten = bytesWritten + 1 | 0;
        var tmp = get_HEX_DIGIT_CHARS();
        // Inline function 'kotlinx.io.shr' call
        var tmp$ret$4 = b_0 >> 4;
        var tmp_0 = builder.x3(tmp[tmp$ret$4 & 15]);
        var tmp_1 = get_HEX_DIGIT_CHARS();
        // Inline function 'kotlinx.io.and' call
        var tmp$ret$5 = b_0 & 15;
        tmp_0.x3(tmp_1[tmp$ret$5]);
      }
      curr = curr.b2e_1;
    }
    if (this.l4() > fromInt(maxPrintableBytes)) {
      builder.x3(Char$__init__impl__fq95zl(8230));
    }
    return 'Buffer(size=' + this.l4().toString() + ' hex=' + builder.toString() + ')';
  }
  d2e() {
    var oldHead = ensureNotNull(this.k2d_1);
    var nextHead = oldHead.b2e_1;
    this.k2d_1 = nextHead;
    if (nextHead == null) {
      this.l2d_1 = null;
    } else {
      nextHead.c2e_1 = null;
    }
    oldHead.b2e_1 = null;
    SegmentPool$instance.q2f(oldHead);
  }
  r2f() {
    var oldTail = ensureNotNull(this.l2d_1);
    var newTail = oldTail.c2e_1;
    this.l2d_1 = newTail;
    if (newTail == null) {
      this.k2d_1 = null;
    } else {
      newTail.b2e_1 = null;
    }
    oldTail.c2e_1 = null;
    SegmentPool$instance.q2f(oldTail);
  }
}
class PeekSource {
  constructor(upstream) {
    this.s2f_1 = upstream;
    this.t2f_1 = this.s2f_1.r2d();
    this.u2f_1 = this.t2f_1.k2d_1;
    var tmp0_safe_receiver = this.t2f_1.k2d_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x2d_1;
    this.v2f_1 = tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs;
    this.w2f_1 = false;
    this.x2f_1 = 0n;
  }
  s2e(sink, byteCount) {
    // Inline function 'kotlin.check' call
    if (!!this.w2f_1) {
      var message = 'Source is closed.';
      throw IllegalStateException.k1(toString(message));
    }
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message_0 = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException.t(toString(message_0));
    }
    // Inline function 'kotlin.check' call
    if (!(this.u2f_1 == null || (this.u2f_1 === this.t2f_1.k2d_1 && this.v2f_1 === ensureNotNull(this.t2f_1.k2d_1).x2d_1))) {
      var message_1 = 'Peek source is invalid because upstream source was used';
      throw IllegalStateException.k1(toString(message_1));
    }
    if (byteCount === 0n)
      return 0n;
    // Inline function 'kotlin.Long.plus' call
    var this_0 = this.x2f_1;
    var tmp$ret$7 = add(this_0, fromInt(1));
    if (!this.s2f_1.u2d(tmp$ret$7))
      return -1n;
    if (this.u2f_1 == null && !(this.t2f_1.k2d_1 == null)) {
      this.u2f_1 = this.t2f_1.k2d_1;
      this.v2f_1 = ensureNotNull(this.t2f_1.k2d_1).x2d_1;
    }
    // Inline function 'kotlin.comparisons.minOf' call
    var b = subtract(this.t2f_1.l4(), this.x2f_1);
    var toCopy = byteCount <= b ? byteCount : b;
    this.t2f_1.i2e(sink, this.x2f_1, add(this.x2f_1, toCopy));
    this.x2f_1 = add(this.x2f_1, toCopy);
    return toCopy;
  }
  y7() {
    this.w2f_1 = true;
  }
}
class RealSource {
  constructor(source) {
    this.y2f_1 = source;
    this.z2f_1 = false;
    this.a2g_1 = new Buffer();
  }
  r2d() {
    return this.a2g_1;
  }
  s2e(sink, byteCount) {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.z2f_1) {
      var message = 'Source is closed.';
      throw IllegalStateException.k1(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message_0 = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException.t(toString(message_0));
    }
    if (this.a2g_1.l4() === 0n) {
      var read = this.y2f_1.s2e(this.a2g_1, 8192n);
      if (read === -1n)
        return -1n;
    }
    // Inline function 'kotlin.comparisons.minOf' call
    var b = this.a2g_1.l4();
    var toRead = byteCount <= b ? byteCount : b;
    return this.a2g_1.s2e(sink, toRead);
  }
  s2d() {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.z2f_1) {
      var message = 'Source is closed.';
      throw IllegalStateException.k1(toString(message));
    }
    return this.a2g_1.s2d() && this.y2f_1.s2e(this.a2g_1, 8192n) === -1n;
  }
  t2d(byteCount) {
    if (!this.u2d(byteCount))
      throw EOFException.q2d("Source doesn't contain required number of bytes (" + byteCount.toString() + ').');
  }
  u2d(byteCount) {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.z2f_1) {
      var message = 'Source is closed.';
      throw IllegalStateException.k1(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message_0 = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException.t(toString(message_0));
    }
    while (this.a2g_1.l4() < byteCount) {
      if (this.y2f_1.s2e(this.a2g_1, 8192n) === -1n)
        return false;
    }
    return true;
  }
  v2d() {
    this.t2d(1n);
    return this.a2g_1.v2d();
  }
  q2e(sink, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    if (this.a2g_1.l4() === 0n) {
      var read = this.y2f_1.s2e(this.a2g_1, 8192n);
      if (read === -1n)
        return -1;
    }
    var tmp0 = endIndex - startIndex | 0;
    // Inline function 'kotlinx.io.minOf' call
    var b = this.a2g_1.l4();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = fromInt(tmp0);
    var tmp$ret$1 = a <= b ? a : b;
    var toRead = convertToInt(tmp$ret$1);
    return this.a2g_1.q2e(sink, startIndex, startIndex + toRead | 0);
  }
  u2e(sink, byteCount) {
    try {
      this.t2d(byteCount);
    } catch ($p) {
      if ($p instanceof EOFException) {
        var e = $p;
        sink.t2e(this.a2g_1, this.a2g_1.l4());
        throw e;
      } else {
        throw $p;
      }
    }
    this.a2g_1.u2e(sink, byteCount);
  }
  v2e(sink) {
    var totalBytesWritten = 0n;
    while (!(this.y2f_1.s2e(this.a2g_1, 8192n) === -1n)) {
      var emitByteCount = this.a2g_1.m2e();
      if (emitByteCount > 0n) {
        totalBytesWritten = add(totalBytesWritten, emitByteCount);
        sink.t2e(this.a2g_1, emitByteCount);
      }
    }
    if (this.a2g_1.l4() > 0n) {
      totalBytesWritten = add(totalBytesWritten, this.a2g_1.l4());
      sink.t2e(this.a2g_1, this.a2g_1.l4());
    }
    return totalBytesWritten;
  }
  f2e() {
    this.t2d(2n);
    return this.a2g_1.f2e();
  }
  w2e() {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.z2f_1) {
      var message = 'Source is closed.';
      throw IllegalStateException.k1(toString(message));
    }
    return buffered(new PeekSource(this));
  }
  y7() {
    if (this.z2f_1)
      return Unit$instance;
    this.z2f_1 = true;
    this.y2f_1.y7();
    this.a2g_1.f6();
  }
  toString() {
    return 'buffered(' + toString(this.y2f_1) + ')';
  }
}
class Segment$Companion {
  constructor() {
    this.b2g_1 = 8192;
    this.c2g_1 = 1024;
  }
  d2g() {
    return Segment.e2g();
  }
}
class Segment {
  g2f() {
    var tmp0_safe_receiver = this.z2d_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.f2g();
    return tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
  }
  static e2g() {
    var $this = createThis(this);
    Segment$init_kotlinx_io_Segment($this);
    $this.w2d_1 = new Int8Array(8192);
    $this.a2e_1 = true;
    $this.z2d_1 = null;
    return $this;
  }
  static g2g(data, pos, limit, shareToken, owner) {
    var $this = createThis(this);
    Segment$init_kotlinx_io_Segment($this);
    $this.w2d_1 = data;
    $this.x2d_1 = pos;
    $this.y2d_1 = limit;
    $this.z2d_1 = shareToken;
    $this.a2e_1 = owner;
    return $this;
  }
  j2e() {
    var tmp0_elvis_lhs = this.z2d_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = SegmentPool$instance.h2g();
      this.z2d_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var t = tmp;
    var tmp_0 = this.x2d_1;
    var tmp_1 = this.y2d_1;
    // Inline function 'kotlin.also' call
    t.i2g();
    return Segment.g2g(this.w2d_1, tmp_0, tmp_1, t, false);
  }
  j2f() {
    var result = this.b2e_1;
    if (!(this.c2e_1 == null)) {
      ensureNotNull(this.c2e_1).b2e_1 = this.b2e_1;
    }
    if (!(this.b2e_1 == null)) {
      ensureNotNull(this.b2e_1).c2e_1 = this.c2e_1;
    }
    this.b2e_1 = null;
    this.c2e_1 = null;
    return result;
  }
  k2e(segment) {
    segment.c2e_1 = this;
    segment.b2e_1 = this.b2e_1;
    if (!(this.b2e_1 == null)) {
      ensureNotNull(this.b2e_1).c2e_1 = segment;
    }
    this.b2e_1 = segment;
    return segment;
  }
  h2f(byteCount) {
    // Inline function 'kotlin.require' call
    if (!(byteCount > 0 && byteCount <= (this.y2d_1 - this.x2d_1 | 0))) {
      var message = 'byteCount out of range';
      throw IllegalArgumentException.t(toString(message));
    }
    var prefix;
    if (byteCount >= 1024) {
      prefix = this.j2e();
    } else {
      prefix = SegmentPool$instance.a2f();
      var tmp0 = this.w2d_1;
      var tmp2 = prefix.w2d_1;
      var tmp5 = this.x2d_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.x2d_1 + byteCount | 0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp0, tmp2, 0, tmp5, endIndex);
    }
    prefix.y2d_1 = prefix.x2d_1 + byteCount | 0;
    this.x2d_1 = this.x2d_1 + byteCount | 0;
    if (!(this.c2e_1 == null)) {
      ensureNotNull(this.c2e_1).k2e(prefix);
    } else {
      prefix.b2e_1 = this;
      this.c2e_1 = prefix;
    }
    return prefix;
  }
  l2e() {
    // Inline function 'kotlin.check' call
    if (!!(this.c2e_1 == null)) {
      var message = 'cannot compact';
      throw IllegalStateException.k1(toString(message));
    }
    if (!ensureNotNull(this.c2e_1).a2e_1)
      return this;
    var byteCount = this.y2d_1 - this.x2d_1 | 0;
    var availableByteCount = (8192 - ensureNotNull(this.c2e_1).y2d_1 | 0) + (ensureNotNull(this.c2e_1).g2f() ? 0 : ensureNotNull(this.c2e_1).x2d_1) | 0;
    if (byteCount > availableByteCount)
      return this;
    var predecessor = this.c2e_1;
    this.i2f(ensureNotNull(predecessor), byteCount);
    var successor = this.j2f();
    // Inline function 'kotlin.check' call
    if (!(successor == null)) {
      throw IllegalStateException.k1('Check failed.');
    }
    SegmentPool$instance.q2f(this);
    return predecessor;
  }
  m2f(byte) {
    var _unary__edvuaz = this.y2d_1;
    this.y2d_1 = _unary__edvuaz + 1 | 0;
    this.w2d_1[_unary__edvuaz] = byte;
  }
  o2f(short) {
    var data = this.w2d_1;
    var limit = this.y2d_1;
    var _unary__edvuaz = limit;
    limit = _unary__edvuaz + 1 | 0;
    data[_unary__edvuaz] = toByte((short >>> 8 | 0) & 255);
    var _unary__edvuaz_0 = limit;
    limit = _unary__edvuaz_0 + 1 | 0;
    data[_unary__edvuaz_0] = toByte(short & 255);
    this.y2d_1 = limit;
  }
  e2e() {
    var _unary__edvuaz = this.x2d_1;
    this.x2d_1 = _unary__edvuaz + 1 | 0;
    return this.w2d_1[_unary__edvuaz];
  }
  g2e() {
    var data = this.w2d_1;
    var pos = this.x2d_1;
    var _unary__edvuaz = pos;
    pos = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlinx.io.and' call
    var tmp = (data[_unary__edvuaz] & 255) << 8;
    var _unary__edvuaz_0 = pos;
    pos = _unary__edvuaz_0 + 1 | 0;
    // Inline function 'kotlinx.io.and' call
    var tmp$ret$1 = data[_unary__edvuaz_0] & 255;
    var s = toShort(tmp | tmp$ret$1);
    this.x2d_1 = pos;
    return s;
  }
  i2f(sink, byteCount) {
    // Inline function 'kotlin.check' call
    if (!sink.a2e_1) {
      var message = 'only owner can write';
      throw IllegalStateException.k1(toString(message));
    }
    if ((sink.y2d_1 + byteCount | 0) > 8192) {
      if (sink.g2f())
        throw IllegalArgumentException.s();
      if (((sink.y2d_1 + byteCount | 0) - sink.x2d_1 | 0) > 8192)
        throw IllegalArgumentException.s();
      var tmp0 = sink.w2d_1;
      var tmp2 = sink.w2d_1;
      var tmp5 = sink.x2d_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = sink.y2d_1;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp0, tmp2, 0, tmp5, endIndex);
      sink.y2d_1 = sink.y2d_1 - sink.x2d_1 | 0;
      sink.x2d_1 = 0;
    }
    var tmp0_0 = this.w2d_1;
    var tmp2_0 = sink.w2d_1;
    var tmp4 = sink.y2d_1;
    var tmp6 = this.x2d_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex_0 = this.x2d_1 + byteCount | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp0_0, tmp2_0, tmp4, tmp6, endIndex_0);
    sink.y2d_1 = sink.y2d_1 + byteCount | 0;
    this.x2d_1 = this.x2d_1 + byteCount | 0;
  }
  r2e(dst, dstStartOffset, dstEndOffset) {
    var len = dstEndOffset - dstStartOffset | 0;
    var tmp0 = this.w2d_1;
    var tmp6 = this.x2d_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.x2d_1 + len | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp0, dst, dstStartOffset, tmp6, endIndex);
    this.x2d_1 = this.x2d_1 + len | 0;
  }
  d2f(src, srcStartOffset, srcEndOffset) {
    var tmp2 = this.w2d_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destinationOffset = this.y2d_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(src, tmp2, destinationOffset, srcStartOffset, srcEndOffset);
    this.y2d_1 = this.y2d_1 + (srcEndOffset - srcStartOffset | 0) | 0;
  }
  l4() {
    return this.y2d_1 - this.x2d_1 | 0;
  }
  c2f() {
    return this.w2d_1.length - this.y2d_1 | 0;
  }
  j2g(readOnly) {
    return this.w2d_1;
  }
  o2e(index) {
    return this.w2d_1[this.x2d_1 + index | 0];
  }
  k2g(index, value) {
    this.w2d_1[this.y2d_1 + index | 0] = value;
  }
  l2g(index, b0, b1) {
    var d = this.w2d_1;
    var l = this.y2d_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
  }
  m2g(index, b0, b1, b2) {
    var d = this.w2d_1;
    var l = this.y2d_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
    d[(l + index | 0) + 2 | 0] = b2;
  }
  n2g(index, b0, b1, b2, b3) {
    var d = this.w2d_1;
    var l = this.y2d_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
    d[(l + index | 0) + 2 | 0] = b2;
    d[(l + index | 0) + 3 | 0] = b3;
  }
}
class SegmentCopyTracker {}
class AlwaysSharedCopyTracker extends SegmentCopyTracker {
  constructor() {
    AlwaysSharedCopyTracker$instance = null;
    super();
    AlwaysSharedCopyTracker$instance = this;
  }
  f2g() {
    return true;
  }
  i2g() {
    return Unit$instance;
  }
}
class UnsafeBufferOperations {}
class SegmentReadContextImpl$1 {
  p2f(segment, offset) {
    return segment.o2e(offset);
  }
}
class SegmentWriteContextImpl$1 {
  r2g(segment, offset, value) {
    segment.k2g(offset, value);
  }
  q2g(segment, offset, b0, b1) {
    segment.l2g(offset, b0, b1);
  }
  p2g(segment, offset, b0, b1, b2) {
    segment.m2g(offset, b0, b1, b2);
  }
  o2g(segment, offset, b0, b1, b2, b3) {
    segment.n2g(offset, b0, b1, b2, b3);
  }
}
class BufferIterationContextImpl$1 {
  p2f(segment, offset) {
    return get_SegmentReadContextImpl().p2f(segment, offset);
  }
}
class IOException extends Exception {
  static u2g() {
    var $this = this.n1();
    IOException$init_kotlinx_io_IOException($this);
    return $this;
  }
  static v2g(message) {
    var $this = this.o1(message);
    IOException$init_kotlinx_io_IOException($this);
    return $this;
  }
  static w2g(message, cause) {
    var $this = this.p1(message, cause);
    IOException$init_kotlinx_io_IOException($this);
    return $this;
  }
}
class EOFException extends IOException {
  static x2g() {
    var $this = this.u2g();
    EOFException$init_kotlinx_io_EOFException($this);
    return $this;
  }
  static q2d(message) {
    var $this = this.v2g(message);
    EOFException$init_kotlinx_io_EOFException($this);
    return $this;
  }
}
class SegmentPool {
  constructor() {
    this.y2e_1 = 0;
    this.z2e_1 = 0;
  }
  a2f() {
    return Segment$Companion$instance.d2g();
  }
  q2f(segment) {
  }
  h2g() {
    return AlwaysSharedCopyTracker$getInstance();
  }
}
//endregion
function get_HEX_DIGIT_CHARS() {
  _init_properties__Util_kt__g8tcl9();
  return HEX_DIGIT_CHARS;
}
var HEX_DIGIT_CHARS;
function checkBounds(size, startIndex, endIndex) {
  _init_properties__Util_kt__g8tcl9();
  if (startIndex < 0n || endIndex > size) {
    throw IndexOutOfBoundsException.f1('startIndex (' + startIndex.toString() + ') and endIndex (' + endIndex.toString() + ') must be within the range [0..size(' + size.toString() + '))');
  }
  if (startIndex > endIndex) {
    throw IllegalArgumentException.t('startIndex (' + startIndex.toString() + ') > endIndex (' + endIndex.toString() + ')');
  }
}
function checkOffsetAndCount(size, offset, byteCount) {
  _init_properties__Util_kt__g8tcl9();
  if (offset < 0n || offset > size || subtract(size, offset) < byteCount || byteCount < 0n) {
    throw IllegalArgumentException.t('offset (' + offset.toString() + ') and byteCount (' + byteCount.toString() + ') are not within the range [0..size(' + size.toString() + '))');
  }
}
var properties_initialized__Util_kt_67kc5b;
function _init_properties__Util_kt__g8tcl9() {
  var state = properties_initialized__Util_kt_67kc5b;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized__Util_kt_67kc5b = 0;
  try {
    // Inline function 'kotlin.charArrayOf' call
    HEX_DIGIT_CHARS = charArrayOf([Char$__init__impl__fq95zl(48), Char$__init__impl__fq95zl(49), Char$__init__impl__fq95zl(50), Char$__init__impl__fq95zl(51), Char$__init__impl__fq95zl(52), Char$__init__impl__fq95zl(53), Char$__init__impl__fq95zl(54), Char$__init__impl__fq95zl(55), Char$__init__impl__fq95zl(56), Char$__init__impl__fq95zl(57), Char$__init__impl__fq95zl(97), Char$__init__impl__fq95zl(98), Char$__init__impl__fq95zl(99), Char$__init__impl__fq95zl(100), Char$__init__impl__fq95zl(101), Char$__init__impl__fq95zl(102)]);
  } catch ($p) {
    var reason = $p;
    properties_initialized__Util_kt_67kc5b = 2;
    staticInitializationFailure(reason);
  }
}
function Buffer$throwEof($this, byteCount) {
  throw EOFException.q2d("Buffer doesn't contain required number of bytes (size: " + $this.l4().toString() + ', required: ' + byteCount.toString() + ')');
}
function indexOf(_this__u8e3s4, byte, startIndex, endIndex) {
  startIndex = startIndex === VOID ? 0n : startIndex;
  endIndex = endIndex === VOID ? _this__u8e3s4.l4() : endIndex;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = _this__u8e3s4.l4();
  var endOffset = endIndex <= b ? endIndex : b;
  checkBounds(_this__u8e3s4.l4(), startIndex, endOffset);
  if (startIndex === endOffset)
    return -1n;
  $l$block_1: {
    // Inline function 'kotlinx.io.seek' call
    if (_this__u8e3s4.k2d_1 == null) {
      if (-1n === -1n) {
        return -1n;
      }
      var segment = null;
      var offset = -1n;
      do {
        // Inline function 'kotlin.check' call
        if (!(endOffset > offset)) {
          throw IllegalStateException.k1('Check failed.');
        }
        ensureNotNull(segment);
        var tmp = segment;
        // Inline function 'kotlin.comparisons.maxOf' call
        var a = subtract(startIndex, offset);
        var tmp$ret$4 = a >= 0n ? a : 0n;
        var tmp_0 = convertToInt(tmp$ret$4);
        var tmp0 = fromInt(segment.l4());
        // Inline function 'kotlin.comparisons.minOf' call
        var b_0 = subtract(endOffset, offset);
        var tmp$ret$5 = tmp0 <= b_0 ? tmp0 : b_0;
        var idx = indexOf_0(tmp, byte, tmp_0, convertToInt(tmp$ret$5));
        if (!(idx === -1)) {
          return add(offset, fromInt(idx));
        }
        var tmp0_0 = offset;
        // Inline function 'kotlin.Long.plus' call
        var other = segment.l4();
        offset = add(tmp0_0, fromInt(other));
        segment = segment.b2e_1;
      }
       while (!(segment == null) && offset < endOffset);
      return -1n;
    }
    if (subtract(_this__u8e3s4.l4(), startIndex) < startIndex) {
      var s = _this__u8e3s4.l2d_1;
      var offset_0 = _this__u8e3s4.l4();
      $l$loop: while (!(s == null) && offset_0 > startIndex) {
        offset_0 = subtract(offset_0, fromInt(s.y2d_1 - s.x2d_1 | 0));
        if (offset_0 <= startIndex)
          break $l$loop;
        s = s.c2e_1;
      }
      var tmp0_1 = s;
      var o = offset_0;
      if (o === -1n) {
        return -1n;
      }
      var segment_0 = tmp0_1;
      var offset_1 = o;
      do {
        // Inline function 'kotlin.check' call
        if (!(endOffset > offset_1)) {
          throw IllegalStateException.k1('Check failed.');
        }
        ensureNotNull(segment_0);
        var tmp_1 = segment_0;
        // Inline function 'kotlin.comparisons.maxOf' call
        var a_0 = subtract(startIndex, offset_1);
        var tmp$ret$9 = a_0 >= 0n ? a_0 : 0n;
        var tmp_2 = convertToInt(tmp$ret$9);
        var tmp0_2 = fromInt(segment_0.l4());
        // Inline function 'kotlin.comparisons.minOf' call
        var b_1 = subtract(endOffset, offset_1);
        var tmp$ret$10 = tmp0_2 <= b_1 ? tmp0_2 : b_1;
        var idx_0 = indexOf_0(tmp_1, byte, tmp_2, convertToInt(tmp$ret$10));
        if (!(idx_0 === -1)) {
          return add(offset_1, fromInt(idx_0));
        }
        var tmp0_3 = offset_1;
        // Inline function 'kotlin.Long.plus' call
        var other_0 = segment_0.l4();
        offset_1 = add(tmp0_3, fromInt(other_0));
        segment_0 = segment_0.b2e_1;
      }
       while (!(segment_0 == null) && offset_1 < endOffset);
      return -1n;
    } else {
      var s_0 = _this__u8e3s4.k2d_1;
      var offset_2 = 0n;
      $l$loop_0: while (!(s_0 == null)) {
        var tmp0_4 = offset_2;
        // Inline function 'kotlin.Long.plus' call
        var other_1 = s_0.y2d_1 - s_0.x2d_1 | 0;
        var nextOffset = add(tmp0_4, fromInt(other_1));
        if (nextOffset > startIndex)
          break $l$loop_0;
        s_0 = s_0.b2e_1;
        offset_2 = nextOffset;
      }
      var tmp0_5 = s_0;
      var o_0 = offset_2;
      if (o_0 === -1n) {
        return -1n;
      }
      var segment_1 = tmp0_5;
      var offset_3 = o_0;
      do {
        // Inline function 'kotlin.check' call
        if (!(endOffset > offset_3)) {
          throw IllegalStateException.k1('Check failed.');
        }
        ensureNotNull(segment_1);
        var tmp_3 = segment_1;
        // Inline function 'kotlin.comparisons.maxOf' call
        var a_1 = subtract(startIndex, offset_3);
        var tmp$ret$15 = a_1 >= 0n ? a_1 : 0n;
        var tmp_4 = convertToInt(tmp$ret$15);
        var tmp0_6 = fromInt(segment_1.l4());
        // Inline function 'kotlin.comparisons.minOf' call
        var b_2 = subtract(endOffset, offset_3);
        var tmp$ret$16 = tmp0_6 <= b_2 ? tmp0_6 : b_2;
        var idx_1 = indexOf_0(tmp_3, byte, tmp_4, convertToInt(tmp$ret$16));
        if (!(idx_1 === -1)) {
          return add(offset_3, fromInt(idx_1));
        }
        var tmp0_7 = offset_3;
        // Inline function 'kotlin.Long.plus' call
        var other_2 = segment_1.l4();
        offset_3 = add(tmp0_7, fromInt(other_2));
        segment_1 = segment_1.b2e_1;
      }
       while (!(segment_1 == null) && offset_3 < endOffset);
      return -1n;
    }
  }
}
function readByteString(_this__u8e3s4, byteCount) {
  return UnsafeByteStringOperations$instance.j2d(readByteArray_0(_this__u8e3s4, byteCount));
}
function buffered(_this__u8e3s4) {
  return new RealSource(_this__u8e3s4);
}
var Segment$Companion$instance;
function Segment$init_kotlinx_io_Segment(_this__u8e3s4) {
  _this__u8e3s4.x2d_1 = 0;
  _this__u8e3s4.y2d_1 = 0;
  _this__u8e3s4.z2d_1 = null;
  _this__u8e3s4.a2e_1 = false;
  _this__u8e3s4.b2e_1 = null;
  _this__u8e3s4.c2e_1 = null;
}
function isEmpty(_this__u8e3s4) {
  return _this__u8e3s4.l4() === 0;
}
var AlwaysSharedCopyTracker$instance;
function AlwaysSharedCopyTracker$getInstance() {
  if (AlwaysSharedCopyTracker$instance === VOID)
    new AlwaysSharedCopyTracker();
  return AlwaysSharedCopyTracker$instance;
}
function indexOf_0(_this__u8e3s4, byte, startOffset, endOffset) {
  // Inline function 'kotlin.require' call
  if (!(0 <= startOffset ? startOffset < _this__u8e3s4.l4() : false)) {
    var message = '' + startOffset;
    throw IllegalArgumentException.t(toString(message));
  }
  // Inline function 'kotlin.require' call
  if (!(startOffset <= endOffset ? endOffset <= _this__u8e3s4.l4() : false)) {
    var message_0 = '' + endOffset;
    throw IllegalArgumentException.t(toString(message_0));
  }
  var p = _this__u8e3s4.x2d_1;
  var data = _this__u8e3s4.j2g(true);
  var inductionVariable = startOffset;
  if (inductionVariable < endOffset)
    do {
      var idx = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (data[p + idx | 0] === byte) {
        return idx;
      }
    }
     while (inductionVariable < endOffset);
  return -1;
}
function readByteArray(_this__u8e3s4) {
  return readByteArrayImpl(_this__u8e3s4, -1);
}
function readByteArray_0(_this__u8e3s4, byteCount) {
  // Inline function 'kotlinx.io.checkByteCount' call
  var byteCount_0 = fromInt(byteCount);
  // Inline function 'kotlin.require' call
  if (!(byteCount_0 >= 0n)) {
    var message = 'byteCount (' + byteCount_0.toString() + ') < 0';
    throw IllegalArgumentException.t(toString(message));
  }
  return readByteArrayImpl(_this__u8e3s4, byteCount);
}
function indexOf_1(_this__u8e3s4, byte, startIndex, endIndex) {
  startIndex = startIndex === VOID ? 0n : startIndex;
  endIndex = endIndex === VOID ? 9223372036854775807n : endIndex;
  // Inline function 'kotlin.require' call
  if (!(0n <= startIndex ? startIndex <= endIndex : false)) {
    var tmp;
    if (endIndex < 0n) {
      tmp = 'startIndex (' + startIndex.toString() + ') and endIndex (' + endIndex.toString() + ') should be non negative';
    } else {
      tmp = 'startIndex (' + startIndex.toString() + ') is not within the range [0..endIndex(' + endIndex.toString() + '))';
    }
    var message = tmp;
    throw IllegalArgumentException.t(toString(message));
  }
  if (startIndex === endIndex)
    return -1n;
  var offset = startIndex;
  $l$loop: while (true) {
    var tmp_0;
    if (offset < endIndex) {
      // Inline function 'kotlin.Long.plus' call
      var this_0 = offset;
      var tmp$ret$2 = add(this_0, fromInt(1));
      tmp_0 = _this__u8e3s4.u2d(tmp$ret$2);
    } else {
      tmp_0 = false;
    }
    if (!tmp_0) {
      break $l$loop;
    }
    var tmp_1 = _this__u8e3s4.r2d();
    var tmp_2 = offset;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = _this__u8e3s4.r2d().l4();
    var tmp$ret$3 = endIndex <= b ? endIndex : b;
    var idx = indexOf(tmp_1, byte, tmp_2, tmp$ret$3);
    if (!(idx === -1n)) {
      return idx;
    }
    offset = _this__u8e3s4.r2d().l4();
  }
  return -1n;
}
function readByteArrayImpl(_this__u8e3s4, size) {
  var arraySize = size;
  if (size === -1) {
    var fetchSize = 2147483647n;
    while (_this__u8e3s4.r2d().l4() < 2147483647n && _this__u8e3s4.u2d(fetchSize)) {
      // Inline function 'kotlin.Long.times' call
      var this_0 = fetchSize;
      fetchSize = multiply(this_0, fromInt(2));
    }
    // Inline function 'kotlin.check' call
    if (!(_this__u8e3s4.r2d().l4() < 2147483647n)) {
      var message = "Can't create an array of size " + _this__u8e3s4.r2d().l4().toString();
      throw IllegalStateException.k1(toString(message));
    }
    arraySize = convertToInt(_this__u8e3s4.r2d().l4());
  } else {
    _this__u8e3s4.t2d(fromInt(size));
  }
  var array = new Int8Array(arraySize);
  readTo(_this__u8e3s4.r2d(), array);
  return array;
}
function readTo(_this__u8e3s4, sink, startIndex, endIndex) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  endIndex = endIndex === VOID ? sink.length : endIndex;
  // Inline function 'kotlinx.io.checkBounds' call
  var size = sink.length;
  checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
  var offset = startIndex;
  while (offset < endIndex) {
    var bytesRead = _this__u8e3s4.q2e(sink, offset, endIndex);
    if (bytesRead === -1) {
      throw EOFException.q2d('Source exhausted before reading ' + (endIndex - startIndex | 0) + ' bytes. ' + ('Only ' + bytesRead + ' bytes were read.'));
    }
    offset = offset + bytesRead | 0;
  }
}
function readString(_this__u8e3s4, byteCount) {
  _this__u8e3s4.t2d(byteCount);
  return commonReadUtf8(_this__u8e3s4.r2d(), byteCount);
}
function readString_0(_this__u8e3s4) {
  return commonReadUtf8(_this__u8e3s4, _this__u8e3s4.l4());
}
function readString_1(_this__u8e3s4) {
  _this__u8e3s4.u2d(9223372036854775807n);
  return commonReadUtf8(_this__u8e3s4.r2d(), _this__u8e3s4.r2d().l4());
}
function writeString(_this__u8e3s4, string, startIndex, endIndex) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  endIndex = endIndex === VOID ? string.length : endIndex;
  // Inline function 'kotlinx.io.checkBounds' call
  var size = string.length;
  checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
  // Inline function 'kotlinx.io.writeToInternalBuffer' call
  // Inline function 'kotlinx.io.commonWriteUtf8' call
  var this_0 = _this__u8e3s4.r2d();
  var i = startIndex;
  while (i < endIndex) {
    var p0 = i;
    // Inline function 'kotlin.code' call
    var this_1 = charCodeAt(string, p0);
    var c = Char$toInt_impl_972ymf(this_1);
    if (c < 128) {
      $l$block_0: {
        // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
        var tail = this_0.x2e(1);
        var ctx = get_SegmentWriteContextImpl();
        var segmentOffset = -i | 0;
        // Inline function 'kotlin.comparisons.minOf' call
        var b = i + tail.c2f() | 0;
        var runLimit = Math.min(endIndex, b);
        var _unary__edvuaz = i;
        i = _unary__edvuaz + 1 | 0;
        ctx.r2g(tail, segmentOffset + _unary__edvuaz | 0, toByte(c));
        $l$loop: while (i < runLimit) {
          var p0_0 = i;
          // Inline function 'kotlin.code' call
          var this_2 = charCodeAt(string, p0_0);
          c = Char$toInt_impl_972ymf(this_2);
          if (c >= 128)
            break $l$loop;
          var _unary__edvuaz_0 = i;
          i = _unary__edvuaz_0 + 1 | 0;
          ctx.r2g(tail, segmentOffset + _unary__edvuaz_0 | 0, toByte(c));
        }
        var bytesWritten = i + segmentOffset | 0;
        if (bytesWritten === 1) {
          tail.y2d_1 = tail.y2d_1 + bytesWritten | 0;
          // Inline function 'kotlin.Long.plus' call
          var this_3 = this_0.m2d_1;
          this_0.m2d_1 = add(this_3, fromInt(bytesWritten));
          break $l$block_0;
        }
        // Inline function 'kotlin.check' call
        if (!(0 <= bytesWritten ? bytesWritten <= tail.c2f() : false)) {
          var message = 'Invalid number of bytes written: ' + bytesWritten + '. Should be in 0..' + tail.c2f();
          throw IllegalStateException.k1(toString(message));
        }
        if (!(bytesWritten === 0)) {
          tail.y2d_1 = tail.y2d_1 + bytesWritten | 0;
          // Inline function 'kotlin.Long.plus' call
          var this_4 = this_0.m2d_1;
          this_0.m2d_1 = add(this_4, fromInt(bytesWritten));
          break $l$block_0;
        }
        if (isEmpty(tail)) {
          this_0.r2f();
        }
      }
    } else if (c < 2048) {
      $l$block_2: {
        // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
        var tail_0 = this_0.x2e(2);
        get_SegmentWriteContextImpl().q2g(tail_0, 0, toByte(c >> 6 | 192), toByte(c & 63 | 128));
        var bytesWritten_0 = 2;
        if (bytesWritten_0 === 2) {
          tail_0.y2d_1 = tail_0.y2d_1 + bytesWritten_0 | 0;
          // Inline function 'kotlin.Long.plus' call
          var this_5 = this_0.m2d_1;
          this_0.m2d_1 = add(this_5, fromInt(bytesWritten_0));
          break $l$block_2;
        }
        // Inline function 'kotlin.check' call
        if (!(0 <= bytesWritten_0 ? bytesWritten_0 <= tail_0.c2f() : false)) {
          var message_0 = 'Invalid number of bytes written: ' + bytesWritten_0 + '. Should be in 0..' + tail_0.c2f();
          throw IllegalStateException.k1(toString(message_0));
        }
        if (!(bytesWritten_0 === 0)) {
          tail_0.y2d_1 = tail_0.y2d_1 + bytesWritten_0 | 0;
          // Inline function 'kotlin.Long.plus' call
          var this_6 = this_0.m2d_1;
          this_0.m2d_1 = add(this_6, fromInt(bytesWritten_0));
          break $l$block_2;
        }
        if (isEmpty(tail_0)) {
          this_0.r2f();
        }
      }
      i = i + 1 | 0;
    } else if (c < 55296 || c > 57343) {
      $l$block_4: {
        // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
        var tail_1 = this_0.x2e(3);
        get_SegmentWriteContextImpl().p2g(tail_1, 0, toByte(c >> 12 | 224), toByte(c >> 6 & 63 | 128), toByte(c & 63 | 128));
        var bytesWritten_1 = 3;
        if (bytesWritten_1 === 3) {
          tail_1.y2d_1 = tail_1.y2d_1 + bytesWritten_1 | 0;
          // Inline function 'kotlin.Long.plus' call
          var this_7 = this_0.m2d_1;
          this_0.m2d_1 = add(this_7, fromInt(bytesWritten_1));
          break $l$block_4;
        }
        // Inline function 'kotlin.check' call
        if (!(0 <= bytesWritten_1 ? bytesWritten_1 <= tail_1.c2f() : false)) {
          var message_1 = 'Invalid number of bytes written: ' + bytesWritten_1 + '. Should be in 0..' + tail_1.c2f();
          throw IllegalStateException.k1(toString(message_1));
        }
        if (!(bytesWritten_1 === 0)) {
          tail_1.y2d_1 = tail_1.y2d_1 + bytesWritten_1 | 0;
          // Inline function 'kotlin.Long.plus' call
          var this_8 = this_0.m2d_1;
          this_0.m2d_1 = add(this_8, fromInt(bytesWritten_1));
          break $l$block_4;
        }
        if (isEmpty(tail_1)) {
          this_0.r2f();
        }
      }
      i = i + 1 | 0;
    } else {
      var tmp;
      if ((i + 1 | 0) < endIndex) {
        var p0_1 = i + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_9 = charCodeAt(string, p0_1);
        tmp = Char$toInt_impl_972ymf(this_9);
      } else {
        tmp = 0;
      }
      var low = tmp;
      if (c > 56319 || !(56320 <= low ? low <= 57343 : false)) {
        // Inline function 'kotlin.code' call
        var this_10 = Char$__init__impl__fq95zl(63);
        var tmp$ret$29 = Char$toInt_impl_972ymf(this_10);
        this_0.l2f(toByte(tmp$ret$29));
        i = i + 1 | 0;
      } else {
        var codePoint = 65536 + ((c & 1023) << 10 | low & 1023) | 0;
        $l$block_6: {
          // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
          var tail_2 = this_0.x2e(4);
          get_SegmentWriteContextImpl().o2g(tail_2, 0, toByte(codePoint >> 18 | 240), toByte(codePoint >> 12 & 63 | 128), toByte(codePoint >> 6 & 63 | 128), toByte(codePoint & 63 | 128));
          var bytesWritten_2 = 4;
          if (bytesWritten_2 === 4) {
            tail_2.y2d_1 = tail_2.y2d_1 + bytesWritten_2 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_11 = this_0.m2d_1;
            this_0.m2d_1 = add(this_11, fromInt(bytesWritten_2));
            break $l$block_6;
          }
          // Inline function 'kotlin.check' call
          if (!(0 <= bytesWritten_2 ? bytesWritten_2 <= tail_2.c2f() : false)) {
            var message_2 = 'Invalid number of bytes written: ' + bytesWritten_2 + '. Should be in 0..' + tail_2.c2f();
            throw IllegalStateException.k1(toString(message_2));
          }
          if (!(bytesWritten_2 === 0)) {
            tail_2.y2d_1 = tail_2.y2d_1 + bytesWritten_2 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_12 = this_0.m2d_1;
            this_0.m2d_1 = add(this_12, fromInt(bytesWritten_2));
            break $l$block_6;
          }
          if (isEmpty(tail_2)) {
            this_0.r2f();
          }
        }
        i = i + 2 | 0;
      }
    }
  }
  _this__u8e3s4.h2e();
}
function commonReadUtf8(_this__u8e3s4, byteCount) {
  if (byteCount === 0n)
    return '';
  // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.forEachSegment' call
  var curr = _this__u8e3s4.k2d_1;
  while (!(curr == null)) {
    get_SegmentReadContextImpl();
    if (fromInt(curr.l4()) >= byteCount) {
      var result = '';
      // Inline function 'kotlinx.io.unsafe.withData' call
      var tmp0 = curr.j2g(true);
      var tmp2 = curr.x2d_1;
      var tmp0_0 = curr.y2d_1;
      // Inline function 'kotlin.math.min' call
      var b = tmp2 + convertToInt(byteCount) | 0;
      var tmp$ret$4 = Math.min(tmp0_0, b);
      result = commonToUtf8String(tmp0, tmp2, tmp$ret$4);
      _this__u8e3s4.p2e(byteCount);
      return result;
    }
    return commonToUtf8String(readByteArray_0(_this__u8e3s4, convertToInt(byteCount)));
  }
  // Inline function 'kotlin.error' call
  var message = 'Unreacheable';
  throw IllegalStateException.k1(toString(message));
}
function commonToUtf8String(_this__u8e3s4, beginIndex, endIndex) {
  beginIndex = beginIndex === VOID ? 0 : beginIndex;
  endIndex = endIndex === VOID ? _this__u8e3s4.length : endIndex;
  if (beginIndex < 0 || endIndex > _this__u8e3s4.length || beginIndex > endIndex) {
    throw IndexOutOfBoundsException.f1('size=' + _this__u8e3s4.length + ' beginIndex=' + beginIndex + ' endIndex=' + endIndex);
  }
  var chars = charArray(endIndex - beginIndex | 0);
  var length = 0;
  // Inline function 'kotlinx.io.internal.processUtf16Chars' call
  var index = beginIndex;
  while (index < endIndex) {
    var b0 = _this__u8e3s4[index];
    if (b0 >= 0) {
      var c = numberToChar(b0);
      var _unary__edvuaz = length;
      length = _unary__edvuaz + 1 | 0;
      chars[_unary__edvuaz] = c;
      index = index + 1 | 0;
      while (index < endIndex && _this__u8e3s4[index] >= 0) {
        var _unary__edvuaz_0 = index;
        index = _unary__edvuaz_0 + 1 | 0;
        var c_0 = numberToChar(_this__u8e3s4[_unary__edvuaz_0]);
        var _unary__edvuaz_1 = length;
        length = _unary__edvuaz_1 + 1 | 0;
        chars[_unary__edvuaz_1] = c_0;
      }
    } else {
      // Inline function 'kotlinx.io.shr' call
      if (b0 >> 5 === -2) {
        var tmp = index;
        var tmp2 = index;
        var tmp$ret$4;
        $l$block_0: {
          // Inline function 'kotlinx.io.internal.process2Utf8Bytes' call
          if (endIndex <= (tmp2 + 1 | 0)) {
            var c_1 = numberToChar(65533);
            var _unary__edvuaz_2 = length;
            length = _unary__edvuaz_2 + 1 | 0;
            chars[_unary__edvuaz_2] = c_1;
            tmp$ret$4 = 1;
            break $l$block_0;
          }
          var b0_0 = _this__u8e3s4[tmp2];
          var b1 = _this__u8e3s4[tmp2 + 1 | 0];
          // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
          // Inline function 'kotlinx.io.and' call
          if (!((b1 & 192) === 128)) {
            var c_2 = numberToChar(65533);
            var _unary__edvuaz_3 = length;
            length = _unary__edvuaz_3 + 1 | 0;
            chars[_unary__edvuaz_3] = c_2;
            tmp$ret$4 = 1;
            break $l$block_0;
          }
          var codePoint = 3968 ^ b1 ^ b0_0 << 6;
          if (codePoint < 128) {
            var c_3 = numberToChar(65533);
            var _unary__edvuaz_4 = length;
            length = _unary__edvuaz_4 + 1 | 0;
            chars[_unary__edvuaz_4] = c_3;
          } else {
            var c_4 = numberToChar(codePoint);
            var _unary__edvuaz_5 = length;
            length = _unary__edvuaz_5 + 1 | 0;
            chars[_unary__edvuaz_5] = c_4;
          }
          tmp$ret$4 = 2;
        }
        index = tmp + tmp$ret$4 | 0;
      } else {
        // Inline function 'kotlinx.io.shr' call
        if (b0 >> 4 === -2) {
          var tmp_0 = index;
          var tmp2_0 = index;
          var tmp$ret$16;
          $l$block_4: {
            // Inline function 'kotlinx.io.internal.process3Utf8Bytes' call
            if (endIndex <= (tmp2_0 + 2 | 0)) {
              var c_5 = numberToChar(65533);
              var _unary__edvuaz_6 = length;
              length = _unary__edvuaz_6 + 1 | 0;
              chars[_unary__edvuaz_6] = c_5;
              var tmp_1;
              if (endIndex <= (tmp2_0 + 1 | 0)) {
                tmp_1 = true;
              } else {
                // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                // Inline function 'kotlinx.io.and' call
                tmp_1 = !((_this__u8e3s4[tmp2_0 + 1 | 0] & 192) === 128);
              }
              if (tmp_1) {
                tmp$ret$16 = 1;
                break $l$block_4;
              } else {
                tmp$ret$16 = 2;
                break $l$block_4;
              }
            }
            var b0_1 = _this__u8e3s4[tmp2_0];
            var b1_0 = _this__u8e3s4[tmp2_0 + 1 | 0];
            // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
            // Inline function 'kotlinx.io.and' call
            if (!((b1_0 & 192) === 128)) {
              var c_6 = numberToChar(65533);
              var _unary__edvuaz_7 = length;
              length = _unary__edvuaz_7 + 1 | 0;
              chars[_unary__edvuaz_7] = c_6;
              tmp$ret$16 = 1;
              break $l$block_4;
            }
            var b2 = _this__u8e3s4[tmp2_0 + 2 | 0];
            // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
            // Inline function 'kotlinx.io.and' call
            if (!((b2 & 192) === 128)) {
              var c_7 = numberToChar(65533);
              var _unary__edvuaz_8 = length;
              length = _unary__edvuaz_8 + 1 | 0;
              chars[_unary__edvuaz_8] = c_7;
              tmp$ret$16 = 2;
              break $l$block_4;
            }
            var codePoint_0 = -123008 ^ b2 ^ b1_0 << 6 ^ b0_1 << 12;
            if (codePoint_0 < 2048) {
              var c_8 = numberToChar(65533);
              var _unary__edvuaz_9 = length;
              length = _unary__edvuaz_9 + 1 | 0;
              chars[_unary__edvuaz_9] = c_8;
            } else if (55296 <= codePoint_0 ? codePoint_0 <= 57343 : false) {
              var c_9 = numberToChar(65533);
              var _unary__edvuaz_10 = length;
              length = _unary__edvuaz_10 + 1 | 0;
              chars[_unary__edvuaz_10] = c_9;
            } else {
              var c_10 = numberToChar(codePoint_0);
              var _unary__edvuaz_11 = length;
              length = _unary__edvuaz_11 + 1 | 0;
              chars[_unary__edvuaz_11] = c_10;
            }
            tmp$ret$16 = 3;
          }
          index = tmp_0 + tmp$ret$16 | 0;
        } else {
          // Inline function 'kotlinx.io.shr' call
          if (b0 >> 3 === -2) {
            var tmp_2 = index;
            var tmp2_1 = index;
            var tmp$ret$36;
            $l$block_10: {
              // Inline function 'kotlinx.io.internal.process4Utf8Bytes' call
              if (endIndex <= (tmp2_1 + 3 | 0)) {
                if (!(65533 === 65533)) {
                  var c_11 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                  var _unary__edvuaz_12 = length;
                  length = _unary__edvuaz_12 + 1 | 0;
                  chars[_unary__edvuaz_12] = c_11;
                  var c_12 = numberToChar((65533 & 1023) + 56320 | 0);
                  var _unary__edvuaz_13 = length;
                  length = _unary__edvuaz_13 + 1 | 0;
                  chars[_unary__edvuaz_13] = c_12;
                } else {
                  var c_13 = Char$__init__impl__fq95zl(65533);
                  var _unary__edvuaz_14 = length;
                  length = _unary__edvuaz_14 + 1 | 0;
                  chars[_unary__edvuaz_14] = c_13;
                }
                var tmp_3;
                if (endIndex <= (tmp2_1 + 1 | 0)) {
                  tmp_3 = true;
                } else {
                  // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                  // Inline function 'kotlinx.io.and' call
                  tmp_3 = !((_this__u8e3s4[tmp2_1 + 1 | 0] & 192) === 128);
                }
                if (tmp_3) {
                  tmp$ret$36 = 1;
                  break $l$block_10;
                } else {
                  var tmp_4;
                  if (endIndex <= (tmp2_1 + 2 | 0)) {
                    tmp_4 = true;
                  } else {
                    // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                    // Inline function 'kotlinx.io.and' call
                    tmp_4 = !((_this__u8e3s4[tmp2_1 + 2 | 0] & 192) === 128);
                  }
                  if (tmp_4) {
                    tmp$ret$36 = 2;
                    break $l$block_10;
                  } else {
                    tmp$ret$36 = 3;
                    break $l$block_10;
                  }
                }
              }
              var b0_2 = _this__u8e3s4[tmp2_1];
              var b1_1 = _this__u8e3s4[tmp2_1 + 1 | 0];
              // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
              // Inline function 'kotlinx.io.and' call
              if (!((b1_1 & 192) === 128)) {
                if (!(65533 === 65533)) {
                  var c_14 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                  var _unary__edvuaz_15 = length;
                  length = _unary__edvuaz_15 + 1 | 0;
                  chars[_unary__edvuaz_15] = c_14;
                  var c_15 = numberToChar((65533 & 1023) + 56320 | 0);
                  var _unary__edvuaz_16 = length;
                  length = _unary__edvuaz_16 + 1 | 0;
                  chars[_unary__edvuaz_16] = c_15;
                } else {
                  var c_16 = Char$__init__impl__fq95zl(65533);
                  var _unary__edvuaz_17 = length;
                  length = _unary__edvuaz_17 + 1 | 0;
                  chars[_unary__edvuaz_17] = c_16;
                }
                tmp$ret$36 = 1;
                break $l$block_10;
              }
              var b2_0 = _this__u8e3s4[tmp2_1 + 2 | 0];
              // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
              // Inline function 'kotlinx.io.and' call
              if (!((b2_0 & 192) === 128)) {
                if (!(65533 === 65533)) {
                  var c_17 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                  var _unary__edvuaz_18 = length;
                  length = _unary__edvuaz_18 + 1 | 0;
                  chars[_unary__edvuaz_18] = c_17;
                  var c_18 = numberToChar((65533 & 1023) + 56320 | 0);
                  var _unary__edvuaz_19 = length;
                  length = _unary__edvuaz_19 + 1 | 0;
                  chars[_unary__edvuaz_19] = c_18;
                } else {
                  var c_19 = Char$__init__impl__fq95zl(65533);
                  var _unary__edvuaz_20 = length;
                  length = _unary__edvuaz_20 + 1 | 0;
                  chars[_unary__edvuaz_20] = c_19;
                }
                tmp$ret$36 = 2;
                break $l$block_10;
              }
              var b3 = _this__u8e3s4[tmp2_1 + 3 | 0];
              // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
              // Inline function 'kotlinx.io.and' call
              if (!((b3 & 192) === 128)) {
                if (!(65533 === 65533)) {
                  var c_20 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                  var _unary__edvuaz_21 = length;
                  length = _unary__edvuaz_21 + 1 | 0;
                  chars[_unary__edvuaz_21] = c_20;
                  var c_21 = numberToChar((65533 & 1023) + 56320 | 0);
                  var _unary__edvuaz_22 = length;
                  length = _unary__edvuaz_22 + 1 | 0;
                  chars[_unary__edvuaz_22] = c_21;
                } else {
                  var c_22 = Char$__init__impl__fq95zl(65533);
                  var _unary__edvuaz_23 = length;
                  length = _unary__edvuaz_23 + 1 | 0;
                  chars[_unary__edvuaz_23] = c_22;
                }
                tmp$ret$36 = 3;
                break $l$block_10;
              }
              var codePoint_1 = 3678080 ^ b3 ^ b2_0 << 6 ^ b1_1 << 12 ^ b0_2 << 18;
              if (codePoint_1 > 1114111) {
                if (!(65533 === 65533)) {
                  var c_23 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                  var _unary__edvuaz_24 = length;
                  length = _unary__edvuaz_24 + 1 | 0;
                  chars[_unary__edvuaz_24] = c_23;
                  var c_24 = numberToChar((65533 & 1023) + 56320 | 0);
                  var _unary__edvuaz_25 = length;
                  length = _unary__edvuaz_25 + 1 | 0;
                  chars[_unary__edvuaz_25] = c_24;
                } else {
                  var c_25 = Char$__init__impl__fq95zl(65533);
                  var _unary__edvuaz_26 = length;
                  length = _unary__edvuaz_26 + 1 | 0;
                  chars[_unary__edvuaz_26] = c_25;
                }
              } else if (55296 <= codePoint_1 ? codePoint_1 <= 57343 : false) {
                if (!(65533 === 65533)) {
                  var c_26 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                  var _unary__edvuaz_27 = length;
                  length = _unary__edvuaz_27 + 1 | 0;
                  chars[_unary__edvuaz_27] = c_26;
                  var c_27 = numberToChar((65533 & 1023) + 56320 | 0);
                  var _unary__edvuaz_28 = length;
                  length = _unary__edvuaz_28 + 1 | 0;
                  chars[_unary__edvuaz_28] = c_27;
                } else {
                  var c_28 = Char$__init__impl__fq95zl(65533);
                  var _unary__edvuaz_29 = length;
                  length = _unary__edvuaz_29 + 1 | 0;
                  chars[_unary__edvuaz_29] = c_28;
                }
              } else if (codePoint_1 < 65536) {
                if (!(65533 === 65533)) {
                  var c_29 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                  var _unary__edvuaz_30 = length;
                  length = _unary__edvuaz_30 + 1 | 0;
                  chars[_unary__edvuaz_30] = c_29;
                  var c_30 = numberToChar((65533 & 1023) + 56320 | 0);
                  var _unary__edvuaz_31 = length;
                  length = _unary__edvuaz_31 + 1 | 0;
                  chars[_unary__edvuaz_31] = c_30;
                } else {
                  var c_31 = Char$__init__impl__fq95zl(65533);
                  var _unary__edvuaz_32 = length;
                  length = _unary__edvuaz_32 + 1 | 0;
                  chars[_unary__edvuaz_32] = c_31;
                }
              } else {
                if (!(codePoint_1 === 65533)) {
                  var c_32 = numberToChar((codePoint_1 >>> 10 | 0) + 55232 | 0);
                  var _unary__edvuaz_33 = length;
                  length = _unary__edvuaz_33 + 1 | 0;
                  chars[_unary__edvuaz_33] = c_32;
                  var c_33 = numberToChar((codePoint_1 & 1023) + 56320 | 0);
                  var _unary__edvuaz_34 = length;
                  length = _unary__edvuaz_34 + 1 | 0;
                  chars[_unary__edvuaz_34] = c_33;
                } else {
                  var c_34 = Char$__init__impl__fq95zl(65533);
                  var _unary__edvuaz_35 = length;
                  length = _unary__edvuaz_35 + 1 | 0;
                  chars[_unary__edvuaz_35] = c_34;
                }
              }
              tmp$ret$36 = 4;
            }
            index = tmp_2 + tmp$ret$36 | 0;
          } else {
            var c_35 = Char$__init__impl__fq95zl(65533);
            var _unary__edvuaz_36 = length;
            length = _unary__edvuaz_36 + 1 | 0;
            chars[_unary__edvuaz_36] = c_35;
            index = index + 1 | 0;
          }
        }
      }
    }
  }
  return concatToString(chars, 0, length);
}
function get_SegmentReadContextImpl() {
  _init_properties_UnsafeBufferOperations_kt__xw75gy();
  return SegmentReadContextImpl;
}
var SegmentReadContextImpl;
function get_SegmentWriteContextImpl() {
  _init_properties_UnsafeBufferOperations_kt__xw75gy();
  return SegmentWriteContextImpl;
}
var SegmentWriteContextImpl;
var BufferIterationContextImpl;
var UnsafeBufferOperations$instance;
var properties_initialized_UnsafeBufferOperations_kt_2xfgoc;
function _init_properties_UnsafeBufferOperations_kt__xw75gy() {
  var state = properties_initialized_UnsafeBufferOperations_kt_2xfgoc;
  if (!state)
    return Unit$instance;
  if (state === 2)
    staticInitializationFailureWithClassName();
  properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 0;
  try {
    SegmentReadContextImpl = new SegmentReadContextImpl$1();
    SegmentWriteContextImpl = new SegmentWriteContextImpl$1();
    BufferIterationContextImpl = new BufferIterationContextImpl$1();
  } catch ($p) {
    var reason = $p;
    properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 2;
    staticInitializationFailure(reason);
  }
}
function IOException$init_kotlinx_io_IOException(_this__u8e3s4) {
  captureStack(_this__u8e3s4, _this__u8e3s4.t2g_1);
}
function EOFException$init_kotlinx_io_EOFException(_this__u8e3s4) {
  captureStack(_this__u8e3s4, _this__u8e3s4.p2d_1);
}
var SegmentPool$instance;
//region block: post-declaration
initMetadataForInterface(Source, 'Source', VOID, VOID, [AutoCloseable]);
initMetadataForInterface(Sink, 'Sink', VOID, VOID, [AutoCloseable]);
protoOf(Buffer).e2f = write$default;
initMetadataForClass(Buffer, 'Buffer', Buffer, VOID, [Source, Sink]);
initMetadataForClass(PeekSource, 'PeekSource', VOID, VOID, [AutoCloseable]);
initMetadataForClass(RealSource, 'RealSource', VOID, VOID, [Source]);
initMetadataForCompanion(Segment$Companion);
initMetadataForClass(Segment, 'Segment');
initMetadataForClass(SegmentCopyTracker, 'SegmentCopyTracker');
initMetadataForObject(AlwaysSharedCopyTracker, 'AlwaysSharedCopyTracker');
initMetadataForObject(UnsafeBufferOperations, 'UnsafeBufferOperations');
initMetadataForClass(SegmentReadContextImpl$1);
initMetadataForClass(SegmentWriteContextImpl$1);
initMetadataForClass(BufferIterationContextImpl$1);
initMetadataForClass(IOException, 'IOException', IOException.u2g);
initMetadataForClass(EOFException, 'EOFException', EOFException.x2g);
initMetadataForObject(SegmentPool, 'SegmentPool');
//endregion
//region block: init
properties_initialized__Util_kt_67kc5b = 1;
Segment$Companion$instance = new Segment$Companion();
UnsafeBufferOperations$instance = new UnsafeBufferOperations();
properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 1;
SegmentPool$instance = new SegmentPool();
//endregion
//region block: exports
export {
  Buffer as Buffergs925ekssbch,
  EOFException as EOFExceptionh831u25jcq9n,
  IOException as IOException1wyutdmfe71nu,
  Source as Source1shr0ps16u4p4,
  indexOf_1 as indexOf29nspdgx2e3ap,
  readByteArray_0 as readByteArray1fhzfwi2j014k,
  readByteArray as readByteArray1ri21h2rciakw,
  readByteString as readByteString2hnsbql6t4ads,
  readString_1 as readString2nvggcfaijfhd,
  readString as readString3v6duspiz33tv,
  readString_0 as readStringo8i62qxt5m4m,
  writeString as writeString33ca4btrgctw7,
};
//endregion

//# sourceMappingURL=kotlinx-io-kotlinx-io-core.mjs.map
