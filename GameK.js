{
    "translatorID": "fa3ed3eb-c76e-4ab7-8345-d437841cecb8",
    "label": "GameK",
    "creator": "",
    "target": "^https?://gamek\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-09 17:50:44"
}

function detectWeb(doc, url) {
    const publishedTime = attr(doc, 'meta[property="article:published_time"]', 'content');

    if (publishedTime) {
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
        const rawAuthorsText = text(doc, '.author');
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

        item.publicationTitle = 'GameK';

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
        "url": "https://gamek.vn/truc-tiep-su-kien-ra-mat-apple-iphone-17-series-sieu-pham-xung-tam-dang-cap-nam-nay-178250909170238337.chn",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hiếu Lê",
                        "creatorType": "author"
                    },
                    {
                        "name": "Nam Minh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Thế Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "iPhone",
                        "type": 1
                    },
                    {
                        "tag": "iphone 17 series",
                        "type": 1
                    },
                    {
                        "tag": "Apple",
                        "type": 1
                    },
                    {
                        "tag": "tin công nghệ",
                        "type": 1
                    },
                    {
                        "tag": "ra mắt iphone",
                        "type": 1
                    },
                    {
                        "tag": "sự kiện ra mắt iPhone",
                        "type": 1
                    }
                ],
                "title": "Toàn cảnh sự kiện ra mắt Apple iPhone 17 Series: Siêu phẩm xứng tầm đẳng cấp năm nay",
                "publicationTitle": "GameK",
                "date": "2025-09-10",
                "url": "https://gamek.vn/truc-tiep-su-kien-ra-mat-apple-iphone-17-series-sieu-pham-xung-tam-dang-cap-nam-nay-178250909170238337.chn",
                "abstractNote": "Tối ngày 09/09 rạng sáng 10/09, toàn thế giới đổ dồn sự chú ý về sự kiện ra mắt iPhone 17 Series cùng loạt sản phẩm khác của Apple.",
                "language": "vi",
                "libraryCatalog": "gamek.vn",
                "shortTitle": "Toàn cảnh sự kiện ra mắt Apple iPhone 17 Series"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://gamek.vn/15-game-di-dong-co-doanh-thu-cao-nhat-thang-8-2025-2-game-nha-vng-lot-top-mot-loat-game-casual-noi-day-178250908101448304.chn",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thế Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "BXH",
                        "type": 1
                    },
                    {
                        "tag": "doanh thu",
                        "type": 1
                    },
                    {
                        "tag": "Game thủ chơi gì",
                        "type": 1
                    },
                    {
                        "tag": "VNG",
                        "type": 1
                    },
                    {
                        "tag": "game di động",
                        "type": 1
                    },
                    {
                        "tag": "game casual",
                        "type": 1
                    }
                ],
                "title": "15 game di động có doanh thu cao nhất tháng 8/2025: 2 game nhà VNG lọt Top, một loạt game casual \"nổi dậy\"",
                "publicationTitle": "GameK",
                "date": "2025-09-08",
                "url": "https://gamek.vn/15-game-di-dong-co-doanh-thu-cao-nhat-thang-8-2025-2-game-nha-vng-lot-top-mot-loat-game-casual-noi-day-178250908101448304.chn",
                "abstractNote": "Quá nhiều sự bất ngờ đang diễn ra trên BXH doanh thu tháng 8.",
                "language": "vi",
                "libraryCatalog": "gamek.vn",
                "shortTitle": "15 game di động có doanh thu cao nhất tháng 8/2025"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://gamek.vn/lineage2m-hanh-trinh-dua-game-thu-dam-minh-trong-ky-uc-tuoi-thanh-xuan-su-menh-lich-su-day-duyen-no-voi-mmorpg-178250417204048442.chn",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Lineage2M",
                        "type": 1
                    },
                    {
                        "tag": "Lineage",
                        "type": 1
                    },
                    {
                        "tag": "eMagazine",
                        "type": 1
                    },
                    {
                        "tag": "MMORPG",
                        "type": 1
                    }
                ],
                "title": "Lineage2M Hành trình đưa game thủ đắm mình trong ký ức tuổi thanh xuân, sứ mệnh lịch sử đầy duyên nợ với MMORPG",
                "publicationTitle": "GameK",
                "date": "2025-04-18",
                "url": "https://gamek.vn/lineage2m-hanh-trinh-dua-game-thu-dam-minh-trong-ky-uc-tuoi-thanh-xuan-su-menh-lich-su-day-duyen-no-voi-mmorpg-178250417204048442.chn",
                "abstractNote": "Nhắc đến dòng game Lineage là nhắc đến những ký ức đầy hoài niệm mà chắc chắn thế hệ 8x và 9x không thể nào quên. Lineage2M sẽ tiếp tục sứ mệnh lịch sử ấy, một lần nữa.",
                "language": "vi",
                "libraryCatalog": "gamek.vn"
            }
        ]
    }
]
/** END TEST CASES **/
