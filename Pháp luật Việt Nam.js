{
    "translatorID": "c4b2a8b6-68cd-406b-981c-90bf493c4420",
    "label": "Pháp luật Việt Nam",
    "creator": "",
    "target": "^https?://baophapluat\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-23 04:46:05"
}

function detectWeb(doc, url) {
    const hasArticleBody = doc.querySelector('.article-content');

    if (hasArticleBody) {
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
        const rawAuthorsText = text(doc, '.article-content .flex.place-content-end.font-bold.text-lg');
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

        item.publicationTitle = 'Pháp luật Việt Nam';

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
        "url": "https://baophapluat.vn/tap-huan-nang-cao-kien-thuc-tro-giup-phap-ly-tren-dia-ban-tinh-ninh-binh.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thanh Nga",
                        "creatorType": "author"
                    },
                    {
                        "name": "Văn phòng Cục",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tỉnh Ninh Bình",
                        "type": 1
                    },
                    {
                        "tag": "kiến thức pháp luật",
                        "type": 1
                    },
                    {
                        "tag": "tập huấn trợ giúp pháp lý",
                        "type": 1
                    },
                    {
                        "tag": "bảo vệ quyền lợi",
                        "type": 1
                    },
                    {
                        "tag": "kỹ năng tư vấn",
                        "type": 1
                    }
                ],
                "title": "Tập huấn nâng cao kiến thức trợ giúp pháp lý trên địa bàn tỉnh Ninh Bình",
                "publicationTitle": "Pháp luật Việt Nam",
                "url": "https://baophapluat.vn/tap-huan-nang-cao-kien-thuc-tro-giup-phap-ly-tren-dia-ban-tinh-ninh-binh.html",
                "abstractNote": "(PLVN) - Ngày 21/8/2025, thực hiện Kế hoạch công tác năm 2025 của Cục Phổ biến, giáo dục pháp luật và Trợ giúp pháp lý đã được Lãnh đạo Bộ phê duyệt, Cục Phổ biến, giáo dục pháp luật và Trợ giúp pháp lý (Bộ Tư pháp) đã tổ chức thành công các Hội nghị tập huấn nâng cao năng lực cho cán bộ thôn, cán bộ chi hội đoàn thể, người có uy tín trong cộng đồng trên địa bàn tỉnh Ninh Bình.",
                "date": "2025-08-22",
                "language": "vi",
                "libraryCatalog": "baophapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baophapluat.vn/hoi-nghi-phat-trien-thi-truong-trong-nuoc-nganh-det-may-da-giay-khai-thac-thi-truong-noi-dia-la-giai-phap-quan-trong.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hoàng Quý",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "thị trường nội địa",
                        "type": 1
                    },
                    {
                        "tag": "dệt may",
                        "type": 1
                    },
                    {
                        "tag": "thương hiệu Việt",
                        "type": 1
                    },
                    {
                        "tag": "cạnh tranh",
                        "type": 1
                    },
                    {
                        "tag": "da giầy",
                        "type": 1
                    }
                ],
                "title": "Hội nghị phát triển thị trường trong nước ngành dệt may - da giầy: Khai thác thị trường nội địa là giải pháp quan trọng",
                "publicationTitle": "Pháp luật Việt Nam",
                "url": "https://baophapluat.vn/hoi-nghi-phat-trien-thi-truong-trong-nuoc-nganh-det-may-da-giay-khai-thac-thi-truong-noi-dia-la-giai-phap-quan-trong.html",
                "abstractNote": "(PLVN) - Ngành dệt may - da giầy từ lâu đã được xem là một trong những ngành mũi nhọn, đóng góp quan trọng cho tăng trưởng kinh tế, kim ngạch xuất khẩu và giải quyết việc làm. Tuy nhiên, trong bối cảnh hội nhập sâu rộng, ngành này còn đối diện với những thách thức gay gắt ngay tại “sân nhà”.",
                "date": "2025-08-23",
                "language": "vi",
                "libraryCatalog": "baophapluat.vn",
                "shortTitle": "Hội nghị phát triển thị trường trong nước ngành dệt may - da giầy"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baophapluat.vn/tham-phan-frank-caprio-qua-doi-o-tuoi-88.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Việt Vũ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Thẩm phán Frank Caprio",
                        "type": 1
                    },
                    {
                        "tag": "công lý nhân văn",
                        "type": 1
                    },
                    {
                        "tag": "Caught in Providence",
                        "type": 1
                    }
                ],
                "title": "Thẩm phán Frank Caprio qua đời ở tuổi 88",
                "publicationTitle": "Pháp luật Việt Nam",
                "url": "https://baophapluat.vn/tham-phan-frank-caprio-qua-doi-o-tuoi-88.html",
                "abstractNote": "(PLVN) Frank Caprio, vị thẩm phán tòa án thành phố Providence, bang Rhode Island (Mỹ), nổi tiếng với phong cách xét xử đầy nhân văn và được hàng triệu người trên thế giới biết đến qua chương trình truyền hình “Caught in Providence”, qua đời ở tuổi 88.",
                "date": "2025-08-21",
                "language": "vi",
                "libraryCatalog": "baophapluat.vn"
            }
        ]
    }
]
/** END TEST CASES **/
