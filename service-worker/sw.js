// ✅ 仅在浏览器 Service Worker 线程执行
if (
    typeof self !== "undefined" &&
    typeof ServiceWorkerGlobalScope !== "undefined" &&
    self instanceof ServiceWorkerGlobalScope
) {
    const CACHE_NAME = "demo-cache-v1";
    const URLS_TO_CACHE = [
        "/", // 主页
        "/index.html", // 主页面
    ];

    // 📦 安装阶段：缓存资源
    self.addEventListener("install", (event) => {
        console.log("📦 [Service Worker] Install 阶段开始");
        event.waitUntil(
            caches
                .open(CACHE_NAME)
                .then((cache) => {
                    console.log("✅ [Service Worker] 缓存资源成功");
                    return cache.addAll(URLS_TO_CACHE);
                })
                .catch((err) => console.error("❌ [Service Worker] 缓存失败:", err))
        );
    });

    // 🧹 激活阶段：清理旧缓存
    self.addEventListener("activate", (event) => {
        console.log("🧹 [Service Worker] Activate 阶段");
        event.waitUntil(
            caches.keys().then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => key !== CACHE_NAME)
                        .map((key) => {
                            console.log("🗑️ 删除旧缓存:", key);
                            return caches.delete(key);
                        })
                )
            )
        );
    });

    // 🌐 拦截请求：优先使用缓存，否则发起网络请求
    self.addEventListener("fetch", (event) => {
        console.log("🌐 [Service Worker] Fetch:", event.request.url);
        event.respondWith(
            caches.match(event.request).then((response) => {
                if (response) {
                    console.log("📁 缓存命中:", event.request.url);
                    return response;
                }
                console.log("🌍 网络请求:", event.request.url);
                return fetch(event.request);
            })
        );
    });
} else {
    // ❎ 防止在 Node.js 或打包环境中被误执行
    console.warn(
        "[Service Worker] 当前环境不是浏览器 Service Worker，上述代码未执行。"
    );
}
