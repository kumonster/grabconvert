self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("fetch",e=>{}); // required for installability; GrabConvert needs its server, so no offline cache
