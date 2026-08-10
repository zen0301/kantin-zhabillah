'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "1019c7015cdf3daed85ffcf589e7f377",
".git/config": "9d988c5b0610db2ae1f67e894755ecf2",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "f7a1eb8f731357260a073edc8e000750",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "8b4ad230bc1a73f6fc0b3fb99b32a31e",
".git/logs/refs/heads/main": "d176c4a149a67cc49204396c5fc168ca",
".git/logs/refs/remotes/origin/main": "36077c7f975eacccd8d8bb2a1846f91f",
".git/logs/refs/remotes/origin/master": "34150b5ee7bb914316afda44a6992f1f",
".git/objects/03/2fe904174b32b7135766696dd37e9a95c1b4fd": "80ba3eb567ab1b2327a13096a62dd17e",
".git/objects/0e/89273f0c635848400febd683513164e99c1c70": "b816e37cc1609041a7cad8f778721dd7",
".git/objects/0f/f81975852c5ea348bdbdd6b0b8174ad8b35d39": "73a50c10b49331b961ec22c65a01fce7",
".git/objects/17/4922de89f9de08a18489a3462063c134f3bff6": "26d8df9749958e7caa704dcd5c93d379",
".git/objects/1e/08e328170f0d2720865dbd15f84a303495a6b4": "cc091deff8e9b16e1af990bc804d8133",
".git/objects/21/cc0dd297d7027daecee0ce1f8141c330b4e929": "36c51c7935890caf8fe8c66a18443982",
".git/objects/23/637bc3573701e2ad80a6f8be31b82926b4715f": "5f84f5c437bb2791fdc8411523eae8ff",
".git/objects/27/05d577b1a69efc7efa440decc17c598ce40ef6": "a926904cbf981b29e658e0b030cc6fa2",
".git/objects/2e/51ac7a4301faac9cff2d2f1b8d04dd894ed8c1": "4ff94f1675893a39fbaabaaf6ac408cc",
".git/objects/31/39dc7cf301ea55d8f5e781d98d5c58a6ee1ccd": "e26ff2b827306e1115fe3796b3329bdc",
".git/objects/33/31d9290f04df89cea3fb794306a371fcca1cd9": "e54527b2478950463abbc6b22442144e",
".git/objects/35/96d08a5b8c249a9ff1eb36682aee2a23e61bac": "e931dda039902c600d4ba7d954ff090f",
".git/objects/3d/4eccb54a26db4dd74d7a2c2f1ac153cec189fe": "dca627b28096ae3b3e8491306f039e1b",
".git/objects/40/0c8912faeec3956ffe99462a6a749e14a7a550": "c8c2a40ba590b6f9f20780a921e50752",
".git/objects/40/1184f2840fcfb39ffde5f2f82fe5957c37d6fa": "1ea653b99fd29cd15fcc068857a1dbb2",
".git/objects/49/3c8980eb328d4a633f2d5a7e28c0b6e34ebecb": "d626ccbcfbcdbc0ffbf95287607d23c0",
".git/objects/4c/c747539ffb30c6e8a980299ab18261429c5947": "ffb3fa3c583bb94ff15318d630cfdb9d",
".git/objects/4f/02e9875cb698379e68a23ba5d25625e0e2e4bc": "254bc336602c9480c293f5f1c64bb4c7",
".git/objects/51/05bf65c20a258e619f50652ce5ab01db51ae42": "0e70758caa34747974a77e12a6dd2dc2",
".git/objects/57/7946daf6467a3f0a883583abfb8f1e57c86b54": "846aff8094feabe0db132052fd10f62a",
".git/objects/59/07d19c131bca3d675eebaead1ef03e815bc2a6": "abf5f64abad33091790f51b3bc225294",
".git/objects/5e/bf37944a56f2b5e479e3858392c6e9030da2da": "d874f5ce1eb6512c7b77ebd17b676f00",
".git/objects/5f/bf1f5ee49ba64ffa8e24e19c0231e22add1631": "f19d414bb2afb15ab9eb762fd11311d6",
".git/objects/64/5116c20530a7bd227658a3c51e004a3f0aefab": "f10b5403684ce7848d8165b3d1d5bbbe",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6e/30be5cbe1d74a5a4fb59441471940bf34ef1c0": "35eb3acb92fe7ea0b8e44918ee9e263a",
".git/objects/6f/11fbfaf72e3c8eb0b79affb5bce5ba187a4d4d": "c4a17190f94a2aedbcb8f13dd37aba19",
".git/objects/6f/57f9e320332817e8d674397e77bf17f71070bb": "89d32fff71975542d6e77b90c83121ef",
".git/objects/70/ba8b6115efa51f085960d36add0a432ee86a75": "c7c2f98468efdece401a083ca093ba38",
".git/objects/73/0d5e37c91033412220788c10b42e278663d579": "1a48230bcece3f74a8f0d870ef2fe6f8",
".git/objects/77/379f9cd7a8e6c4469d32e201e0285b3507f3c7": "dc4fffffb52bdf9a081107e07ff7b11c",
".git/objects/7e/068cb57148adde7447217bb682888ca0e44a9e": "98751fc6b9f714fbb10802d1f4283f79",
".git/objects/85/30c82371c8281238491b671ba64cb9b1aef792": "21dbe222475b3adfeed56a4d1c557a0c",
".git/objects/8a/51a9b155d31c44b148d7e287fc2872e0cafd42": "9f785032380d7569e69b3d17172f64e8",
".git/objects/8b/7a76c51ace8b30680f026efe5d74d0d8ceb44b": "69572efb02a0b83953747e4820392e0e",
".git/objects/8c/0d8f23b3dfab419095fd3a52c3d4163797dea9": "9f044161e55ed616cbfef41d9192cdaa",
".git/objects/8c/18c2959b0f73817d9caa44c9737f7f3033ef4a": "cecf85624088368f7478bf6a2200c85d",
".git/objects/8c/ae01dd0a36eef8e236b5136023c6b1dad1d00b": "952fd25eb66340f42b9e535ad91cb790",
".git/objects/8e/a27425d2c656b376d6951a87925fcd6bf67e53": "b88ff43ff894f89f674be6cea3b77ec7",
".git/objects/91/4a40ccb508c126fa995820d01ea15c69bb95f7": "8963a99a625c47f6cd41ba314ebd2488",
".git/objects/93/be7fd9b9dcdd8564dafd7040a0c8c8f68d4080": "b27ff257c793a735fc818ff37f392ff9",
".git/objects/98/925917770048a6b53009179ed745ef7450e7e3": "d41f5fd5cdeca637355cf30ab91a75fc",
".git/objects/a5/a13baf8eace203cef064153cf415af894b677e": "c7bd372f054f97d2d1277b8d448a8084",
".git/objects/a5/de584f4d25ef8aace1c5a0c190c3b31639895b": "9fbbb0db1824af504c56e5d959e1cdff",
".git/objects/a8/8c9340e408fca6e68e2d6cd8363dccc2bd8642": "11e9d76ebfeb0c92c8dff256819c0796",
".git/objects/ac/c71695e934bfe35c5caba26b809cafdba13c7f": "4d3319ad04fbdbf21412fe17243f2e5f",
".git/objects/b1/5bc3a48fb01f53c90b858e258097ea6a80d840": "5a4289aab9bfb2fb9b84ad8ca92bd75a",
".git/objects/b2/119f90ae0acb903574ddfbcb7881a60ff802ea": "2eeed37bc37e4c1be17d223faf9849d2",
".git/objects/ca/6e08416cfe6f7eb4d53452b436684531e09c0f": "f78ef30f95c22ab78170528602894e30",
".git/objects/ce/e3c5bb4ad9ca1b7e02e3391cc1cbba998308b7": "8e23cc0d8eea61c17a30b19ec3ccb417",
".git/objects/d0/8d1ccfd747fdd17bcf858aa2f3d92e6bcaf015": "6306bebe8408a9bee5c507f6fbdf4f54",
".git/objects/d1/4c6b0da6733425b9868e1dc89c7bde09fd01b7": "da203f3514b98ae76e60ca779c5c004e",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d8/f6e1955411dd0df197faf217d4f6dff51c3b3a": "24445b89456270eae9547e8e720afe50",
".git/objects/d9/3952e90f26e65356f31c60fc394efb26313167": "1401847c6f090e48e83740a00be1c303",
".git/objects/df/b329c91eb7f3ff14cc724fcc989a547c999f2f": "98ce8653e719062e97e526c6763625ae",
".git/objects/e1/870d7741878548443c6f7eb374499bfe1ecfc3": "a4a6b6107d543bfb5be07f108fb21825",
".git/objects/e3/eec6c79b930d0fb781640c2bc46185b303d8db": "378912ce56b276ce469219e3f1442593",
".git/objects/e5/acff0213be5ed2423760a294730c4c86a41fbb": "36762cb985cda21148f0ffaf0f27e65b",
".git/objects/e6/40edfe67f7ddc41128b30e2b8e99db29075318": "2b1429bcf1d399f2b37b2bbd833eef07",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/ea/6ba479da5d84d2e4ccfb180a57d2126721e68a": "e788a48aa9c8d271e226e569964416af",
".git/objects/ec/68ef92244aa3f04545aa650855867a007e95a7": "f8ce003a92df87d596e89cad06f05e6b",
".git/objects/ef/b875788e4094f6091d9caa43e35c77640aaf21": "27e32738aea45acd66b98d36fc9fc9e0",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f3/709a83aedf1f03d6e04459831b12355a9b9ef1": "538d2edfa707ca92ed0b867d6c3903d1",
".git/objects/f3/8874a1451e150a9929e4336e0217cce37f94f4": "e2367cd8d6a16ac98f26033ef00a01b7",
".git/objects/f4/531d624921d40142b3f08044a9283cfec50ea6": "3a388b4d1d15a75ca974faca8fa8f18f",
".git/objects/f4/877efbb7689a7333a087cdaccc4f3d1c87cfad": "a18634a516d4bee712a4cc4171352d72",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f7/0c7c6ccea8a13d48cded26fc7a2ac597e94e97": "6a555ddbca9b666e0e5743cfccfd07f4",
".git/objects/f7/3e7f182e9332fab1d8038254a1052f11865047": "bd288c7b5bfb6c2e071c9efb897b6920",
".git/refs/heads/main": "e80b508461ebefc9b70696a4ed23189f",
".git/refs/remotes/origin/main": "e80b508461ebefc9b70696a4ed23189f",
".git/refs/remotes/origin/master": "e80b508461ebefc9b70696a4ed23189f",
".vercel/README.txt": "2b13c79d37d6ed82a3255b83b6815034",
".vercel/repo.json": "8154c181f838658eeb6b72b341379731",
"assets/AssetManifest.bin": "16109ceb2f358e664c3342df4425c6c4",
"assets/AssetManifest.bin.json": "24765fdecf9ef1dc113a85ab2146565e",
"assets/AssetManifest.json": "10593f903b18a91e4b211008c9136d1b",
"assets/assets/asam_manis.png": "2d7e7e18a76dcf782a38a5b06a8556e8",
"assets/assets/ayam_barbeque.png": "f0b4847092ed9bcac808db7213f4db5a",
"assets/assets/chicken_lava.png": "1d830eff0e97afe14ab81ded2e6d7599",
"assets/assets/crispy_chicken.png": "06a1a7b57f0ff4595dda5e93bcb11475",
"assets/assets/es_jeruk.png": "da83a5fb991cfbe159b217cdbb91c777",
"assets/assets/es_teh.png": "689b3625ac0ac253f40be93c42a38fed",
"assets/assets/garang_asam.png": "9a42fb57d269383929390ec2113713ba",
"assets/assets/icon/icon.png": "9dcaf89ba0fb188636ff835ad9def20e",
"assets/assets/kantin_logo.png": "9bf57cddbd44213c5a2224a167e1a4d5",
"assets/assets/katsu.png": "175a3214df6a24837570e659c87432ee",
"assets/assets/kentang.png": "38fddd33a192c7211b358671c7b50880",
"assets/assets/mineral.png": "2f330f65b804f1c7652cf18e6e0daad9",
"assets/assets/qris.png": "9297fa2faddfbf1568051125d61a1a24",
"assets/assets/Siomay.png": "49177bd5b08f2f6782601fa415987e0a",
"assets/assets/struktur_navigasi_admin.svg": "3a20ea1f4e6d778b0d355f95ed05cee9",
"assets/assets/struktur_navigasi_pengguna.svg": "5df5bc7d6794f744b3eab0d55753a6b3",
"assets/assets/tatul.png": "e10f43ab9603bd425b37eb15e44df3ec",
"assets/assets/tekwan.png": "6a06ad580a5a7d749fbcb60e6de21141",
"assets/assets/teriyaki.png": "2f154b3cd52f397b80d03a74afc85a8f",
"assets/FontManifest.json": "5a32d4310a6f5d9a6b651e75ba0d7372",
"assets/fonts/MaterialIcons-Regular.otf": "3bc20095ae543085b35b57332657b8b6",
"assets/NOTICES": "08732f71b6e050c25b4d2348190335f6",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "00a0d5a58ed34a52b40eb372392a8b98",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "3ca5dc7621921b901d513cc1ce23788c",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "a2eb084b706ab40c90610942d98886ec",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "a9da903f2f73403145312976bb69d26d",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "5ea31084ca6a3146b0ca4d7cc6cf1341",
"icons/Icon-192.png": "11ec2fa81dd03fb5f155034d376117e3",
"icons/Icon-512.png": "2430968c8e3e2c1df56eede115804ef1",
"icons/Icon-maskable-192.png": "11ec2fa81dd03fb5f155034d376117e3",
"icons/Icon-maskable-512.png": "2430968c8e3e2c1df56eede115804ef1",
"index.html": "5ec1d5d63cbb8cbcd9742edf9535d7c6",
"/": "5ec1d5d63cbb8cbcd9742edf9535d7c6",
"main.dart.js": "86f0c999b441a93cd30ab6982d4040a1",
"manifest.json": "43111075f4761811752eb200cb654e48",
"vercel.json": "27a16270dc2ae7a8ca0a7968cbf78d2e",
"version.json": "d0913ed40836603043e5a21be8df5906"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
