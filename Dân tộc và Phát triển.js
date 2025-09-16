{
    "translatorID": "62b4983e-df27-42b0-95da-028793c793de",
    "label": "Dân tộc và Phát triển",
    "creator": "",
    "target": "^https?://baodantoc\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-11 15:39:10"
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
        const rawAuthorsText = text(doc, '.block-news-content .author-name');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.url = url;

        item.publicationTitle = 'Dân tộc và Phát triển';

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
        "url": "https://baodantoc.vn/pho-thu-tuong-thuong-truc-nguyen-hoa-binh-lanh-dao-phai-nghi-sau-lam-lon-vi-dan-1757575467445.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "T.Nhân",
                        "creatorType": "author"
                    },
                    {
                        "name": "H.Trường",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Phó Thủ tướng Nguyễn Hoà Bình",
                        "type": 1
                    },
                    {
                        "tag": "Vì dân",
                        "type": 1
                    },
                    {
                        "tag": "Quảng Ngãi",
                        "type": 1
                    }
                ],
                "title": "Phó Thủ tướng Thường trực Nguyễn Hòa Bình: \"Lãnh đạo phải nghĩ sâu, làm lớn, vì dân…\"",
                "publicationTitle": "Dân tộc và Phát triển",
                "section": "Thời sự",
                "date": "2025-09-11",
                "url": "https://baodantoc.vn/pho-thu-tuong-thuong-truc-nguyen-hoa-binh-lanh-dao-phai-nghi-sau-lam-lon-vi-dan-1757575467445.htm",
                "abstractNote": "Sáng 11/9, Đại hội đại biểu Đảng bộ tỉnh Quảng Ngãi lần thứ I, nhiệm kỳ 2025 - 2030 đã chính thức khai mạc. Sự kiện có sự tham dự của Phó Thủ tướng Thường trực Chính phủ Nguyễn Hòa Bình, các đại biểu Trung ương, cùng 450 đại biểu chính thức, đại diện cho hơn 91.700 đảng viên trong toàn Đảng bộ tỉnh.",
                "language": "vi",
                "libraryCatalog": "baodantoc.vn",
                "shortTitle": "Phó Thủ tướng Thường trực Nguyễn Hòa Bình"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baodantoc.vn/nang-cao-doi-song-giam-ngheo-ben-vung-cho-dong-bao-dtts-la-nhiem-vu-trong-tam-1757583301921.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lê Hường",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "công tác dân tộc",
                        "type": 1
                    },
                    {
                        "tag": "giảm nghèo",
                        "type": 1
                    },
                    {
                        "tag": "Thứ trưởng",
                        "type": 1
                    },
                    {
                        "tag": "Thứ trưởng Hồ Văn Niên",
                        "type": 1
                    },
                    {
                        "tag": "Đắk Lắk",
                        "type": 1
                    }
                ],
                "title": "Nâng cao đời sống, giảm nghèo bền vững cho đồng bào DTTS là nhiệm vụ trọng tâm",
                "publicationTitle": "Dân tộc và Phát triển",
                "section": "Dân tộc - Tôn giáo",
                "date": "2025-09-11",
                "url": "https://baodantoc.vn/nang-cao-doi-song-giam-ngheo-ben-vung-cho-dong-bao-dtts-la-nhiem-vu-trong-tam-1757583301921.htm",
                "abstractNote": "Tiếp tục chuyến công tác thăm, nắm tình hình về thực hiện công tác dân tộc, tôn giáo sau khi thực hiện chính quyền mô hình chính quyền địa phương 2 cấp, chiều 11/9, Thứ trưởng Thường trực Bộ Dân tộc và Tôn giáo Hồ Văn Niên cùng Đoàn công tác của Bộ Dân tộc và Tôn giáo làm việc tại xã Ea Wer, tỉnh Đắk Lắk.",
                "language": "vi",
                "libraryCatalog": "baodantoc.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baodantoc.vn/sua-doi-luat-quy-hoach-do-thi-va-nong-thon-phu-hop-voi-chinh-quyen-dia-phuong-02-cap-1757558921327.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "PV",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "02 cấp",
                        "type": 1
                    },
                    {
                        "tag": "Luật Quy hoạch đô thị và nông thôn",
                        "type": 1
                    }
                ],
                "title": "Sửa đổi Luật Quy hoạch đô thị và nông thôn phù hợp với chính quyền địa phương 02 cấp",
                "publicationTitle": "Dân tộc và Phát triển",
                "section": "Thời sự",
                "date": "2025-09-11",
                "url": "https://baodantoc.vn/sua-doi-luat-quy-hoach-do-thi-va-nong-thon-phu-hop-voi-chinh-quyen-dia-phuong-02-cap-1757558921327.htm",
                "abstractNote": "Thông tin từ Bộ Xây dựng cho biết, Bộ đã đề xuất dự thảo Luật sửa đổi, bổ sung một số điều của Luật Quy hoạch đô thị và nông thôn nhằm hoàn thiện hệ thống pháp luật về quy hoạch đô thị và nông thôn để thể chế hóa phù hợp với chủ trương, đường lối của Đảng, Nhà nước về đổi mới tư duy xây dựng pháp luật, sắp xếp tổ chức bộ máy của hệ thống chính trị, thực hiện chính quyền địa phương 02 cấp.",
                "language": "vi",
                "libraryCatalog": "baodantoc.vn"
            }
        ]
    }
]
/** END TEST CASES **/
