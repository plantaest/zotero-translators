{
    "translatorID": "d8b2484a-135a-4ce1-8a32-ae9eeda11519",
    "label": "Người Hà Nội",
    "creator": "",
    "target": "^https?://nguoihanoi\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-06-29 06:10:21"
}

function detectWeb(doc, url) {
    const hasNewsDetail = doc.querySelector('.c-news-detail');

    if (hasNewsDetail) {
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
                const cleanedRawAuthor = rawAuthor.trim();
                const author = ZU.capitalizeTitle(cleanedRawAuthor, true);
                const creator = ZU.cleanAuthor(author, 'author', true);
                item.creators.push(creator);
            }
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Người Hà Nội';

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
        "url": "https://nguoihanoi.vn/bao-chi-cach-mang-viet-nam-ngon-co-tu-tuong-dong-luc-to-lon-gop-phan-dua-dat-nuoc-vung-buoc-vao-ky-nguyen-moi-91538.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Uỷ Viên Bộ Chính Trị",
                        "creatorType": "author"
                    },
                    {
                        "name": "Bí Thư Trung Ương Đảng",
                        "creatorType": "author"
                    },
                    {
                        "name": "Trưởng Ban Tuyên Giáo",
                        "creatorType": "author"
                    },
                    {
                        "name": "Dân Vận Trung Ương Nguyễn Trọng Nghĩa",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "báo chí cách mạng",
                        "type": 1
                    }
                ],
                "title": "Báo chí Cách mạng Việt Nam: Ngọn cờ tư tưởng, động lực to lớn góp phần đưa đất nước vững bước vào kỷ nguyên mới",
                "publicationTitle": "Người Hà Nội",
                "section": "Sự kiện & Bình luận",
                "date": "2025-06-20",
                "url": "https://nguoihanoi.vn/bao-chi-cach-mang-viet-nam-ngon-co-tu-tuong-dong-luc-to-lon-gop-phan-dua-dat-nuoc-vung-buoc-vao-ky-nguyen-moi-91538.html",
                "abstractNote": "Cách đây tròn 100 năm, vào ngày 21 tháng 6 năm 1925, tại Quảng Châu (Trung Quốc), lãnh tụ Nguyễn Ái Quốc sáng lập báo Thanh Niên - tờ báo cách mạng đầu tiên của nước ta, cơ quan ngôn luận của Hội Cách mạng Thanh niên Việt Nam. Thông qua báo Thanh Niên, lãnh tụ Nguyễn Ái Quốc đã kết hợp một cách nhuần nhuyễn giữa truyền bá chủ nghĩa Mác - Lênin với đường lối cứu nước, cứu dân theo yêu cầu mới của cách mạng Việt Nam lúc bấy giờ, từng bước thoát khỏi tình trạng mờ mịt, cùng đường của tầng lớp sỹ phu, văn thân yêu nước cuối thế kỷ XIX, đầu thế kỷ XX.",
                "language": "vi",
                "libraryCatalog": "nguoihanoi.vn",
                "shortTitle": "Báo chí Cách mạng Việt Nam"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nguoihanoi.vn/cuc-dien-anh-tim-mot-bo-phim-tham-du-oscar-lan-thu-98-91596.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Duy Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Oscar",
                        "type": 1
                    }
                ],
                "title": "Cục Điện ảnh tìm một bộ phim tham dự Oscar lần thứ 98",
                "publicationTitle": "Người Hà Nội",
                "section": "Thế giới điện ảnh",
                "date": "2025-06-25",
                "url": "https://nguoihanoi.vn/cuc-dien-anh-tim-mot-bo-phim-tham-du-oscar-lan-thu-98-91596.html",
                "abstractNote": "Cục Điện ảnh vừa có thông báo mời các cá nhân, hãng sản xuất phim gửi tác phẩm tham dự vòng tuyển chọn quốc gia để chọn một bộ phim đại diện Việt Nam tranh giải tại Giải Oscar lần thứ 98, dự kiến tổ chức tại Los Angeles (Mỹ) vào năm 2026.",
                "language": "vi",
                "libraryCatalog": "nguoihanoi.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nguoihanoi.vn/trai-viet-ly-luan-phe-binh-vhnt-50-nam-van-hoc-nghe-thuat-viet-nam-dong-hanh-cung-dan-toc-91480.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hương Giang",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Trại viết lý luận VHNT",
                        "type": 1
                    }
                ],
                "title": "Trại viết Lý luận, phê bình VHNT “50 năm Văn học Nghệ thuật Việt Nam đồng hành cùng dân tộc”",
                "publicationTitle": "Người Hà Nội",
                "section": "Lý luận - phê bình",
                "date": "2025-06-17",
                "url": "https://nguoihanoi.vn/trai-viet-ly-luan-phe-binh-vhnt-50-nam-van-hoc-nghe-thuat-viet-nam-dong-hanh-cung-dan-toc-91480.html",
                "abstractNote": "Liên hiệp các hội Văn học nghệ thuật Việt Nam tổ chức Trại viết Lý luận, phê bình VHNT “50 năm Văn học Nghệ thuật Việt Nam đồng hành cùng dân tộc” tại Thành phố Huế.",
                "language": "vi",
                "libraryCatalog": "nguoihanoi.vn"
            }
        ]
    }
]
/** END TEST CASES **/
