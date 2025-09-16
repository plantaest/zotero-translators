{
    "translatorID": "656dca26-edf4-48ab-9b02-bd3f9b87b459",
    "label": "Đại Đoàn Kết",
    "creator": "",
    "target": "^https?://daidoanket\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-07-05 11:01:50"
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
            const rawAuthors = rawAuthorsText.textContent.trim()
                .split(/,| - |–| và | and /i);
            for (const rawAuthor of rawAuthors) {
                const cleanedRawAuthor = rawAuthor
                    .replace(/\(.*?\)/g, '')
                    .replace(/\btheo\b/gi, '')
                    .trim();
                const author = ZU.capitalizeTitle(cleanedRawAuthor, true);
                const creator = ZU.cleanAuthor(author, 'author', true);
                item.creators.push(creator);
            }
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Đại Đoàn Kết';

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
        "url": "https://daidoanket.vn/quang-ngai-cho-thue-37-ha-dat-mo-rong-nha-may-loc-dau-dung-quat-10309624.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tấn Thành",
                        "creatorType": "author"
                    },
                    {
                        "name": "Chí Đại",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "cho thuê",
                        "type": 1
                    }
                ],
                "title": "Quảng Ngãi: Cho thuê 37 ha đất mở rộng nhà máy Lọc dầu Dung Quất",
                "publicationTitle": "Đại Đoàn Kết",
                "section": "Kinh tế",
                "date": "2025-07-05",
                "url": "https://daidoanket.vn/quang-ngai-cho-thue-37-ha-dat-mo-rong-nha-may-loc-dau-dung-quat-10309624.html",
                "abstractNote": "UBND tỉnh Quảng Ngãi đã có quyết định cho Công ty Cổ phần Lọc hóa dầu Bình Sơn (BSR) thuê 37 ha đất để thực hiện Dự án nâng cấp mở rộng nhà máy Lọc dầu Dung Quất (dự án điều chỉnh).",
                "language": "vi",
                "libraryCatalog": "daidoanket.vn",
                "shortTitle": "Quảng Ngãi"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://daidoanket.vn/day-manh-chuoi-cung-ung-logistics-10309605.html",
        "items": [
            {
               "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nam Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "logistics",
                        "type": 1
                    }
                ],
                "title": "Đẩy mạnh chuỗi cung ứng logistics",
                "publicationTitle": "Đại Đoàn Kết",
                "section": "Kinh tế",
                "date": "2025-07-05",
                "url": "https://daidoanket.vn/day-manh-chuoi-cung-ung-logistics-10309605.html",
                "abstractNote": "Giới chuyên gia kinh tế nhận định, với đà tăng trưởng và nền tảng vĩ mô ổn định, hiện Việt Nam không chỉ nổi lên như một trung tâm logistics, mà còn trở thành một điểm đến, một đầu mối chiến lược về chuỗi cung ứng của khu vực Đông Nam Á.",
                "language": "vi",
                "libraryCatalog": "daidoanket.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://daidoanket.vn/cuoc-cach-mang-ve-sap-xep-tinh-gon-bo-may-hanh-chinh-thoi-co-de-doanh-nghiep-doi-moi-but-pha-10309540.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Cựu Chiến Binh Hồ Huy",
                        "creatorType": "author"
                    },
                    {
                        "name": "Chủ Tịch Tập Đoàn Mai Linh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "cách mạng",
                        "type": 1
                    }
                ],
                "title": "Cuộc cách mạng về sắp xếp, tinh gọn bộ máy hành chính: Thời cơ để doanh nghiệp đổi mới, bứt phá",
                "publicationTitle": "Đại Đoàn Kết",
                "section": "Kinh tế",
                "date": "2025-07-04",
                "url": "https://daidoanket.vn/cuoc-cach-mang-ve-sap-xep-tinh-gon-bo-may-hanh-chinh-thoi-co-de-doanh-nghiep-doi-moi-but-pha-10309540.html",
                "abstractNote": "Việc tổ chức lại địa giới hành chính, sáp nhập cấp tỉnh, cấp xã và vận hành mô hình chính quyền địa phương hai cấp (bỏ cấp huyện) là yêu cầu khách quan của sự nghiệp phát triển đất nước trong giai đoạn mới.",
                "language": "vi",
                "libraryCatalog": "daidoanket.vn",
                "shortTitle": "Cuộc cách mạng về sắp xếp, tinh gọn bộ máy hành chính"
            }
        ]
    }
]
/** END TEST CASES **/
