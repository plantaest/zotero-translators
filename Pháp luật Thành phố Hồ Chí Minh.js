{
    "translatorID": "88f3762c-efa0-43f6-bbd2-4f9461a35a80",
    "label": "Pháp luật Thành phố Hồ Chí Minh",
    "creator": "",
    "target": "^https?://plo\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-23 04:46:05"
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
        const rawAuthorsText = attr(doc, 'meta[property="dable:author"]', 'content');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = {
                lastName: ZU.capitalizeTitle(rawAuthor, true),
                creatorType: 'author',
            };
            item.creators.push(creator);
        }

        item.url = url;

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Pháp luật Thành phố Hồ Chí Minh';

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
        "url": "https://plo.vn/tphcm-phuong-phu-dinh-se-xay-cau-duong-binh-tien-cau-rach-cat-2-trong-5-nam-toi-post866906.html",
        "items": [
            {
               "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Bảo Phương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Phường Phú Định",
                        "type": 1
                    },
                    {
                        "tag": "Đại hội Đảng bộ phường Phú Định",
                        "type": 1
                    },
                    {
                        "tag": "cầu đường Bình Tiên",
                        "type": 1
                    },
                    {
                        "tag": "cầu Rạch Cát 2",
                        "type": 1
                    }
                ],
                "title": "TP.HCM: Phường Phú Định sẽ xây cầu đường Bình Tiên, cầu Rạch Cát 2 trong 5 năm tới",
                "publicationTitle": "Pháp luật Thành phố Hồ Chí Minh",
                "section": "Thời sự",
                "date": "2025-08-22",
                "url": "https://plo.vn/tphcm-phuong-phu-dinh-se-xay-cau-duong-binh-tien-cau-rach-cat-2-trong-5-nam-toi-post866906.html",
                "abstractNote": "(PLO)- Trong nhiệm kỳ 2025 - 2030, phường Phú Định phấn đấu hoàn thành các công trình trọng điểm như xây dựng cầu đường Bình Tiên, cầu Rạch Cát 2...",
                "language": "vi",
                "libraryCatalog": "plo.vn",
                "shortTitle": "TP.HCM"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://plo.vn/bo-nong-nghiep-va-moi-truong-hop-khan-de-ung-pho-voi-bao-kajiki-post866859.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "An Hiền",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Bộ Nông nghiệp và Môi trường",
                        "type": 1
                    },
                    {
                        "tag": "bão Kajiki",
                        "type": 1
                    },
                    {
                        "tag": "ứng phó bão",
                        "type": 1
                    },
                    {
                        "tag": "tin áp thấp nhiệt đới",
                        "type": 1
                    },
                    {
                        "tag": "tin bão trên biển Đông",
                        "type": 1
                    },
                    {
                        "tag": "Nguyễn Hoàng Hiệp",
                        "type": 1
                    },
                    {
                        "tag": "ứng phó thiên tai",
                        "type": 1
                    }
                ],
                "title": "Bộ Nông nghiệp và Môi trường họp khẩn để ứng phó với bão Kajiki",
                "publicationTitle": "Pháp luật Thành phố Hồ Chí Minh",
                "section": "Thời sự",
                "date": "2025-08-22",
                "url": "https://plo.vn/bo-nong-nghiep-va-moi-truong-hop-khan-de-ung-pho-voi-bao-kajiki-post866859.html",
                "abstractNote": "(PLO)- Bộ Nông nghiệp và Môi trường dự báo khoảng đêm nay, áp thấp nhiệt đới sẽ di chuyển vào Biển Đông, nhiều khả năng sẽ mạnh lên thành bão có tên quốc tế là Kajiki. Đây sẽ là cơn bão thứ 11 trên khu vực Tây Bắc Thái Bình Dương và cơn bão thứ 5 trên Biển Đông.",
                "language": "vi",
                "libraryCatalog": "plo.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://plo.vn/giam-dinh-xe-khach-nghi-lien-quan-vu-tai-nan-lam-1-phu-nu-tu-vong-post867058.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lê Kiến",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Giám định xe khách",
                        "type": 1
                    },
                    {
                        "tag": "Nguyên Nhân Tai Nạn",
                        "type": 1
                    },
                    {
                        "tag": "Người Phụ Nữ",
                        "type": 1
                    },
                    {
                        "tag": "Tử Vong",
                        "type": 1
                    },
                    {
                        "tag": "Quốc Lộ 1",
                        "type": 1
                    },
                    {
                        "tag": "Gia Lai",
                        "type": 1
                    }
                ],
                "title": "Giám định xe khách nghi liên quan vụ tai nạn làm 1 phụ nữ tử vong",
                "publicationTitle": "Pháp luật Thành phố Hồ Chí Minh",
                "section": "An ninh trật tự",
                "date": "2025-08-23",
                "url": "https://plo.vn/giam-dinh-xe-khach-nghi-lien-quan-vu-tai-nan-lam-1-phu-nu-tu-vong-post867058.html",
                "abstractNote": "(PLO)- Hiện trường tai nạn chỉ có xe máy và nạn nhân nhưng qua công tác nghiệp vụ, Công an tỉnh Gia Lai xác định một ô tô nghi liên quan vụ tai nạn nên giám định xe khách này để làm rõ.",
                "language": "vi",
                "libraryCatalog": "plo.vn"
            }
        ]
    }
]
/** END TEST CASES **/
