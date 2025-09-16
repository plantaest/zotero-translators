{
    "translatorID": "d25f09f9-b0c4-4560-9731-0001320898b7",
    "label": "Người Việt",
    "creator": "",
    "target": "^https?://(www\\.)?nguoi-viet\\.com/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-09 08:18:17"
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
        const rawAuthorsText = attr(doc, 'meta[name="author"]', 'content')
            .replace('Nguoi Viet', '');
        const alternativeRawAuthorsText = text(doc, '.tdb-block-inner p[style*="text-align: right"]')
            .replace('/Người Việt', '');
        const rawAuthors = !rawAuthorsText
            ? [alternativeRawAuthorsText].filter(Boolean)
            : [rawAuthorsText];
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.language = 'vi';

        item.publicationTitle = 'Người Việt';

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
        "url": "https://www.nguoi-viet.com/dien-dan/mot-vi-du-ve-dung-nghe-ma-hay-nhin/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Trân Văn",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Một ví dụ về ‘đừng nghe’ mà ‘hãy nhìn’",
                "publicationTitle": "Người Việt",
                "date": "2025-09-08",
                "url": "https://www.nguoi-viet.com/dien-dan/mot-vi-du-ve-dung-nghe-ma-hay-nhin/",
                "abstractNote": "VNExpress vừa có bài giới thiệu về “cơn mưa tiền” do chính phủ Nam Hàn tạo ra. Có nhiều đối tượng được cơn mưa này tưới tắm.",
                "language": "vi",
                "libraryCatalog": "www.nguoi-viet.com"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.nguoi-viet.com/little-saigon/san-jose-tiem-vang-kim-hung-bi-nhom-cuop-tan-cong-tao-ton-giua-ban-ngay/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nhien Nguyen",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "San Jose: Tiệm vàng Kim Hưng bị 15 tên cướp tấn công táo tợn giữa ban ngày",
                "publicationTitle": "Người Việt",
                "date": "2025-09-08",
                "url": "https://www.nguoi-viet.com/little-saigon/san-jose-tiem-vang-kim-hung-bi-nhom-cuop-tan-cong-tao-ton-giua-ban-ngay/",
                "abstractNote": "Tiệm vàng Kim Hưng Jewelry ở San Jose bị hơn 15 tên cướp tấn công táo tợn ngay ban ngày, khiến chủ tiệm là ông Sao Bùi, 88 tuổi, bị thương.",
                "language": "vi",
                "libraryCatalog": "www.nguoi-viet.com",
                "shortTitle": "San Jose"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.nguoi-viet.com/hoa-ky/tham-phan-los-angeles-doa-ban-nguoi-tai-toa-bi-khien-trach/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Bich Loan Nguyen",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Thẩm phán Los Angeles dọa bắn người tại tòa, bị khiển trách",
                "publicationTitle": "Người Việt",
                "date": "2025-09-08",
                "url": "https://www.nguoi-viet.com/hoa-ky/tham-phan-los-angeles-doa-ban-nguoi-tai-toa-bi-khien-trach/",
                "abstractNote": "Cơ quan tiểu bang chịu trách nhiệm điều tra các trường hợp liên quan tới hành vi sai trái trong tư pháp công khai trách cứ một thẩm phán tại Tòa Án Cao Cấp Quận Los Angeles, một người tai tiếng vì những lời lẽ gây tranh cãi trong lúc làm việc, thậm chí còn đe dọa bắn người tại tòa án.",
                "language": "vi",
                "libraryCatalog": "www.nguoi-viet.com"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.nguoi-viet.com/nvtv-tin-tuc/nvtv-diem-tin-trong-ngay/hinh-bi-cho-la-do-trump-ve-phu-nu-trong-so-luu-niem-sinh-nhat-epstein-bi-cong-bo/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đỗ Dzũng",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Hình bị cho là do Trump 'vẽ phụ nữ' trong sổ lưu niệm sinh nhật Epstein bị công bố",
                "publicationTitle": "Người Việt",
                "date": "2025-09-09",
                "url": "https://www.nguoi-viet.com/nvtv-tin-tuc/nvtv-diem-tin-trong-ngay/hinh-bi-cho-la-do-trump-ve-phu-nu-trong-so-luu-niem-sinh-nhat-epstein-bi-cong-bo/",
                "abstractNote": "Tấm hình bị cho là do Tổng Thống Donald Trump vẽ về phụ nữ trong sổ lưu niệm sinh nhật lần thứ 50 của Jeffrey Epstein vừa bị phía Dân Chủ",
                "language": "vi",
                "libraryCatalog": "www.nguoi-viet.com"
            }
        ]
    }
]
/** END TEST CASES **/
