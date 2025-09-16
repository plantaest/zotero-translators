{
    "translatorID": "64cad1a8-4eb2-4895-9908-5708024046fc",
    "label": "Công Thương",
    "creator": "",
    "target": "^https?://congthuong\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 12:10:53"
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
        const rawAuthorsText = attr(doc, 'meta[property="dable:author"]', 'content');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Công Thương';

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
        "url": "https://congthuong.vn/lanh-dao-lao-campuchia-tham-quan-trien-lam-thanh-tuu-dat-nuoc-418746.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nam Nguyễn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Triển lãm thành tựu kinh tế",
                        "type": 1
                    },
                    {
                        "tag": "Độc lập - Tự do - Hạnh phúc",
                        "type": 1
                    },
                    {
                        "tag": "kỷ niệm 80 năm",
                        "type": 1
                    }
                ],
                "title": "Lãnh đạo Lào, Campuchia tham quan Triển lãm thành tựu đất nước",
                "publicationTitle": "Công Thương",
                "section": "Thời sự",
                "date": "2025-09-02",
                "url": "https://congthuong.vn/lanh-dao-lao-campuchia-tham-quan-trien-lam-thanh-tuu-dat-nuoc-418746.html",
                "abstractNote": "Tổng Bí thư, Chủ tịch nước Lào Thongloun Sisoulith và Chủ tịch Đảng Nhân dân Campuchia Hun Sen đã tham quan Triển lãm thành tựu đất nước.",
                "language": "vi",
                "libraryCatalog": "congthuong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://congthuong.vn/thu-tuong-pham-minh-chinh-hoi-kien-lanh-dao-cuba-va-campuchia-418705.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Hạnh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Thủ tướng Chính phủ",
                        "type": 1
                    },
                    {
                        "tag": "Chủ tịch Đảng Nhân dân Campuchia",
                        "type": 1
                    },
                    {
                        "tag": "Chủ tịch nước Cuba",
                        "type": 1
                    }
                ],
                "title": "Thủ tướng Phạm Minh Chính tiếp lãnh đạo Cuba và Campuchia",
                "publicationTitle": "Công Thương",
                "section": "Thời sự",
                "date": "2025-09-02",
                "url": "https://congthuong.vn/thu-tuong-pham-minh-chinh-hoi-kien-lanh-dao-cuba-va-campuchia-418705.html",
                "abstractNote": "Ngày 2/9, tại Hà Nội, Thủ tướng Phạm Minh Chính đã có các cuộc hội kiến quan trọng với Chủ tịch nước Cuba Miguel Diaz Canel và Chủ tịch Thượng viện Campuchia Hun Sen.",
                "language": "vi",
                "libraryCatalog": "congthuong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://congthuong.vn/tu-pac-bo-den-ba-dinh-lich-su-418604.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nam Nguyễn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Tuyên Quang",
                        "type": 1
                    },
                    {
                        "tag": "tỉnh Tuyên Quang",
                        "type": 1
                    },
                    {
                        "tag": "Khu di tích Quốc gia Tân Trào",
                        "type": 1
                    },
                    {
                        "tag": "Cây đa Bác Hồ",
                        "type": 1
                    },
                    {
                        "tag": "Nhà sàn bác Hồ",
                        "type": 1
                    },
                    {
                        "tag": "80 năm Quốc khánh",
                        "type": 1
                    }
                ],
                "title": "Từ Pác Bó đến Ba Đình lịch sử",
                "publicationTitle": "Công Thương",
                "section": "80 năm Độc lập - Tự do- Hạnh phúc",
                "date": "2025-09-02",
                "url": "https://congthuong.vn/tu-pac-bo-den-ba-dinh-lich-su-418604.html",
                "abstractNote": "Từ Pác Bó về Ba Đình, Bác Hồ và các đồng chí đã trải qua một hành trình kéo dài 4 tháng với 120 ngày vượt sông, băng núi.",
                "language": "vi",
                "libraryCatalog": "congthuong.vn"
            }
        ]
    }
]
/** END TEST CASES **/
