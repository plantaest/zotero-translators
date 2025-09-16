{
    "translatorID": "98a2d5f7-7b22-4b7f-a19f-e14fc693ea10",
    "label": "Tạp chí điện tử Kinh tế Chứng khoán Việt Nam",
    "creator": "",
    "target": "^https?://kinhtechungkhoan\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-11 04:32:31"
}

function detectWeb(doc, url) {
    const publishedTime = attr(doc, 'meta[name="article:published_time"]', 'content');

    if (publishedTime) {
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
        const rawAuthorsText = text(doc, '.block-sc-author');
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

        item.publicationTitle = 'Tạp chí điện tử Kinh tế Chứng khoán Việt Nam';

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
        "url": "https://kinhtechungkhoan.vn/top-10-co-phieu-bien-dong-manh-nhat-tim-diem-mua-ban-va-cat-lo-phien-chieu-11-9-1400970.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Đăng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "cổ phiếu",
                        "type": 1
                    },
                    {
                        "tag": "điểm mua. điểm bán",
                        "type": 1
                    }
                ],
                "title": "Top 10 cổ phiếu biến động mạnh nhất: Tìm điểm mua, bán và cắt lỗ phiên chiều 11/9",
                "publicationTitle": "Tạp chí điện tử Kinh tế Chứng khoán Việt Nam",
                "section": "Nhịp đập thị trường",
                "date": "2025-09-11",
                "url": "https://kinhtechungkhoan.vn/top-10-co-phieu-bien-dong-manh-nhat-tim-diem-mua-ban-va-cat-lo-phien-chieu-11-9-1400970.html",
                "abstractNote": "Dựa theo phân tích cơ bản và kỹ thuật, CTCK đã đưa ra gợi ý cụ thể về điểm mua, bán và cắt lỗ đối với các mã cổ phiếu đang tác động mạnh nhất đến chỉ số VN-Index như: VIC, VHM, LPB, VNM, HVN, VPB, VCB, CTG, TCB, BID.",
                "language": "vi",
                "libraryCatalog": "kinhtechungkhoan.vn",
                "shortTitle": "Top 10 cổ phiếu biến động mạnh nhất"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kinhtechungkhoan.vn/cong-ty-con-cua-sabeco-canh-bao-nguy-co-pha-san-neu-khong-duoc-gia-han-no-1400953.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thu Hà",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Sabeco",
                        "type": 1
                    }
                ],
                "title": "Công ty con của Sabeco cảnh báo nguy cơ phá sản nếu không được gia hạn nợ",
                "publicationTitle": "Tạp chí điện tử Kinh tế Chứng khoán Việt Nam",
                "section": "Chuyển động",
                "date": "2025-09-11",
                "url": "https://kinhtechungkhoan.vn/cong-ty-con-cua-sabeco-canh-bao-nguy-co-pha-san-neu-khong-duoc-gia-han-no-1400953.html",
                "abstractNote": "Công ty con của Sabeco cho biết, nếu đề xuất gia hạn hai khoản vay từ công ty mẹ không được thông qua, doanh nghiệp này có thể phải đối mặt nguy cơ phá sản.",
                "language": "vi",
                "libraryCatalog": "kinhtechungkhoan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kinhtechungkhoan.vn/gia-vang-nhan-hom-nay-11-9-lien-tiep-ha-nhiet-bao-hieu-dieu-gi-1400973.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Linh Đan",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Giá vàng nhẫn",
                        "type": 1
                    }
                ],
                "title": "Giá vàng nhẫn hôm nay 11/9: Liên tiếp hạ nhiệt, báo hiệu điều gì?",
                "publicationTitle": "Tạp chí điện tử Kinh tế Chứng khoán Việt Nam",
                "section": "Vàng - Tỷ giá",
                "date": "2025-09-11",
                "url": "https://kinhtechungkhoan.vn/gia-vang-nhan-hom-nay-11-9-lien-tiep-ha-nhiet-bao-hieu-dieu-gi-1400973.html",
                "abstractNote": "Giá vàng nhẫn hôm nay đồng loạt hạ nhiệt sau chuỗi ngày tăng nóng, mức giảm trải từ vài trăm nghìn đến cả triệu đồng mỗi lượng, mở ra nhiều ẩn số cho diễn biến sắp tới.",
                "language": "vi",
                "libraryCatalog": "kinhtechungkhoan.vn",
                "shortTitle": "Giá vàng nhẫn hôm nay 11/9"
            }
        ]
    }
]
/** END TEST CASES **/
