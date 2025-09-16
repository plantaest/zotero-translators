{
    "translatorID": "cf81fe75-26b9-4739-87b0-63b0618ceb0a",
    "label": "Lao động Thủ đô",
    "creator": "",
    "target": "^https?://laodongthudo\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 10:11:04"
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
        const rawAuthorsText = text(doc, '.article-detail-author');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,/)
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

        item.publicationTitle = 'Lao động Thủ đô';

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
        "url": "https://laodongthudo.vn/doanh-nghiep-va-nguoi-dan-deu-hai-long-197071.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lê Thắm",
                        "creatorType": "author"
                    },
                    {
                        "name": "Đinh Luyện",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "chính quyền địa phương hai cấp",
                        "type": 1
                    },
                    {
                        "tag": "Xã Minh Châu",
                        "type": 1
                    },
                    {
                        "tag": "Phường Tây Tựu",
                        "type": 1
                    },
                    {
                        "tag": "Điểm phục vụ hành chính công",
                        "type": 1
                    }
                ],
                "title": "Doanh nghiệp và người dân đều hài lòng",
                "publicationTitle": "Lao động Thủ đô",
                "url": "https://laodongthudo.vn/doanh-nghiep-va-nguoi-dan-deu-hai-long-197071.html",
                "abstractNote": "Sau 2 tháng vận hành theo mô hình mới, bộ máy chính quyền 2 cấp tại Hà Nội đã chứng minh được sự thông suốt, hiệu quả và gần gũi với Nhân dân. Hoạt động của 126 xã, phường trên toàn Thành phố diễn ra ổn định, không để gián đoạn việc phục vụ người dân và d",
                "language": "vi",
                "libraryCatalog": "laodongthudo.vn",
                "date": "2025-09-02"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://laodongthudo.vn/cong-doan-cong-ty-tnhh-kcc-ha-noi-plaza-vung-vang-la-cho-dua-cua-nguoi-lao-dong-197183.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "L.T.Hà",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Công đoàn Công ty TNHH KCC Hà Nội Plaza",
                        "type": 1
                    },
                    {
                        "tag": "Công ty TNHH KCC Hà Nội Plaza",
                        "type": 1
                    },
                    {
                        "tag": "KCC Hà Nội Plaza",
                        "type": 1
                    },
                    {
                        "tag": "Công đoàn Công ty",
                        "type": 1
                    },
                    {
                        "tag": "chỗ dựa của người lao động",
                        "type": 1
                    },
                    {
                        "tag": "người lao động",
                        "type": 1
                    },
                    {
                        "tag": "Công đoàn",
                        "type": 1
                    }
                ],
                "title": "Công đoàn Công ty TNHH KCC Hà Nội Plaza: Vững vàng là chỗ dựa của người lao động",
                "publicationTitle": "Lao động Thủ đô",
                "url": "https://laodongthudo.vn/cong-doan-cong-ty-tnhh-kcc-ha-noi-plaza-vung-vang-la-cho-dua-cua-nguoi-lao-dong-197183.html",
                "abstractNote": "Trong hành trình phát triển của Công ty TNHH KCC Hà Nội Plaza, tổ chức Công đoàn đã và đang khẳng định vai trò là chỗ dựa vững chắc cho người lao động, là cầu nối hiệu quả giữa người lao động với doanh nghiệp.",
                "language": "vi",
                "libraryCatalog": "laodongthudo.vn",
                "date": "2025-08-31",
                "shortTitle": "Công đoàn Công ty TNHH KCC Hà Nội Plaza"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://laodongthudo.vn/gia-xang-dau-hom-nay-29-gia-dau-the-gioi-quay-dau-bat-tang-197274.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "QN",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Giá xăng dầu hôm nay 2/9",
                        "type": 1
                    },
                    {
                        "tag": "Giá xăng dầu hôm nay",
                        "type": 1
                    },
                    {
                        "tag": "Giá xăng dầu",
                        "type": 1
                    },
                    {
                        "tag": "Giá dầu thế giới",
                        "type": 1
                    }
                ],
                "title": "Giá xăng dầu hôm nay (2/9): Giá dầu thế giới quay đầu bật tăng",
                "publicationTitle": "Lao động Thủ đô",
                "url": "https://laodongthudo.vn/gia-xang-dau-hom-nay-29-gia-dau-the-gioi-quay-dau-bat-tang-197274.html",
                "abstractNote": "Hôm nay (2/9), giá dầu thế giới tăng hơn 1% do lo ngại gián đoạn nguồn cung, cùng với sự suy yếu của đồng USD. Cụ thể, giá dầu Brent ở mốc 68,16 USD/thùng, tăng 1,02%, giá dầu WTI ở mốc 64,69 USD/thùng, tăng 1,05%.",
                "language": "vi",
                "libraryCatalog": "laodongthudo.vn",
                "date": "2025-09-02",
                "shortTitle": "Giá xăng dầu hôm nay (2/9)"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://laodongthudo.vn/cam-nghi-cua-nguoi-dan-thu-do-ve-hao-khi-thang-tam-va-tinh-than-dan-toc-trong-ngay-dai-le-29-197276.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hà Phong",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "hào khí Thăng Long - Hà Nội",
                        "type": 1
                    },
                    {
                        "tag": "Hào khí Thăng Long",
                        "type": 1
                    },
                    {
                        "tag": "người dân Thủ đô dịp Đại lễ A80",
                        "type": 1
                    },
                    {
                        "tag": "Đại lễ A80",
                        "type": 1
                    },
                    {
                        "tag": "Quốc khánh 2/9",
                        "type": 1
                    },
                    {
                        "tag": "80 năm Quốc Khánh",
                        "type": 1
                    }
                ],
                "title": "Cảm nghĩ của người dân Thủ đô về hào khí tháng Tám và tinh thần dân tộc trong ngày Đại lễ 2/9",
                "publicationTitle": "Lao động Thủ đô",
                "url": "https://laodongthudo.vn/cam-nghi-cua-nguoi-dan-thu-do-ve-hao-khi-thang-tam-va-tinh-than-dan-toc-trong-ngay-dai-le-29-197276.html",
                "abstractNote": "Hòa trong không khí trang nghiêm, xúc động của cả nước nhân dịp kỷ niệm 80 năm Cách mạng Tháng Tám và Quốc khánh 2/9 (2/9/1945 - 2/9/2025), nhiều người dân Thủ đô thực sự xúc động trước sự đổi thay lớn lao của Thủ đô và đất nước. Dưới nắng sớm đầu thu, sắ",
                "language": "vi",
                "libraryCatalog": "laodongthudo.vn",
                "date": "2025-09-02"
            }
        ]
    }
]
/** END TEST CASES **/
