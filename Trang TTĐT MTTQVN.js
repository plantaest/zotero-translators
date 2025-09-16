{
    "translatorID": "e8c3a824-8faa-486c-ba92-e02fb939ec16",
    "label": "Trang Thông tin điện tử Mặt trận Tổ quốc Việt Nam",
    "creator": "",
    "target": "^https?://mattran\\.org\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-10 08:47:24"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('.article__header');

    if (hasArticleRelatedNode) {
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
        const rawAuthorsText = text('.author > a');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.title = text(doc, '.article__header h1');

        item.date = ZU.strToISO(attr(doc, 'meta[property="article:published_time"]', 'content'));

        item.language = 'vi';

        item.publicationTitle = 'Trang Thông tin điện tử Mặt trận Tổ quốc Việt Nam';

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
        "url": "https://mattran.org.vn/tin-tuc/nghi-quyet-phien-hop-chinh-phu-thuong-ky-thang-82025-65477.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Báo Chính phủ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chính phủ",
                        "type": 1
                    },
                    {
                        "tag": "Nghị quyết số 273/NQ-CP",
                        "type": 1
                    },
                    {
                        "tag": "phiên họp Chính phủ thường kỳ",
                        "type": 1
                    },
                    {
                        "tag": "Hà Nội",
                        "type": 1
                    }
                ],
                "url": "http://mattran.org.vn/tin-tuc/nghi-quyet-phien-hop-chinh-phu-thuong-ky-thang-82025-65477.html",
                "title": "Nghị quyết Phiên họp Chính phủ thường kỳ tháng 8/2025",
                "abstractNote": "(Mặt trận) - Chính phủ ban hành Nghị quyết số 273/NQ-CP ngày 9/9/2025 phiên họp Chính phủ thường kỳ tháng 8 năm 2025.",
                "libraryCatalog": "mattran.org.vn",
                "date": "2025-09-10",
                "language": "vi",
                "publicationTitle": "Trang Thông tin điện tử Mặt trận Tổ quốc Việt Nam"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://mattran.org.vn/chuong-trinh-phoi-hop/quy-dinh-so-361qdtw-quy-dinh-chuc-nang-nhiem-vu-moi-quan-he-cong-tac-cua-dang-bo-chi-bo-co-so-cac-co-quan-dang-truc-thuoc-dang-uy-xa-phuong-dac-khu-65472.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Cổng TTĐT Đảng Cộng sản Việt Nam",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Quy định số 361-QĐ/TW",
                        "type": 1
                    }
                ],
                "url": "http://mattran.org.vn/chuong-trinh-phoi-hop/quy-dinh-so-361qdtw-quy-dinh-chuc-nang-nhiem-vu-moi-quan-he-cong-tac-cua-dang-bo-chi-bo-co-so-cac-co-quan-dang-truc-thuoc-dang-uy-xa-phuong-dac-khu-65472.html",
                "title": "Quy định số 361-QĐ/TW: Quy định chức năng, nhiệm vụ, mối quan hệ công tác của đảng bộ, chi bộ cơ sở các cơ quan đảng trực thuộc đảng uỷ xã, phường, đặc khu",
                "abstractNote": "(Mặt trận) - Thay mặt Ban Bí thư, đồng chí Trần Cẩm Tú, Ủy viên Bộ Chính trị, Thường trực Ban Bí thư vừa kí Quy định số 361-QĐ/TW ngày 30/8/2025 Quy định chức năng, nhiệm vụ, mối quan hệ công tác của đảng bộ, chi bộ cơ sở các cơ quan đảng trực thuộc đảng uỷ xã, phường, đặc khu.",
                "libraryCatalog": "mattran.org.vn",
                "date": "2025-09-10",
                "language": "vi",
                "publicationTitle": "Trang Thông tin điện tử Mặt trận Tổ quốc Việt Nam",
                "shortTitle": "Quy định số 361-QĐ/TW"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://mattran.org.vn/hoat-dong/pho-chu-tich-tong-thu-ky-nguyen-thi-thu-ha-tham-khong-gian-trien-lam-kien-tao-phat-trien-65457.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hương Diệp",
                        "creatorType": "author"
                    },
                    {
                        "name": "Minh Hiển",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Phó Chủ tịch - Tổng Thư ký Nguyễn Thị Thu Hà",
                        "type": 1
                    },
                    {
                        "tag": "triển lãm 'Kiến tạo",
                        "type": 1
                    },
                    {
                        "tag": "phát triển'",
                        "type": 1
                    }
                ],
                "url": "http://mattran.org.vn/hoat-dong/pho-chu-tich-tong-thu-ky-nguyen-thi-thu-ha-tham-khong-gian-trien-lam-kien-tao-phat-trien-65457.html",
                "title": "Phó Chủ tịch - Tổng Thư ký Nguyễn Thị Thu Hà thăm không gian triển lãm 'Kiến tạo, phát triển'",
                "abstractNote": "(Mặt trận) - Chiều 9/9, Ủy viên Trung ương Đảng, Phó Chủ tịch - Tổng Thư ký Uỷ ban Trung ương MTTQ Việt Nam Nguyễn Thị Thu Hà đã tới thăm không gian trưng bày chủ đề \"Kiến tạo, phát triển\" của MTTQ Việt Nam tại Triển lãm Thành tựu đất nước “80 năm Hành trình Độc lập-Tự do-Hạnh phúc” nhân kỷ niệm 80 năm Quốc khánh 2/9.",
                "libraryCatalog": "mattran.org.vn",
                "date": "2025-09-09",
                "language": "vi",
                "publicationTitle": "Trang Thông tin điện tử Mặt trận Tổ quốc Việt Nam"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://mattran.org.vn/tin-tuc/chu-tich-nuoc-bien-suc-manh-tiem-tang-cua-nhan-dan-thanh-suc-manh-hien-thuc-lam-nen-moi-thang-loi-cua-cach-mang-65152.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hương Diệp",
                        "creatorType": "author"
                    },
                    {
                        "name": "Quang Vinh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Minh Hiển",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chủ tịch nước Lương Cường",
                        "type": 1
                    },
                    {
                        "tag": "gặp mặt",
                        "type": 1
                    }
                ],
                "url": "http://mattran.org.vn/tin-tuc/chu-tich-nuoc-bien-suc-manh-tiem-tang-cua-nhan-dan-thanh-suc-manh-hien-thuc-lam-nen-moi-thang-loi-cua-cach-mang-65150.html",
                "title": "Chủ tịch nước: Biến sức mạnh tiềm tàng của nhân dân thành sức mạnh hiện thực, làm nên mọi thắng lợi của cách mạng",
                "abstractNote": "(Mặt trận) - Sáng 24/8, tại Trung tâm Hội nghị Quốc tế, Uỷ ban Trung ương Mặt trận Tổ quốc Việt Nam tổ chức hội nghị gặp mặt của lãnh đạo Đảng, Nhà nước với đại biểu tiêu biểu đại diện các tầng lớp nhân dân cả nước nhân kỷ niệm 80 năm Cách mạng tháng Tám và Quốc khánh nước Cộng hoà Xã hội chủ nghĩa Việt Nam (2/9/1945 – 2/9/2025).",
                "libraryCatalog": "mattran.org.vn",
                "date": "2025-08-24",
                "language": "vi",
                "publicationTitle": "Trang Thông tin điện tử Mặt trận Tổ quốc Việt Nam",
                "shortTitle": "Chủ tịch nước"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://mattran.org.vn/giam-sat-phan-bien-xa-hoi/nghi-quyet-giam-sat-chuyen-de-ve-viec-thuc-hien-chinh-sach-phap-luat-ve-phat-trien-va-su-dung-nguon-nhan-luc-dap-ung-yeu-cau-phat-trien-kinh-te-xa-hoi-nhat-la-nguon-nhan-luc-chat-luong-cao-65436.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Nghị quyết số 1796/NQ-UBTVQH",
                        "type": 1
                    },
                    {
                        "tag": "giám sát",
                        "type": 1
                    }
                ],
                "url": "http://mattran.org.vn/giam-sat-phan-bien-xa-hoi/nghi-quyet-giam-sat-chuyen-de-ve-viec-thuc-hien-chinh-sach-phap-luat-ve-phat-trien-va-su-dung-nguon-nhan-luc-dap-ung-yeu-cau-phat-trien-kinh-te-xa-hoi-nhat-la-nguon-nhan-luc-chat-luong-cao-65436.html",
                "title": "NGHỊ QUYẾT Giám sát chuyên đề về việc thực hiện chính sách, pháp luật về phát triển và sử dụng nguồn nhân lực đáp ứng yêu cầu phát triển kinh tế - xã hội, nhất là nguồn nhân lực chất lượng cao",
                "abstractNote": "(Mặt trận) - Thay mặt Uỷ ban Thường vụ Quốc hội, Chủ tịch Quốc hội Trần Thanh Mẫn ký ban hành Nghị quyết số 1796/NQ-UBTVQH giám sát chuyên đề về việc thực hiện chính sách, pháp luật về phát triển và sử dụng nguồn nhân lực đáp ứng yêu cầu phát triển kinh tế - xã hội, nhất là nguồn nhân lực chất lượng cao. Trang Thông tin điện tử MTTQ Việt Nam trân trọng giới thiệu nội dung Nghị quyết quan trọng này:",
                "libraryCatalog": "mattran.org.vn",
                "date": "2025-09-08",
                "language": "vi",
                "publicationTitle": "Trang Thông tin điện tử Mặt trận Tổ quốc Việt Nam"
            }
        ]
    }
]
/** END TEST CASES **/
