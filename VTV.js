{
    "translatorID": "38ce1b3d-6b70-4cc1-8356-1c81c71516a7",
    "label": "VTV",
    "creator": "",
    "target": "^https?://vtv\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-06-28 07:17:23"
}

function detectWeb(doc, url) {
    const hasMetaArticleAuthor = doc.querySelector('meta[property="article:author"]');

    if (hasMetaArticleAuthor) {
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
        const rawAuthorsText = attr(doc, 'meta[property="article:author"]', 'content')
            .replace(/ - Ảnh:/g, ',');
        const rawAuthors = rawAuthorsText.split(',');
        for (const rawAuthor of rawAuthors) {
            const cleanedRawAuthor = rawAuthor
                .trim()
                .replace(/\(.*?\)/g, '')
                .replace(/[^\w\sÀ-ỹà-ỹ]/g, '')
                .replace(/\s+/g, ' ');
            const author = ZU.capitalizeTitle(cleanedRawAuthor, true);
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'VTV';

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
        "url": "https://vtv.vn/the-thao-tiep-suc-cho-hanh-trinh-chien-thang-ma-tuy-100250627205534972.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Minh Quân",
                        "creatorType": "author"
                    },
                    {
                        "name": "Phùng Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "thể thao",
                        "type": 1
                    }
                ],
                "title": "Thể thao tiếp sức cho hành trình chiến thắng ma túy",
                "publicationTitle": "VTV",
                "date": "2025-06-28",
                "url": "https://vtv.vn/the-thao-tiep-suc-cho-hanh-trinh-chien-thang-ma-tuy-100250627205534972.htm",
                "abstractNote": "Chiều 27/6, tại Trung tâm cai nghiện ma túy số 4, Công an thành phố Hà Nội đã tổ chức các trận chung kết các bộ môn và trao giải thể thao hưởng ứng Tháng hành động phòng, chống ma túy năm 2025.",
                "language": "vi",
                "libraryCatalog": "vtv.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://vtv.vn/quang-nam-chu-dong-tim-cong-nang-cho-cong-so-doi-du-sau-sap-nhap-100250628092616651.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Huỳnh Thảo",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hữu Thịnh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "sau sáp nhập",
                        "type": 1
                    }
                ],
                "title": "Tìm công năng cho công sở dôi dư sau sáp nhập",
                "publicationTitle": "VTV",
                "date": "2025-06-28",
                "url": "https://vtv.vn/quang-nam-chu-dong-tim-cong-nang-cho-cong-so-doi-du-sau-sap-nhap-100250628092616651.htm",
                "abstractNote": "Sau sáp nhập, Quảng Nam dôi dư hàng trăm công sở. Tỉnh đã chủ động rà soát, tìm công năng mới nhằm tránh lãng phí, chờ hướng dẫn xử lý từ Trung ương và Bộ Tài chính.",
                "language": "vi",
                "libraryCatalog": "vtv.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://vtv.vn/dong-bang-song-cuu-long-tang-toc-thi-cong-cao-toc-trong-mua-mua-quyet-tam-ve-dich-dung-hen-100250628091712884.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Huỳnh Tâm",
                        "creatorType": "author"
                    },
                    {
                        "name": "Út Cưng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "thi công cao tốc",
                        "type": 1
                    }
                ],
                "title": "Đồng bằng sông Cửu Long tăng tốc thi công cao tốc trong mùa mưa, quyết tâm về đích đúng hẹn",
                "publicationTitle": "VTV",
                "date": "2025-06-28",
                "url": "https://vtv.vn/dong-bang-song-cuu-long-tang-toc-thi-cong-cao-toc-trong-mua-mua-quyet-tam-ve-dich-dung-hen-100250628091712884.htm",
                "abstractNote": "Dù vào mùa mưa, ĐBSCL vẫn tăng tốc thi công cao tốc với quyết tâm về đích đúng hẹn, hoàn thành 325 km đường bộ trong 6 - 12 tháng theo chỉ đạo của Chính phủ.",
                "language": "vi",
                "libraryCatalog": "vtv.vn"
            }
        ]
    }
]
/** END TEST CASES **/
