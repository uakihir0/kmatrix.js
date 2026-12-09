import { MatrixFactory$instance3bn0iedl8p1bn as MatrixFactory$instance } from './kmatrix-core.mjs';
import {
  VOID3gxj6tk5isa35 as VOID,
  initMetadataForObject1cxne3s9w65el as initMetadataForObject,
} from './kotlin-kotlin-stdlib.mjs';
import { MatrixStreamFactory$instance2xjsc51m3shti as MatrixStreamFactory$instance } from './kmatrix-stream.mjs';
import './kotlin-kotlin-stdlib.mjs';
import './ktor-ktor-client-core.mjs';
//region block: imports
//endregion
//region block: pre-declaration
class KmatrixFactory {
  g42(uri, accessToken) {
    return MatrixFactory$instance.instance(uri, accessToken);
  }
  instance(uri, accessToken, $super) {
    accessToken = accessToken === VOID ? '' : accessToken;
    return $super === VOID ? this.g42(uri, accessToken) : $super.g42.call(this, uri, accessToken);
  }
  f5j(uri, accessToken) {
    return MatrixStreamFactory$instance.instance(uri, accessToken);
  }
  stream(uri, accessToken, $super) {
    accessToken = accessToken === VOID ? '' : accessToken;
    return $super === VOID ? this.f5j(uri, accessToken) : $super.f5j.call(this, uri, accessToken);
  }
}
//endregion
var KmatrixFactory$instance;
function KmatrixFactory$getInstance() {
  return KmatrixFactory$instance;
}
//region block: post-declaration
initMetadataForObject(KmatrixFactory, 'KmatrixFactory');
//endregion
//region block: init
KmatrixFactory$instance = new KmatrixFactory();
//endregion
//region block: exports
KmatrixFactory.getInstance = KmatrixFactory$getInstance;
export {
  KmatrixFactory as KmatrixFactory,
};
//endregion

//# sourceMappingURL=kmatrix-all.mjs.map
