{
    "translatorID": "9e32ce52-2ff7-424e-8cf5-d7d0bdb27b73",
    "label": "BBC News tiếng Việt",
    "creator": "",
    "target": "^https?://(www\\.)?bbc\\.com/vietnamese",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-08 16:51:42"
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

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"author"'));
        if (scriptEl) {
            const data = JSON.parse(scriptEl.textContent);

            item.creators = [];
            const rawAuthorsText = data['@graph'][0].author.name;
            const rawAuthors = rawAuthorsText
                .replace('BBC News Tiếng Việt', '')
                .split(/và/)
                .map(s => s.trim())
                .filter(Boolean);
            for (const rawAuthor of rawAuthors) {
                const creator = { lastName: rawAuthor, creatorType: 'author' };
                item.creators.push(creator);
            }
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'BBC News tiếng Việt';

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
        "url": "https://www.bbc.com/vietnamese/articles/cy4jywz85vpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Matt Murphy",
                        "creatorType": "author"
                    },
                    {
                        "name": "Joshua Cheetham",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Donald Trump",
                        "type": 1
                    },
                    {
                        "tag": "Venezuela",
                        "type": 1
                    }
                ],
                "title": "Việc Hoa Kỳ tấn công 'tàu ma túy Venezuela' liệu có hợp pháp?",
                "publicationTitle": "BBC News tiếng Việt",
                "date": "2025-09-05",
                "url": "https://www.bbc.com/vietnamese/articles/cy4jywz85vpo",
                "abstractNote": "Các chuyên gia cho rằng cuộc tấn công - khiến 11 thành viên băng đảng bị giết chết - có thể là bất hợp pháp theo luật pháp quốc tế.",
                "language": "vi",
                "libraryCatalog": "www.bbc.com"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.bbc.com/vietnamese/articles/cy50lrkr7gno",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Vitaly Shevchenko",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Russia-Ukraine war",
                        "type": 1
                    },
                    {
                        "tag": "Russian-occupied territories of Ukraine",
                        "type": 1
                    },
                    {
                        "tag": "Nước Nga",
                        "type": 1
                    },
                    {
                        "tag": "Ukraine",
                        "type": 1
                    }
                ],
                "title": "Cuộc chiến mồi nhử của Ukraine: Xe tăng bơm hơi và súng đóng gói",
                "publicationTitle": "BBC News tiếng Việt",
                "date": "2025-09-08",
                "url": "https://www.bbc.com/vietnamese/articles/cy50lrkr7gno",
                "abstractNote": "Cả Nga và Ukraine đều sử dụng đồ bơm hơi và mồi nhử bằng nhựa để lừa nhau trên chiến trường.",
                "language": "vi",
                "libraryCatalog": "www.bbc.com",
                "shortTitle": "Cuộc chiến mồi nhử của Ukraine"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.bbc.com/vietnamese/articles/c3rvdzw5p5po",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Fergal Keane",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Hungary",
                        "type": 1
                    },
                    {
                        "tag": "Người tị nạn",
                        "type": 1
                    },
                    {
                        "tag": "Anh quốc",
                        "type": 1
                    },
                    {
                        "tag": "Thụy Điển",
                        "type": 1
                    },
                    {
                        "tag": "Người lao động nhập cư",
                        "type": 1
                    }
                ],
                "title": "Khủng hoảng di cư và lời hứa của bà Angela Merkel",
                "publicationTitle": "BBC News tiếng Việt",
                "date": "2025-09-06",
                "url": "https://www.bbc.com/vietnamese/articles/c3rvdzw5p5po",
                "abstractNote": "Một số chính phủ châu Âu đang đề xuất các biện pháp hạn chế đối với người di cư để đáp ứng mối quan ngại của công chúng",
                "language": "vi",
                "libraryCatalog": "www.bbc.com"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.bbc.com/vietnamese/articles/c0lkpzz002xo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Giải trí",
                        "type": 1
                    },
                    {
                        "tag": "Xã hội Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "Xã hội",
                        "type": 1
                    },
                    {
                        "tag": "Văn hóa",
                        "type": 1
                    },
                    {
                        "tag": "Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "Xã hội dân sự",
                        "type": 1
                    },
                    {
                        "tag": "Bạo lực xã hội",
                        "type": 1
                    },
                    {
                        "tag": "Truyền thông xã hội",
                        "type": 1
                    }
                ],
                "title": "Trấn Thành có thực sự là 'nốt trầm' lệch pha?",
                "publicationTitle": "BBC News tiếng Việt",
                "date": "2025-09-07",
                "url": "https://www.bbc.com/vietnamese/articles/c0lkpzz002xo",
                "abstractNote": "Giữa làn sóng yêu nước sục sôi kéo dài những năm qua, Trấn Thành trở thành một trong những nạn nhân mới nhất hứng chịu cơn đấu tố.",
                "language": "vi",
                "libraryCatalog": "www.bbc.com"
            }
        ]
    }
]
/** END TEST CASES **/
