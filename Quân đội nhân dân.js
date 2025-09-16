{
    "translatorID": "b72b077f-ad91-492c-baf5-a76cadb23a85",
    "label": "Quân đội nhân dân",
    "creator": "",
    "target": "^https?://(?:www)\\.qdnd\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 13:52:36"
}

function detectWeb(doc, url) {
    const contentType = attr(doc, 'meta[property="og:type"]', 'content');

    if (contentType === 'article') {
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
        const authorExceptions = ['PV', 'TTXVN'];
        const allStrongs = doc.querySelectorAll('div[itemprop="articleBody"] strong');
        const lastStrong = allStrongs[allStrongs.length - 1];
        const rawAuthorsText = lastStrong?.innerText?.trim() ?? '';
        const rawAuthors = rawAuthorsText
            .replace(/^.*:|\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const author = authorExceptions.includes(rawAuthor)
                ? rawAuthor
                : ZU.capitalizeTitle(rawAuthor, true);
            const creator = {
                lastName: author,
                creatorType: 'author',
            };
            item.creators.push(creator);
        }

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"@type": "NewsArticle"'));
        if (scriptEl) {
            const data = JSON.parse(scriptEl.textContent);
            item.date = ZU.strToISO(data.datePublished);
        }

        item.publicationTitle = 'Quân đội nhân dân';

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
        "url": "https://www.qdnd.vn/chinh-tri/tin-tuc/chu-tich-quoc-hoi-tran-thanh-man-tiep-pho-chu-tich-thu-nhat-hoi-dong-lien-bang-nga-844465",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Vũ Dung",
                        "creatorType": "author"
                    },
                    {
                        "name": "Phạm Thắng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chủ tịch Quốc hội",
                        "type": 1
                    },
                    {
                        "tag": "Liên bang Nga",
                        "type": 1
                    }
                ],
                "title": "Chủ tịch Quốc hội tiếp Phó chủ tịch Thứ nhất Hội đồng Liên bang Nga",
                "publicationTitle": "Quân đội nhân dân",
                "url": "https://www.qdnd.vn/chinh-tri/tin-tuc/chu-tich-quoc-hoi-tran-thanh-man-tiep-pho-chu-tich-thu-nhat-hoi-dong-lien-bang-nga-844465",
                "abstractNote": "Chủ tịch Quốc hội Trần Thanh Mẫn tiếp Phó chủ tịch Thứ nhất Hội đồng Liên bang Nga",
                "language": "vi",
                "libraryCatalog": "www.qdnd.vn",
                "date": "2025-09-02"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.qdnd.vn/chinh-tri/tin-tuc/tong-bi-thu-chu-tich-nuoc-lao-va-chu-tich-dang-nhan-dan-campuchia-chu-tich-thuong-vien-campuchia-tham-quan-trien-lam-thanh-tuu-dat-nuoc-844456",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TTXVN",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Lào",
                        "type": 1
                    },
                    {
                        "tag": "Triển lãm Thành tựu đất nước",
                        "type": 1
                    },
                    {
                        "tag": "Campuchia",
                        "type": 1
                    }
                ],
                "title": "Lãnh đạo Lào, Campuchia tham quan Triển lãm thành tựu đất nước",
                "publicationTitle": "Quân đội nhân dân",
                "url": "https://www.qdnd.vn/chinh-tri/tin-tuc/tong-bi-thu-chu-tich-nuoc-lao-va-chu-tich-dang-nhan-dan-campuchia-chu-tich-thuong-vien-campuchia-tham-quan-trien-lam-thanh-tuu-dat-nuoc-844456",
                "abstractNote": "Tổng Bí thư, Chủ tịch nước Lào và Chủ tịch Đảng Nhân dân Campuchia, Chủ tịch Thượng viện Campuchia tham quan Triển lãm thành tựu đất nước",
                "language": "vi",
                "libraryCatalog": "www.qdnd.vn",
                "date": "2025-09-02"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.qdnd.vn/80-nam-cach-mang-thang-tam-va-quoc-khanh-2-9/thanh-hoa-180-gian-phao-hoa-san-sang-cho-dem-nghe-thuat-chao-mung-quoc-khanh-844454",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Khánh Trình",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Thanh Hóa",
                        "type": 1
                    },
                    {
                        "tag": "Quốc khánh 2-9",
                        "type": 1
                    },
                    {
                        "tag": "bắn pháo hoa",
                        "type": 1
                    }
                ],
                "title": "Thanh Hóa: 180 giàn pháo hoa sẵn sàng đêm chào mừng Quốc khánh 2-9",
                "publicationTitle": "Quân đội nhân dân",
                "url": "https://www.qdnd.vn/80-nam-cach-mang-thang-tam-va-quoc-khanh-2-9/thanh-hoa-180-gian-phao-hoa-san-sang-cho-dem-nghe-thuat-chao-mung-quoc-khanh-844454",
                "abstractNote": "Thanh Hóa: 180 giàn pháo hoa sẵn sàng cho đêm nghệ thuật và bắn pháo hoa chào mừng Quốc khánh",
                "language": "vi",
                "libraryCatalog": "www.qdnd.vn",
                "date": "2025-09-02",
                "shortTitle": "Thanh Hóa"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.qdnd.vn/tet-doc-lap-tren-khap-moi-mien-to-quoc/cho-phien-meo-vac-ron-rang-sac-mau-tet-doc-lap-844439",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hà Linh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Tết Độc lập",
                        "type": 1
                    },
                    {
                        "tag": "Mèo Vạc (Tuyên Quang)",
                        "type": 1
                    }
                ],
                "title": "Rộn ràng sắc màu vui Tết Độc lập",
                "publicationTitle": "Quân đội nhân dân",
                "url": "https://www.qdnd.vn/tet-doc-lap-tren-khap-moi-mien-to-quoc/cho-phien-meo-vac-ron-rang-sac-mau-tet-doc-lap-844439",
                "abstractNote": "Rộn ràng sắc màu vui Tết Độc lập",
                "language": "vi",
                "libraryCatalog": "www.qdnd.vn",
                "date": "2025-09-02"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.qdnd.vn/giao-duc-khoa-hoc/cac-van-de/lan-dau-tien-khi-tai-cong-nghe-cao-cua-viettel-tham-gia-le-dieu-binh-dieu-hanh-quoc-khanh-2-9-844287",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hồng Quang",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hữu Thọ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Viettel",
                        "type": 1
                    },
                    {
                        "tag": "diễu binh",
                        "type": 1
                    },
                    {
                        "tag": "diễu hành Quốc khánh 2-9",
                        "type": 1
                    }
                ],
                "title": "Khí tài của Viettel tham gia lễ diễu binh, diễu hành Quốc khánh 2-9",
                "publicationTitle": "Quân đội nhân dân",
                "url": "https://www.qdnd.vn/giao-duc-khoa-hoc/cac-van-de/lan-dau-tien-khi-tai-cong-nghe-cao-cua-viettel-tham-gia-le-dieu-binh-dieu-hanh-quoc-khanh-2-9-844287",
                "abstractNote": "Lần đầu tiên khí tài công nghệ cao của Viettel tham gia lễ diễu binh, diễu hành Quốc khánh 2-9",
                "language": "vi",
                "libraryCatalog": "www.qdnd.vn",
                "date": "2025-09-01"
            }
        ]
    }
]
/** END TEST CASES **/
