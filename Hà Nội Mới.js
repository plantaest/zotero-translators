{
    "translatorID": "6f5f2f97-7381-458d-ab3f-79e5a3fc7e05",
    "label": "Hà Nội Mới",
    "creator": "",
    "target": "^https?://hanoimoi\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-06-28 06:03:36"
}

function detectWeb(doc, url) {
    const metaArticlePublishedTimeContent = attr(doc, 'meta[name="article:published_time"]', 'content').trim();

    if (metaArticlePublishedTimeContent) {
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
        const rawAuthorsText = doc.querySelector('.sc-longform-header-author.block-sc-author');
        if (rawAuthorsText) {
            const rawAuthors = rawAuthorsText.textContent.split(/,| - | và | and /i);
            for (const rawAuthor of rawAuthors) {
                const cleanedRawAuthor = rawAuthor
                    .trim()
                    .replace(/\(.*?\)/g, '')
                    .replace(/\btheo\b/gi, '');
                const author = ZU.capitalizeTitle(cleanedRawAuthor, true);
                const creator = ZU.cleanAuthor(author, 'author', true);
                item.creators.push(creator);
            }
        }
 
        item.publicationTitle = 'Hà Nội Mới';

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
        "url": "https://hanoimoi.vn/giu-vung-vi-tri-vai-tro-la-co-quan-ly-luan-chinh-tri-cua-dang-707184.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Diệp Trương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Tạp chí Cộng sản",
                        "type": 1
                    }
                ],
                "title": "Giữ vững vị trí, vai trò là cơ quan lý luận chính trị của Đảng",
                "publicationTitle": "Hà Nội Mới",
                "section": "Chính trị",
                "date": "2025-06-28",
                "url": "https://hanoimoi.vn/giu-vung-vi-tri-vai-tro-la-co-quan-ly-luan-chinh-tri-cua-dang-707184.html",
                "abstractNote": "Ngày 28-6, tại Hà Nội, Đảng bộ cơ quan Tạp chí Cộng sản tổ chức Đại hội nhiệm kỳ 2025-2030 với sự tham dự của 128 đảng viên của Đảng bộ.",
                "language": "vi",
                "libraryCatalog": "hanoimoi.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://hanoimoi.vn/chuyen-dong-moi-o-dan-hoa-tan-uoc-truoc-thoi-khac-quan-trong-707242.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hữu Tiệp",
                        "creatorType": "author"
                    },
                    {
                        "name": "Kim Huệ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "chính quyền hai cấp",
                        "type": 1
                    }
                ],
                "title": "Chuyển động mới ở Dân Hòa, Tân Ước trước thời khắc quan trọng",
                "publicationTitle": "Hà Nội Mới",
                "section": "Xã hội",
                "date": "2025-06-29",
                "url": "https://hanoimoi.vn/chuyen-dong-moi-o-dan-hoa-tan-uoc-truoc-thoi-khac-quan-trong-707242.html",
                "abstractNote": "Chỉ còn một ngày trước khi mô hình chính quyền địa phương hai cấp chính thức vận hành tại Hà Nội, không khí chuẩn bị tại xã Dân Hòa và Tân Ước đang diễn ra khẩn trương, sôi động. Cơ sở vật chất được hoàn thiện, cán bộ tích cực vừa phục vụ người dân vừa chuyển đổi bộ máy, sẵn sàng cho giai đoạn mới.",
                "language": "vi",
                "libraryCatalog": "hanoimoi.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://hanoimoi.vn/xa-doai-phuong-moi-vung-niem-tin-va-khat-vong-doi-moi-707258.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Ánh Dương",
                        "creatorType": "author"
                    },
                    {
                        "name": "Nam Phong",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "sắp xếp lại đơn vị hành chính",
                        "type": 1
                    },
                    {
                        "tag": "xã Đoài Phương",
                        "type": 1
                    }
                ],
                "title": "Xã Đoài Phương mới vững niềm tin và khát vọng đổi mới",
                "publicationTitle": "Hà Nội Mới",
                "section": "Chính trị",
                "date": "2025-06-29",
                "url": "https://hanoimoi.vn/xa-doai-phuong-moi-vung-niem-tin-va-khat-vong-doi-moi-707258.html",
                "abstractNote": "Xã Đoài Phương được thành lập trên cơ sở hợp nhất ba xã: Kim Sơn, Sơn Đông và phần lớn diện tích tự nhiên, dân số xã Cổ Đông, thuộc thị xã Sơn Tây. Đây là cơ hội để xã Đoài Phương mới mở rộng không gian phát triển, phát huy tiềm năng, lợi thế và nâng cao đời sống nhân dân.",
                "language": "vi",
                "libraryCatalog": "hanoimoi.vn"
            }
        ]
    }
]
/** END TEST CASES **/
