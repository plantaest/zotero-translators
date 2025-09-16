{
    "translatorID": "1d661ce6-4f2b-411b-b4a6-e5cdfe1107e8",
    "label": "Dân Việt",
    "creator": "",
    "target": "^https?://danviet\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-07-05 10:16:31"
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
        const rawAuthorsText = doc.querySelector('span[data-role="author"]');
        if (rawAuthorsText) {
            const rawAuthors = rawAuthorsText.textContent.trim()
                .split(/,| - |–| và | and /i);
            for (const rawAuthor of rawAuthors) {
                const cleanedRawAuthor = rawAuthor.trim()
                    .replace(/\(.*?\)/g, '');
                const author = ZU.capitalizeTitle(cleanedRawAuthor, true);
                const creator = ZU.cleanAuthor(author, 'author', true);
                item.creators.push(creator);
            }
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Dân Việt';

        item.language = attr(doc, 'meta[http-equiv="content-language"]', 'content');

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
        "url": "https://danviet.vn/mot-cay-cau-30-nam-qua-ket-noi-hung-yen-voi-thai-binh-cung-la-cay-cau-pha-the-oc-dao-cua-que-lua-d1343681.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hương Giang",
                        "creatorType": "author"
                    },
                    {
                        "name": "Dương Miền",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Thái Bình",
                        "type": 1
                    },
                    {
                        "tag": "Hưng Yên",
                        "type": 1
                    },
                    {
                        "tag": "cầu Triều Dương",
                        "type": 1
                    },
                    {
                        "tag": "cầu La Tiến",
                        "type": 1
                    }
                ],
                "title": "Một cây cầu 30 năm qua kết nối Hưng Yên với Thái Bình, cũng là cây cầu phá thế ốc đảo của quê lúa",
                "section": "News",
                "date": "2025-06-29",
                "url": "https://danviet.vn/mot-cay-cau-30-nam-qua-ket-noi-hung-yen-voi-thai-binh-cung-la-cay-cau-pha-the-oc-dao-cua-que-lua-d1343681.html",
                "abstractNote": "Hai tỉnh Hưng Yên – Thái Bình hợp nhất, những cây cầu bắc qua sông Luộc như cầu Triều Dương, cầu La Tiến càng thêm ý nghĩa sâu sắc.",
                "language": "vi",
                "libraryCatalog": "danviet.vn",
                "publicationTitle": "Dân Việt"    
            }
        ]
    },
    {
        "type": "web",
        "url": "https://danviet.vn/bau-duc-noi-khong-voi-pham-ly-duc-1m82-va-tran-trung-kien-1m91-d1345275.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đỗ Quốc Phi",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "bầu Đức",
                        "type": 1
                    },
                    {
                        "tag": "HAGL",
                        "type": 1
                    },
                    {
                        "tag": "CLB HAGL",
                        "type": 1
                    },
                    {
                        "tag": "Phạm Lý Đức",
                        "type": 1
                    },
                    {
                        "tag": "Trần Trung Kiên",
                        "type": 1
                    },
                    {
                        "tag": "SEA Games 33",
                        "type": 1
                    },
                    {
                        "tag": "U22 Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "V.League",
                        "type": 1
                    },
                    {
                        "tag": "Bình Định",
                        "type": 1
                    }
                ],
                "title": "Bầu Đức nói không với Phạm Lý Đức 1m82 và Trần Trung Kiên 1m91",
                "section": "News",
                "date": "2025-07-05",
                "url": "https://danviet.vn/bau-duc-noi-khong-voi-pham-ly-duc-1m82-va-tran-trung-kien-1m91-d1345275.html",
                "abstractNote": "Bầu Đức quyết giữ chân Phạm Lý Đức và Trần Trung Kiên trước các đề nghị chuyển nhượng, giúp HAGL ổn định lực lượng trẻ cho mùa giải mới và chuẩn bị cho SEA Games 33.",
                "language": "vi",
                "libraryCatalog": "danviet.vn",
                "publicationTitle": "Dân Việt"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://danviet.vn/thanh-hoa-hoi-nong-dan-xa-dau-tien-cong-bo-cac-quyet-dinh-ket-thuc-to-chuc-bo-may-hoi-nong-dan-cap-xa-d1345198.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hữu Dụng",
                        "creatorType": "author"
                    },
                    {
                        "name": "Lương Hà",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Hội nông dân",
                        "type": 1
                    },
                    {
                        "tag": "ra mắt ban chấp hành hội nông dân sau sáp nhập",
                        "type": 1
                    },
                    {
                        "tag": "hội nông dân xã mới",
                        "type": 1
                    },
                    {
                        "tag": "hội nông dân xã đồng tiến",
                        "type": 1
                    },
                    {
                        "tag": "thanh hóa",
                        "type": 1
                    }
                ],
                "title": "Thanh Hoá: Hội Nông dân xã đầu tiên công bố các quyết định kết thúc tổ chức bộ máy Hội Nông dân cấp xã",
                "section": "News",
                "date": "2025-07-05",
                "url": "https://danviet.vn/thanh-hoa-hoi-nong-dan-xa-dau-tien-cong-bo-cac-quyet-dinh-ket-thuc-to-chuc-bo-may-hoi-nong-dan-cap-xa-d1345198.html",
                "abstractNote": "Ngày 4/7, Hội Nông dân xã Đồng Tiến, tỉnh Thanh Hóa đã tổ chức Hội nghị công bố các quyết định kết thúc tổ chức bộ máy Hội Nông dân cấp xã; chỉ định BCH, BTV, chức danh Chủ tịch, Phó Chủ tịch. Đây cũng cấp hội đầu tiên công bố các quyết định kết thúc tổ c",
                "language": "vi",
                "libraryCatalog": "danviet.vn",
                "publicationTitle": "Dân Việt",
                "shortTitle": "Thanh Hoá"
            }
        ]
    }
]
/** END TEST CASES **/
