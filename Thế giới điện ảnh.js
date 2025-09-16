{
    "translatorID": "401ef18b-1407-4f33-a9cd-c7dec3cbffc2",
    "label": "Thế giới điện ảnh",
    "creator": "",
    "target": "^https?://thegioidienanh\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 08:14:49"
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

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"@type": "NewsArticle"'));

        if (scriptEl) {
            const data = JSON.parse(scriptEl.textContent);

            item.creators = [];
            const rawAuthorsText = data.author.name
                .replace(' Thegioidienanh.vn', '');
            const rawAuthors = rawAuthorsText
                .replace(/\(.*?\)|theo|ảnh/gi, '')
                .split(/-|,|;/)
                .map(s => s.trim())
                .filter(Boolean);
            for (const rawAuthor of rawAuthors) {
                const creator = { lastName: rawAuthor, creatorType: 'author' };
                item.creators.push(creator);
            }
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Thế giới điện ảnh';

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
        "url": "https://thegioidienanh.vn/cach-em-1-milimet-tro-ve-ki-uc-tuoi-tho-cua-nhieu-the-he-khan-gia-84329.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đăng Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Cách em 1 milimet",
                        "type": 1
                    },
                    {
                        "tag": "Phim truyền hình Việt Nam",
                        "type": 1
                    }
                ],
                "title": "‘Cách em 1 milimet’: Trở về kí ức tuổi thơ của nhiều thế hệ khán giả",
                "publicationTitle": "Thế giới điện ảnh",
                "section": "Việt Nam",
                "date": "2025-09-03",
                "url": "https://thegioidienanh.vn/cach-em-1-milimet-tro-ve-ki-uc-tuoi-tho-cua-nhieu-the-he-khan-gia-84329.html",
                "abstractNote": "'Cách em 1 milimet' khai thác sâu về chủ đề tình bạn và nhân vật chính không phải một mà là cả một nhóm bạn đông đảo, từ lúc ấu thơ tới khi trưởng thành.",
                "language": "vi",
                "libraryCatalog": "thegioidienanh.vn",
                "shortTitle": "‘Cách em 1 milimet’"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thegioidienanh.vn/thu-nhap-khung-cua-rose-blackpink-duoc-tiet-lo-84320.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Linh Trần",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Rose",
                        "type": 1
                    },
                    {
                        "tag": "blackpink",
                        "type": 1
                    },
                    {
                        "tag": "YouTube",
                        "type": 1
                    },
                    {
                        "tag": "thu nhập",
                        "type": 1
                    },
                    {
                        "tag": "Sao Hàn",
                        "type": 1
                    }
                ],
                "title": "Thu nhập ‘khủng’ của Rosé (BlackPink) được tiết lộ",
                "publicationTitle": "Thế giới điện ảnh",
                "section": "Hậu trường sao",
                "date": "2025-09-03",
                "url": "https://thegioidienanh.vn/thu-nhap-khung-cua-rose-blackpink-duoc-tiet-lo-84320.html",
                "abstractNote": "Rosé (BlackPink) đã được vinh danh là YouTuber nổi tiếng số 1 năm 2025, theo báo cáo mới nhất của Forbes Korea công bố vào ngày 27/8.",
                "language": "vi",
                "libraryCatalog": "thegioidienanh.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thegioidienanh.vn/mua-do-soan-ngoi-tran-thanh-tro-thanh-phim-viet-an-khach-nhat-voi-doanh-thu-an-tuong-65718.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "P.V",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Mưa đỏ",
                        "type": 1
                    }
                ],
                "title": "'Mưa đỏ' soán ngôi Trấn Thành, trở thành phim Việt ăn khách nhất với doanh thu ấn tượng",
                "publicationTitle": "Thế giới điện ảnh",
                "section": "Việt Nam",
                "date": "2025-09-02",
                "url": "https://thegioidienanh.vn/mua-do-soan-ngoi-tran-thanh-tro-thanh-phim-viet-an-khach-nhat-voi-doanh-thu-an-tuong-65718.html",
                "abstractNote": "Đạt mức doanh thu ấn tượng, bộ phim 'Mưa đỏ' chính thức góp mặt vào top 5 phim Việt ăn khách nhất.",
                "language": "vi",
                "libraryCatalog": "thegioidienanh.vn"
            }
        ]
    }
]
/** END TEST CASES **/
