{
    "translatorID": "9dc53a1d-5c3c-4f62-9cb0-307359f27b15",
    "label": "VOA tiếng Việt",
    "creator": "",
    "target": "^https?://(www\\.)?voatiengviet\\.com/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-08 08:42:43"
}

function detectWeb(doc, url) {
    const articlePublisher = attr(doc, 'meta[property="article:publisher"]', 'content');

    if (articlePublisher) {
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
        const rawAuthorsText = attr(doc, 'meta[name="Author"]', 'content');
        const rawAuthors = [rawAuthorsText];
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.publicationTitle = 'VOA tiếng Việt';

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
        "url": "https://www.voatiengviet.com/a/8011507.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "VOA",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Thế giới",
                        "type": 1
                    }
                ],
                "title": "Nga: Có lý do để lạc quan về thỏa thuận ngừng bắn",
                "publicationTitle": "VOA tiếng Việt",
                "url": "https://www.voatiengviet.com/a/8011507.html",
                "abstractNote": "Có lý do để ‘lạc quan một cách thận trọng’ về một thỏa thuận ngừng bắn Nga-Ukraine theo đề xuất, sau cuộc đàm phán giữa đặc phái viên Mỹ với Tổng thống Nga Vladimir Putin tại Moscow, phát ngôn nhân Điện Kremlin, Dmitry Peskov, tuyên bố hôm 14/3.",
                "date": "2025-03-15",
                "language": "vi",
                "libraryCatalog": "www.voatiengviet.com",
                "shortTitle": "Nga"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.voatiengviet.com/a/my-cong-bo-ket-qua-dieu-tra-so-do-ve-chong-tro-cap-doi-voi-san-pham-soi-duc-nhiet-tu-viet-nam/8011451.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "VOA Tiếng Việt",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "chống trợ cấp",
                        "type": 1
                    }
                ],
                "title": "Mỹ công bố kết quả điều tra sơ bộ về chống trợ cấp đối với sản phẩm sợi đúc nhiệt từ Việt Nam",
                "publicationTitle": "VOA tiếng Việt",
                "url": "https://www.voatiengviet.com/a/my-cong-bo-ket-qua-dieu-tra-so-do-ve-chong-tro-cap-doi-voi-san-pham-soi-duc-nhiet-tu-viet-nam/8011451.html",
                "abstractNote": "Bộ Thương mại Hoa Kỳ vừa công bố quyết định sơ bộ về thuế chống trợ cấp (CTC) khẳng định có sự tồn tại của các khoản trợ cấp liên quan đến các sản phẩm sợi đúc nhiệt từ Việt Nam.",
                "date": "2025-03-15",
                "language": "vi",
                "libraryCatalog": "www.voatiengviet.com"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.voatiengviet.com/a/trai-giam-di-tru-my-khong-con-cho-trong/8008663.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Reuters",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Hoa Kỳ",
                        "type": 1
                    }
                ],
                "title": "Trại giam di trú Mỹ không còn chỗ trống, chính quyền Trump kiếm thêm chỗ giam",
                "publicationTitle": "VOA tiếng Việt",
                "url": "https://www.voatiengviet.com/a/trai-giam-di-tru-my-khong-con-cho-trong/8008663.html",
                "abstractNote": "Số di dân bị giam giữ trong hệ thống nhà giam di trú Mỹ đã đạt mức tối đa là 47.600 người và chính quyền Trump đang tìm cách mở rộng thêm chỗ giam, một quan chức cấp cao của Cơ quan Thực thi Di trú và Hải quan Hoa Kỳ (ICE) cho biết trong cuộc họp báo ngày 12/3.",
                "date": "2025-03-13",
                "language": "vi",
                "libraryCatalog": "www.voatiengviet.com"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.voatiengviet.com/a/philippines-my-se-tiep-tuc-tuan-tra-de-kiem-che-trung-quoc-o-bien-dong/7995906.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "AP",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Thế giới",
                        "type": 1
                    },
                    {
                        "tag": "Tranh chấp Biển Đông",
                        "type": 1
                    },
                    {
                        "tag": "Hoa Kỳ",
                        "type": 1
                    },
                    {
                        "tag": "Trung Quốc",
                        "type": 1
                    },
                    {
                        "tag": "TổngTổng thống Philippines Ferdinand Marcos Jr.",
                        "type": 1
                    },
                    {
                        "tag": "tranh chấp biển đông philippines trung quốc",
                        "type": 1
                    },
                    {
                        "tag": "ngoại trưởng marco rubio",
                        "type": 1
                    },
                    {
                        "tag": "Đại sứ Jose Romualdez",
                        "type": 1
                    }
                ],
                "title": "Philippines: Mỹ sẽ tiếp tục tuần tra để kiềm chế Trung Quốc ở Biển Đông",
                "publicationTitle": "VOA tiếng Việt",
                "url": "https://www.voatiengviet.com/a/philippines-my-se-tiep-tuc-tuan-tra-de-kiem-che-trung-quoc-o-bien-dong/7995906.html",
                "abstractNote": "Nhà ngoại giao hàng đầu của Philippines tại Hoa Kỳ hôm 3/3 bày tỏ tin tưởng rằng chính quyền mới của Tổng thống Donald Trump sẽ tiếp tục tuần tra quân sự ở Biển Đông và tiến hành mở rộng sự hiện diện của quân đội Hoa Kỳ tại Philippines theo thỏa thuận,càng quyết đoán của Trung Quốc trong khu vực.",
                "date": "2025-03-04",
                "language": "vi",
                "libraryCatalog": "www.voatiengviet.com",
                "shortTitle": "Philippines"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.voatiengviet.com/a/8005622.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Thế giới quanh ta",
                        "type": 1
                    }
                ],
                "title": "Chế tài và chiến tranh ở Ukraine là mối quan tâm hàng đầu của du khách Nga",
                "url": "https://www.voatiengviet.com/a/8005622.html",
                "abstractNote": "Phóng viên VOA đã gặp một số người Nga đang du lịch ở Maldives để lắng nghe suy nghĩ của họ về các lệnh trừng phạt quốc tế và những nỗ lực chấm dứt chiến tranh ở Ukraine của Tổng thống Hoa Kỳ Donald Trump.",
                "date": "2025-03-16",
                "language": "vi",
                "libraryCatalog": "www.voatiengviet.com",
                "publicationTitle": "VOA tiếng Việt"
            }
        ]
    }
]
/** END TEST CASES **/
