{
    "translatorID": "1cd9a995-6a90-4ba6-8bb9-ca112263dd1d",
    "label": "Thanh Niên",
    "creator": "",
    "target": "^https?://thanhnien\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-06-22 07:46:35"
}

function detectWeb(doc, url) {
    const hasMetaArticleAuthor = !!attr(doc, 'meta[name="article:author"]', 'content');

    if (hasMetaArticleAuthor) {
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
        const rawAuthorsText = attr(doc, 'meta[name="article:author"]', 'content');
        if (rawAuthorsText) {
            const rawAuthors = rawAuthorsText.split(',');
            for (const rawAuthor of rawAuthors) {
                const author = ZU.capitalizeTitle(rawAuthor.trim(), true);
                const creator = ZU.cleanAuthor(author, 'author', true);
                item.creators.push(creator);
            }
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Thanh Niên';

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
        "url": "https://thanhnien.vn/bi-thu-tphcm-van-hanh-thu-102-phuong-xa-moi-dap-ung-mong-doi-185250612111723619.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Sỹ Đông",
                        "creatorType": "author"
                    },
                    {
                        "name": "Uyển Nhi",
                        "creatorType": "author"
                    },
                    {
                        "name": "Mỹ Diệp",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "102 phường xã mới ở TP.HCM",
                        "type": 1
                    },
                    {
                        "tag": "Bí thư TP.HCM",
                        "type": 1
                    }
                ],
                "title": "Bí thư TP.HCM: Vận hành thử 102 phường, xã mới 'đáp ứng mong đợi'",
                "publicationTitle": "Thanh Niên",
                "section": "Thời sự",
                "date": "2025-06-12",
                "url": "https://thanhnien.vn/bi-thu-tphcm-van-hanh-thu-102-phuong-xa-moi-dap-ung-mong-doi-185250612111723619.htm",
                "abstractNote": "Bí thư Thành ủy TP.HCM Nguyễn Văn Nên đánh giá công tác thử nghiệm đồng loạt 102 phường, xã mới theo mô hình chính quyền địa phương 2 cấp đáp ứng được mong đợi, có sản phẩm thực tế.",
                "language": "vi",
                "libraryCatalog": "thanhnien.vn",
                "shortTitle": "Bí thư TP.HCM"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thanhnien.vn/dau-tich-gan-100-nam-truong-dua-phu-tho-o-tphcm-tung-lon-nhat-chau-a-185250615183150775.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Ngọc Dương",
                        "creatorType": "author"
                    },
                    {
                        "name": "Uyển Nhi",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "TP.HCM",
                        "type": 1
                    },
                    {
                        "tag": "Dự án 5 tuyến đường TP.HCM",
                        "type": 1
                    },
                    {
                        "tag": "sài gòn",
                        "type": 1
                    },
                    {
                        "tag": "CLB thể thao Phú Thọ",
                        "type": 1
                    },
                    {
                        "tag": "Đua ngựa",
                        "type": 1
                    },
                    {
                        "tag": "Trường đua",
                        "type": 1
                    },
                    {
                        "tag": "thể thao",
                        "type": 1
                    },
                    {
                        "tag": "Sân bóng",
                        "type": 1
                    },
                    {
                        "tag": "Dấu tích",
                        "type": 1
                    }
                ],
                "title": "Dấu tích gần 100 năm trường đua Phú Thọ ở TP.HCM từng lớn nhất châu Á",
                "publicationTitle": "Thanh Niên",
                "section": "Thời sự",
                "date": "2025-06-21",
                "url": "https://thanhnien.vn/dau-tich-gan-100-nam-truong-dua-phu-tho-o-tphcm-tung-lon-nhat-chau-a-185250615183150775.htm",
                "abstractNote": "Từng là sân đua ngựa lớn nhất châu Á, trường đua Phú Thọ ở TP.HCM sẽ được mở 5 tuyến đường, quy hoạch lại thành công viên, trường học và trung tâm văn hóa.",
                "language": "vi",
                "libraryCatalog": "thanhnien.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thanhnien.vn/ten-phuong-xa-moi-sap-nhap-o-tphcm-phuong-gia-dinh-ten-song-day-sau-50-nam-185250602122648061.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Uyển Nhi",
                        "creatorType": "author"
                    },
                    {
                        "name": "Thái Thanh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "phường gia định",
                        "type": 1
                    },
                    {
                        "tag": "sáp nhập phường ở tp.hcm",
                        "type": 1
                    },
                    {
                        "tag": "sáp nhập phường",
                        "type": 1
                    },
                    {
                        "tag": "phường mới",
                        "type": 1
                    },
                    {
                        "tag": "tên phường mới TP.HCM",
                        "type": 1
                    },
                    {
                        "tag": "quận Bình Thạnh",
                        "type": 1
                    },
                    {
                        "tag": "tên phường mới ở quận Bình Thạnh",
                        "type": 1
                    },
                    {
                        "tag": "lịch sử tỉnh gia định",
                        "type": 1
                    },
                    {
                        "tag": "Gia Định xưa",
                        "type": 1
                    },
                    {
                        "tag": "chợ bà chiểu",
                        "type": 1
                    }
                ],
                "title": "Tên phường xã mới sáp nhập ở TP.HCM: Phường Gia Định, tên 'sống dậy' sau 50 năm",
                "publicationTitle": "Thanh Niên",
                "section": "Thời sự",
                "date": "2025-06-07",
                "url": "https://thanhnien.vn/ten-phuong-xa-moi-sap-nhap-o-tphcm-phuong-gia-dinh-ten-song-day-sau-50-nam-185250602122648061.htm",
                "abstractNote": "Sau sáp nhập phường ở TP.HCM, tên gọi Gia Định bất ngờ trở lại trên bản đồ hành chính sau nửa thế kỷ.",
                "language": "vi",
                "libraryCatalog": "thanhnien.vn",
                "shortTitle": "Tên phường xã mới sáp nhập ở TP.HCM"
            }
        ]
    }
]
/** END TEST CASES **/
