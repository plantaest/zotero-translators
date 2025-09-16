{
    "translatorID": "45f7a099-9249-432e-b423-b7f54bd0e569",
    "label": "Kinh tế Sài Gòn",
    "creator": "",
    "target": "^https?://thesaigontimes\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 15:42:32"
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
        const rawAuthorsText = text(doc, '.content-tacgia')
            || attr(doc, 'meta[name="author"]', 'content');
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

        item.publicationTitle = 'Kinh tế Sài Gòn';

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
        "url": "https://thesaigontimes.vn/nguoi-dan-tro-lai-tphcm-sau-le-2-9-nhieu-giao-lo-un-u/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lê Vũ",
                        "creatorType": "author"
                    },
                    {
                        "name": "Minh Thảo",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "kinh tế",
                        "type": 1
                    },
                    {
                        "tag": "tài chính",
                        "type": 1
                    },
                    {
                        "tag": "chứng khoán",
                        "type": 1
                    },
                    {
                        "tag": "doanh nhân",
                        "type": 1
                    },
                    {
                        "tag": "doanh nghiệp",
                        "type": 1
                    },
                    {
                        "tag": "thị trường",
                        "type": 1
                    },
                    {
                        "tag": "lăng kính",
                        "type": 1
                    },
                    {
                        "tag": "tiêu điểm",
                        "type": 1
                    },
                    {
                        "tag": "multimedia",
                        "type": 1
                    },
                    {
                        "tag": "khởi nghiệp",
                        "type": 1
                    },
                    {
                        "tag": "trò chuyện doanh nhân",
                        "type": 1
                    }
                ],
                "title": "Người dân trở lại TPHCM sau lễ 2-9, nhiều giao lộ ùn ứ",
                "publicationTitle": "Kinh tế Sài Gòn",
                "date": "2025-09-02",
                "url": "https://thesaigontimes.vn/nguoi-dan-tro-lai-tphcm-sau-le-2-9-nhieu-giao-lo-un-u/",
                "abstractNote": "(KTSG Online) - Ngày cuối cùng của kỳ nghỉ lễ 2-9, người dân từ các tỉnh, thành phố trở lại TPHCM để học tập, làm việc khiến một số cửa ngõ thành phố xảy",
                "language": "vi",
                "libraryCatalog": "thesaigontimes.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thesaigontimes.vn/du-an-du-lich-casino-tai-van-don-du-kien-hoan-thanh-vao-nam-2032/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Bình Dương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "kinh tế",
                        "type": 1
                    },
                    {
                        "tag": "tài chính",
                        "type": 1
                    },
                    {
                        "tag": "chứng khoán",
                        "type": 1
                    },
                    {
                        "tag": "doanh nhân",
                        "type": 1
                    },
                    {
                        "tag": "doanh nghiệp",
                        "type": 1
                    },
                    {
                        "tag": "thị trường",
                        "type": 1
                    },
                    {
                        "tag": "lăng kính",
                        "type": 1
                    },
                    {
                        "tag": "tiêu điểm",
                        "type": 1
                    },
                    {
                        "tag": "multimedia",
                        "type": 1
                    },
                    {
                        "tag": "khởi nghiệp",
                        "type": 1
                    },
                    {
                        "tag": "trò chuyện doanh nhân",
                        "type": 1
                    }
                ],
                "title": "Dự án du lịch - casino tại Vân Đồn dự kiến hoàn thành vào năm 2032",
                "publicationTitle": "Kinh tế Sài Gòn",
                "date": "2025-09-02",
                "url": "https://thesaigontimes.vn/du-an-du-lich-casino-tai-van-don-du-kien-hoan-thanh-vao-nam-2032/",
                "abstractNote": "(KTSG Online) - Dự án du lịch - casino gần 245 héc ta tại Vân Đồn, Quảng Ninh do Sun Group đầu tư, có vốn 2 tỉ đô la Mỹ và dự kiến hoàn thành vào năm",
                "language": "vi",
                "libraryCatalog": "thesaigontimes.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thesaigontimes.vn/cai-cach-moi-la-giai-phap-ben-vung-de-giai-quyet-qua-tai/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Kinh tế Sài Gòn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "kinh tế",
                        "type": 1
                    },
                    {
                        "tag": "tài chính",
                        "type": 1
                    },
                    {
                        "tag": "chứng khoán",
                        "type": 1
                    },
                    {
                        "tag": "doanh nhân",
                        "type": 1
                    },
                    {
                        "tag": "doanh nghiệp",
                        "type": 1
                    },
                    {
                        "tag": "thị trường",
                        "type": 1
                    },
                    {
                        "tag": "lăng kính",
                        "type": 1
                    },
                    {
                        "tag": "tiêu điểm",
                        "type": 1
                    },
                    {
                        "tag": "multimedia",
                        "type": 1
                    },
                    {
                        "tag": "khởi nghiệp",
                        "type": 1
                    },
                    {
                        "tag": "trò chuyện doanh nhân",
                        "type": 1
                    }
                ],
                "title": "Cải cách mới là giải pháp bền vững để giải quyết quá tải",
                "publicationTitle": "Kinh tế Sài Gòn",
                "date": "2025-09-02",
                "url": "https://thesaigontimes.vn/cai-cach-moi-la-giai-phap-ben-vung-de-giai-quyet-qua-tai/",
                "abstractNote": "(KTSG) - Sau gần hai tháng thực hiện mô hình chính quyền địa phương hai cấp, vấn đề nảy sinh đáng chú ý nhất là tình trạng quá tải ở nhiều cơ quan hành",
                "language": "vi",
                "libraryCatalog": "thesaigontimes.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thesaigontimes.vn/gan-1-trieu-san-pham-vinamilk-tiep-suc-cho-dai-le-ky-niem-80-nam-quoc-khanh/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Ngọc Thúy",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "kinh tế",
                        "type": 1
                    },
                    {
                        "tag": "tài chính",
                        "type": 1
                    },
                    {
                        "tag": "chứng khoán",
                        "type": 1
                    },
                    {
                        "tag": "doanh nhân",
                        "type": 1
                    },
                    {
                        "tag": "doanh nghiệp",
                        "type": 1
                    },
                    {
                        "tag": "thị trường",
                        "type": 1
                    },
                    {
                        "tag": "lăng kính",
                        "type": 1
                    },
                    {
                        "tag": "tiêu điểm",
                        "type": 1
                    },
                    {
                        "tag": "multimedia",
                        "type": 1
                    },
                    {
                        "tag": "khởi nghiệp",
                        "type": 1
                    },
                    {
                        "tag": "trò chuyện doanh nhân",
                        "type": 1
                    }
                ],
                "title": "Gần 1 triệu sản phẩm Vinamilk tiếp sức cho đại lễ kỷ niệm 80 năm Quốc Khánh",
                "publicationTitle": "Kinh tế Sài Gòn",
                "date": "2025-09-02",
                "url": "https://thesaigontimes.vn/gan-1-trieu-san-pham-vinamilk-tiep-suc-cho-dai-le-ky-niem-80-nam-quoc-khanh/",
                "abstractNote": "Hòa nhịp cùng không khí thiêng liêng của đại lễ kỷ niệm 80 năm Quốc khánh 2-9, Vinamilk - thương hiệu sữa quốc dân - đã vinh dự đồng hành cùng hàng chục",
                "language": "vi",
                "libraryCatalog": "thesaigontimes.vn"
            }
        ]
    }
]
/** END TEST CASES **/
