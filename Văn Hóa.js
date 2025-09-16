{
    "translatorID": "42bf13ad-8a4a-4634-9e3d-9600d6e97534",
    "label": "Văn Hóa",
    "creator": "",
    "target": "^https?://baovanhoa\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-26 08:12:29"
}

function detectWeb(doc, url) {
    const metaUrl = attr(doc, 'meta[property="og:url"]', 'content');

    if (metaUrl !== 'https://baovanhoa.vn') {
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
        const authorExceptions = ['PV', 'P.V'];
        const rawAuthorsText = text(doc, '.detail__author');
        const rawAuthors = rawAuthorsText
            .replace(/ảnh:/gi, '')
            .split(/;|-/);
        for (const rawAuthor of rawAuthors) {
            const author = authorExceptions.includes(rawAuthor)
                ? rawAuthor
                : ZU.capitalizeTitle(rawAuthor, true);
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Văn Hóa';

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
        "url": "https://baovanhoa.vn/nghe-thuat/thong-bao-cua-ban-to-chuc-concert-viet-nam-trong-toi-quyen-gop-vi-dong-bao-mien-trung-164023.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Khải Hưng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "concert “Việt Nam trong tôi”",
                        "type": 1
                    },
                    {
                        "tag": "Việt Nam trong tôi",
                        "type": 1
                    },
                    {
                        "tag": "rạng rỡ Việt Nam",
                        "type": 1
                    }
                ],
                "title": "Thông báo của Ban Tổ chức concert “Việt Nam trong tôi”: Quyên góp vì đồng bào miền Trung",
                "publicationTitle": "Văn Hóa",
                "section": "Nghệ thuật",
                "date": "2025-08-26",
                "url": "https://baovanhoa.vn/nghe-thuat/thong-bao-cua-ban-to-chuc-concert-viet-nam-trong-toi-quyen-gop-vi-dong-bao-mien-trung-164023.html",
                "abstractNote": "VHO - Trong bối cảnh cả nước đang hướng về miền Trung chịu ảnh hưởng nặng nề của bão số 5, concert “Việt Nam trong tôi” vẫn sẽ diễn ra vào tối 26.8.2025 như dự kiến. Đêm nhạc không chỉ là một sự kiện nghệ thuật chào mừng 80 năm Cách mạng Tháng Tám và Quốc khánh 2/9, mà còn là lời nhắn gửi về tình yêu quê hương, tinh...",
                "language": "vi",
                "libraryCatalog": "baovanhoa.vn",
                "shortTitle": "Thông báo của Ban Tổ chức concert “Việt Nam trong tôi”"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baovanhoa.vn/nghe-thuat/dieu-con-mai-2025-hoa-nhac-quoc-gia-trong-thoi-khac-80-nam-quoc-khanh-163903.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Quang Anh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Lê Anh Dũng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Hoà nhạc quốc gia",
                        "type": 1
                    },
                    {
                        "tag": "Báo VietNamNet",
                        "type": 1
                    },
                    {
                        "tag": "Rạng rỡ Việt Nam",
                        "type": 1
                    }
                ],
                "title": "“Điều còn mãi 2025”: Hòa nhạc quốc gia trong thời khắc 80 năm Quốc khánh",
                "publicationTitle": "Văn Hóa",
                "section": "Nghệ thuật",
                "date": "2025-08-26",
                "url": "https://baovanhoa.vn/nghe-thuat/dieu-con-mai-2025-hoa-nhac-quoc-gia-trong-thoi-khac-80-nam-quoc-khanh-163903.html",
                "abstractNote": "Hoà nhạc quốc gia \"Điều còn mãi\" năm nay diễn ra trong thời khắc đặc biệt khi cả nước kỷ niệm 80 ngày Cách mạng Tháng Tám thành công và Quốc khánh 2.9.",
                "language": "vi",
                "libraryCatalog": "baovanhoa.vn",
                "shortTitle": "“Điều còn mãi 2025”"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baovanhoa.vn/nghe-thuat/viet-nam-trong-toi-khong-chi-la-mot-concert-163888.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Minh Hà",
                        "creatorType": "author"
                    },
                    {
                        "name": "Đức Hoàng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Tổng duyệt concert đặc biệt “Việt Nam trong tôi”",
                        "type": 1
                    },
                    {
                        "tag": "Bộ VHTTDL",
                        "type": 1
                    },
                    {
                        "tag": "Nhà hát Lớn Hà Nội",
                        "type": 1
                    },
                    {
                        "tag": "Thứ trưởng Bộ VHTTDL Tạ Quang Đông",
                        "type": 1
                    },
                    {
                        "tag": "Rạng rỡ Việt Nam",
                        "type": 1
                    }
                ],
                "title": "\"Việt Nam trong tôi\" không chỉ là một concert...",
                "publicationTitle": "Văn Hóa",
                "section": "Nghệ thuật",
                "date": "2025-08-25",
                "url": "https://baovanhoa.vn/nghe-thuat/viet-nam-trong-toi-khong-chi-la-mot-concert-163888.html",
                "abstractNote": "Tối 25.8, tại Trung tâm Triển lãm Quốc gia, đã diễn ra buổi tổng duyệt concert đặc biệt “Việt Nam trong tôi”. Đây là sự kiện nghệ thuật trọng điểm nằm trong chuỗi hoạt động “80 năm Hành trình Độc lập – Tự do – Hạnh phúc”.",
                "language": "vi",
                "libraryCatalog": "baovanhoa.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baovanhoa.vn/doi-song/hop-luyen-le-dieu-binh-dieu-hanh-a80-tai-san-van-dong-quoc-gia-my-dinh-162550.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Huy An",
                        "creatorType": "author"
                    },
                    {
                        "name": "Quỳnh Hoa",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Sân vận động quốc gia Mỹ Đình",
                        "type": 1
                    },
                    {
                        "tag": "hợp luyện A80",
                        "type": 1
                    },
                    {
                        "tag": "Rạng rỡ Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "hợp luyện diễu binh diễu hành",
                        "type": 1
                    }
                ],
                "title": "Hợp luyện lễ diễu binh, diễu hành A80 tại Sân vận động quốc gia Mỹ Đình",
                "publicationTitle": "Văn Hóa",
                "section": "Đời sống",
                "date": "2025-08-20",
                "url": "https://baovanhoa.vn/doi-song/hop-luyen-le-dieu-binh-dieu-hanh-a80-tai-san-van-dong-quoc-gia-my-dinh-162550.html",
                "abstractNote": "tại Sân vận động quốc gia Mỹ Đình (Hà Nội) đã diễn ra chương trình hợp luyện lễ diễu binh, diễu hành A80. Ông Trần Sỹ Thanh, Chủ tịch UBND thành phố Hà Nội đã đến thăm, tặng quà và động viên các khối tham gia diễu binh, diễu hành.",
                "language": "vi",
                "libraryCatalog": "baovanhoa.vn"
            }
        ]
    }
]
/** END TEST CASES **/
