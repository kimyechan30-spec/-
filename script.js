function getParams() {
    return new URLSearchParams(window.location.search);
}

if (document.getElementById("mainGrid")) {

    const grid = document.getElementById("mainGrid");

    for (let key in categories) {

        const category = categories[key];

        grid.innerHTML += `
        <div class="card"
             onclick="location.href='category.html?type=${key}'">

            <h2>${category.name}</h2>

            <p>${category.desc}</p>

            <hr>

            <ul>
                ${category.preview.map(item => `<li>${item}</li>`).join("")}
            </ul>

        </div>
        `;
    }
}

if (document.getElementById("categoryGrid")) {

    const type = getParams().get("type");

    const category = categories[type];

    document.getElementById("title").innerText =
        category.name;

    document.getElementById("desc").innerText =
        category.desc;

    const grid =
        document.getElementById("categoryGrid");

    category.items.forEach(id => {

        const service = services[id];

        grid.innerHTML += `
        <div class="card"
             onclick="location.href='detail.html?id=${id}'">

            <h2>${service.title}</h2>

            <p>${service.intro}</p>

        </div>
        `;
    });
}

if (document.getElementById("detailBox")) {

    const id = getParams().get("id");

    const service = services[id];

    document.getElementById("detailTitle").innerText =
        service.title;

    document.getElementById("detailBox").innerHTML = `

        <h3>📌 서비스 소개</h3>
        <p>${service.intro}</p>

        <h3>👤 지원대상</h3>
        <p>${service.target}</p>

        <h3>💡 지원내용</h3>
        <p>${service.content}</p>

        <h3>👍 이런 사람에게 추천</h3>
        <p>${service.recommend}</p>

        <h3>📝 신청방법</h3>
        <p>${service.method}</p>

        <h3>⚠️ 주의사항</h3>
        <p>${service.caution}</p>

        <a href="${service.url}"
           target="_blank"
           class="btn">
           공식 사이트 바로가기
        </a>

    `;
}

function searchService() {

    const keyword =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    if (keyword.length < 1) return;

    for (let key in services) {

        const service = services[key];

        if (
            service.title
            .toLowerCase()
            .includes(keyword)
        ) {

            location.href =
                `detail.html?id=${key}`;

            return;
        }

        if (service.keywords) {

            for (let word of service.keywords) {

                if (
                    word
                    .toLowerCase()
                    .includes(keyword)
                ) {

                    location.href =
                        `detail.html?id=${key}`;

                    return;
                }
            }
        }
    }
}