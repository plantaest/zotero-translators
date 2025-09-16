{
    "translatorID": "9e20dc60-9a2e-4478-8023-996c4c481ade",
    "label": "VietnamPlus",
    "creator": "",
    "target": "^https?://(www\\.)?vietnamplus\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-23 03:17:19"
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
        const rawAuthorsText = text(doc, '.article__meta .author.cms-author').trim();
        const rawAuthors = rawAuthorsText.split(/\s*[;,–-]\s*/);
        for (const rawAuthor of rawAuthors) {
            const author = rawAuthor;
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        item.publicationTitle = 'VietnamPlus';

        item.date = ZU.strToISO(item.date);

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
        "url": "https://www.vietnamplus.vn/quang-tri-som-khac-phuc-tinh-trang-mat-can-doi-trong-bo-tri-can-bo-cap-xa-post1056745.vnp",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tá Chuyên",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Quảng Trị",
                        "type": 1
                    },
                    {
                        "tag": "Chính quyền địa phương 2 cấp",
                        "type": 1
                    },
                    {
                        "tag": "Công tác cán bộ",
                        "type": 1
                    },
                    {
                        "tag": "công chức cấp xã",
                        "type": 1
                    }
                ],
                "title": "Quảng Trị: Sớm khắc phục tình trạng mất cân đối trong bố trí cán bộ cấp xã",
                "publicationTitle": "VietnamPlus",
                "section": "Xã hội",
                "date": "2025-08-20",
                "url": "https://www.vietnamplus.vn/quang-tri-som-khac-phuc-tinh-trang-mat-can-doi-trong-bo-tri-can-bo-cap-xa-post1056745.vnp",
                "abstractNote": "Sau thời gian vận hành chính quyền 2 cấp còn nhiều lúng túng, tỉnh Quảng Trị lên kế hoạch điều chỉnh nhân sự theo chuyên môn, tăng cường đào tạo và phân cấp để nâng cao chất lượng phục vụ nhân dân.",
                "language": "vi",
                "libraryCatalog": "www.vietnamplus.vn",
                "shortTitle": "Quảng Trị"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.vietnamplus.vn/lam-dong-dam-bao-cho-hoc-cho-gan-1200-tre-theo-cha-me-den-da-lat-lam-viec-post1055408.vnp",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Dũng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Đà Lạt",
                        "type": 1
                    },
                    {
                        "tag": "học sinh",
                        "type": 1
                    },
                    {
                        "tag": "bố trí lớp học",
                        "type": 1
                    },
                    {
                        "tag": "sáp nhập tỉnh",
                        "type": 1
                    }
                ],
                "title": "Lâm Đồng: Đảm bảo chỗ học cho gần 1.200 trẻ theo cha, mẹ đến Đà Lạt làm việc",
                "publicationTitle": "VietnamPlus",
                "section": "Xã hội",
                "date": "2025-08-13",
                "url": "https://www.vietnamplus.vn/lam-dong-dam-bao-cho-hoc-cho-gan-1200-tre-theo-cha-me-den-da-lat-lam-viec-post1055408.vnp",
                "abstractNote": "Lâm Đồng bố trí chỗ học cho 1.197 trẻ theo cha mẹ đến Đà Lạt làm việc, đảm bảo quyền học tập gần nơi công tác và sinh sống của phụ huynh.",
                "language": "vi",
                "libraryCatalog": "www.vietnamplus.vn",
                "shortTitle": "Lâm Đồng"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.vietnamplus.vn/bo-may-thong-suot-thuc-hien-song-song-hai-nhiem-vu-quan-trong-post1055448.vnp",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hữu Duyên",
                        "creatorType": "author"
                    },
                    {
                        "name": "Huỳnh Sơn",
                        "creatorType": "author"
                    },
                    {
                        "name": "Huyền Trang",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Trung tâm phục vụ hành chính công",
                        "type": 1
                    },
                    {
                        "tag": "Chính quyền địa phương hai cấp",
                        "type": 1
                    },
                    {
                        "tag": "Hành chính công",
                        "type": 1
                    }
                ],
                "title": "Bộ máy thông suốt, thực hiện song song hai nhiệm vụ quan trọng",
                "publicationTitle": "VietnamPlus",
                "section": "Xã hội,Chính trị",
                "date": "2025-08-13",
                "url": "https://www.vietnamplus.vn/bo-may-thong-suot-thuc-hien-song-song-hai-nhiem-vu-quan-trong-post1055448.vnp",
                "abstractNote": "Ngay từ khi chính quyền mới đi vào hoạt động, bộ máy chính quyền của 168 xã, phường, đặc khu của Thành phố Hồ Chí Minh đã hành động quyết liệt, thực hiện song song hai nhiệm vụ quan trọng cùng lúc.",
                "language": "vi",
                "libraryCatalog": "www.vietnamplus.vn"
            }
        ]
    }
]
/** END TEST CASES **/
