{
    "translatorID": "dcca701f-1f05-4216-9fd3-b57fe090473e",
    "label": "VietNamNet",
    "creator": "",
    "target": "^https?://vietnamnet\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-07-19 08:14:37"
}

const languageMap = {
	"vietnamese": "vi",
	"english": "en",
	"french": "fr",
	"german": "de",
	"japanese": "ja",
	"chinese": "zh",
	"spanish": "es",
};

function mapLanguageNameToISO(name) {
	if (!name) {
        return null;
    }
	const lower = name.toLowerCase().trim();
	return languageMap[lower] || null;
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
        const singleAuthor = doc.querySelector('.author-single .article-detail-author__info .name a');
        if (singleAuthor) {
            const author = singleAuthor.textContent.trim();
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        const rawAuthorsText = doc.querySelectorAll('.article-author-multiple__slide .name a');
        if (rawAuthorsText.length > 0) {
            for (const rawAuthor of rawAuthorsText) {
                const author = rawAuthor.textContent.trim();
                const creator = ZU.cleanAuthor(author, 'author', true);
                item.creators.push(creator);
            }
        }

        item.title = attr(doc, 'meta[property="og:title"]', 'content')

        const timeElement = doc.querySelector('.bread-crumb-detail__time');
        if (timeElement) {
            item.date = ZU.strToISO(timeElement.textContent.trim());
        }

        const isoLang = mapLanguageNameToISO(item.language);
        if (isoLang) {
            item.language = isoLang;
        }

        item.publicationTitle = 'VietNamNet';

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
        "url": "https://vietnamnet.vn/dai-hoc-y-ha-noi-du-bao-diem-chuan-nhieu-nganh-co-the-giam-nhe-2423476.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thúy Nga",
                        "creatorType": "author"
                    },
                    {
                        "name": "Thanh Hùng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Đại học Y Hà Nội",
                        "type": 1
                    },
                    {
                        "tag": "Trường Đại học Y Hà Nội",
                        "type": 1
                    },
                    {
                        "tag": "dự báo điểm chuẩn",
                        "type": 1
                    },
                    {
                        "tag": "điểm chuẩn ngành y",
                        "type": 1
                    },
                    {
                        "tag": "ngành y",
                        "type": 1
                    },
                    {
                        "tag": "Y đa khoa",
                        "type": 1
                    }
                ],
                "title": "Trường Đại học Y Hà Nội dự báo điểm chuẩn cao nhất trên 28",
                "publicationTitle": "VietNamNet",
                "url": "https://vietnamnet.vn/dai-hoc-y-ha-noi-du-bao-diem-chuan-nhieu-nganh-co-the-giam-nhe-2423476.html",
                "abstractNote": "Những ngành tại Trường Đại học Y Hà Nội năm trước có điểm chuẩn từ 28 trở lên, chẳng hạn ngành Y đa khoa, được dự báo có điểm chuẩn không thay đổi trong năm nay.",
                "language": "vi",
                "libraryCatalog": "vietnamnet.vn",
                "date": "2025-07-19"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://vietnamnet.vn/ong-nguyen-hoang-giang-lam-giam-doc-so-dan-toc-va-ton-giao-tinh-dak-lak-2417256.html",
        "items": [
            {
               "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hải Dương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "giám đốc",
                        "type": 1
                    },
                    {
                        "tag": "đắk lắk",
                        "type": 1
                    }
                ],
                "title": "Ông Nguyễn Hoàng Giang làm Giám đốc Sở Dân tộc và Tôn giáo tỉnh Đắk Lắk",
                "publicationTitle": "VietNamNet",
                "url": "https://vietnamnet.vn/ong-nguyen-hoang-giang-lam-giam-doc-so-dan-toc-va-ton-giao-tinh-dak-lak-2417256.html",
                "abstractNote": "Ông Nguyễn Hoàng Giang - Bí thư huyện ủy Krông Pắc - vừa được HĐND tỉnh Đắk Lắk chỉ định làm Giám đốc Sở Dân tộc và Tôn giáo.",
                "language": "vi",
                "libraryCatalog": "vietnamnet.vn",
                "date": "2025-02-07"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://vietnamnet.vn/buc-tuong-phat-bang-dong-dat-vang-nang-100-tan-lon-nhat-chau-a-2417396.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Trần Nghị",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "phật",
                        "type": 1
                    },
                    {
                        "tag": "tượng phật",
                        "type": 1
                    },
                    {
                        "tag": "Ninh Bình",
                        "type": 1
                    },
                    {
                        "tag": "đúc đồng",
                        "type": 1
                    },
                    {
                        "tag": "Dát vàng",
                        "type": 1
                    },
                    {
                        "tag": "Thích Ca Mâu Ni",
                        "type": 1
                    },
                    {
                        "tag": "Châu Á",
                        "type": 1
                    },
                    {
                        "tag": "Chùa Bái Đính",
                        "type": 1
                    }
                ],
                "title": "Bức tượng Phật bằng đồng dát vàng nặng 100 tấn, lớn nhất châu Á",
                "publicationTitle": "VietNamNet",
                "url": "https://vietnamnet.vn/buc-tuong-phat-bang-dong-dat-vang-nang-100-tan-lon-nhat-chau-a-2417396.html",
                "abstractNote": "Bức tượng Phật Thích Ca Mâu Ni ở chùa Bái Đính được đúc bằng đồng dát vàng, cao 10m, nặng 100 tấn. Tượng được xác lập kỷ lục tượng Phật bằng đồng dát vàng lớn nhất châu Á.",
                "language": "vi",
                "libraryCatalog": "vietnamnet.vn",
                "date": "2025-08-07"
            }
        ]
    }
]
/** END TEST CASES **/
