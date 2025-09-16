{
    "translatorID": "8ae2058a-e0b9-4d22-9cff-44a4c6b58504",
    "label": "Yeah1",
    "creator": "",
    "target": "^https?://yeah1\\.com/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-09 16:35:37"
}

function detectWeb(doc, url) {
    const articleSection = attr(doc, 'meta[property="article:section"]', 'content');

    if (articleSection) {
        return 'newspaperArticle';
    }

    return false;
}

function doWeb(doc, url) {
    const translator = Zotero.loadTranslator('web');

    // Embedded Metadata
    translator.setTranslator('951c027d-74ac-47d4-a107-9c3069ab7b48');
    translator.setDocument(doc);

    translator.setHandler('itemDone', (obj, item) => {
        item.itemType = detectWeb(doc, url);

        item.creators = [];
        const rawAuthorsText = text(doc, '.single-post__authors');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"@type": "NewsArticle"'));
        if (scriptEl) {
            const data = JSON.parse(scriptEl.textContent);
            item.date = ZU.strToISO(data.datePublished);
        }

        item.language = 'vi';

        item.publicationTitle = 'Yeah1';

        item.complete();
    });

    translator.getTranslatorObject((trans) => {
        trans.doWeb(doc, url);
    });
}

/** BEGIN TEST CASES **/
var testCases = [
    {
        "type": "web",
        "url": "https://yeah1.com/hau-truong/tung-yuki-toi-tuc-khi-bi-xuyen-tac-moi-quan-he-voi-my-tam-a25-d126214.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Minh Hy",
                        "creatorType": "author"
                    },
                    {
                        "name": "Anh Thư",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Tùng Yuki: Tôi tức khi bị xuyên tạc mối quan hệ với Mỹ Tâm",
                "publicationTitle": "Yeah1",
                "section": "News",
                "url": "https://yeah1.com/hau-truong/tung-yuki-toi-tuc-khi-bi-xuyen-tac-moi-quan-he-voi-my-tam-a25-d126214.html",
                "abstractNote": "Trong suốt 20 năm, hình ảnh diễn viên Tùng Yuki lặng lẽ, chuyên nghiệp hộ tống ca sĩ Mỹ Tâm đã trở nên quen thuộc với công chúng. Mối quan hệ công việc bền bỉ hiếm có này được xây dựng trên những 'nguyên tắc thép', mà một trong những quy tắc bất di bất dịch nhất chính là ông luôn dừng bước trước ngưỡng cửa không gian riêng tư của nữ ca sĩ.",
                "language": "vi",
                "libraryCatalog": "yeah1.com",
                "date": "2025-09-09",
                "shortTitle": "Tùng Yuki"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://yeah1.com/hau-truong/ho-quang-hieu-to-chuc-dam-cuoi-voi-nguoi-mau-18-m-a25-d126216.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hải Duy",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Hồ Quang Hiếu tổ chức đám cưới với người mẫu 1,8 m",
                "publicationTitle": "Yeah1",
                "section": "News",
                "url": "https://yeah1.com/hau-truong/ho-quang-hieu-to-chuc-dam-cuoi-voi-nguoi-mau-18-m-a25-d126216.html",
                "abstractNote": "Ca sĩ Hồ Quang Hiếu và bà xã Tuệ Như sẽ tổ chức hôn lễ vào ngày 19.9 tại TP.HCM, sau hai năm chung sống và có con trai hơn 7 tháng tuổi.",
                "language": "vi",
                "libraryCatalog": "yeah1.com",
                "date": "2025-09-09"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://yeah1.com/hau-truong/ba-trum-hoa-hau-bac-bo-tin-don-chung-ket-miss-grand-vietnam-to-chuc-o-bai-dau-xe-a25-d126219.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [],
                "title": "Bà trùm hoa hậu bác bỏ tin đồn chung kết Miss Grand Vietnam tổ chức ở bãi đậu xe",
                "publicationTitle": "Yeah1",
                "section": "News",
                "url": "https://yeah1.com/hau-truong/ba-trum-hoa-hau-bac-bo-tin-don-chung-ket-miss-grand-vietnam-to-chuc-o-bai-dau-xe-a25-d126219.html",
                "abstractNote": "CEO Sen Vàng chính thức lên tiếng bác bỏ thông tin Miss Grand tổ chức ở bãi đậu xe.",
                "language": "vi",
                "libraryCatalog": "yeah1.com",
                "date": "2025-09-09"
            }
        ]
    }
]
/** END TEST CASES **/
