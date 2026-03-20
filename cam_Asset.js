var CONFIG = {
    assetTypeAttributeName: "cam_assettype",
    assetLookupControlName: "cr638_asset",
    assetsEntityLogicalName: "cr638_assets",
    assetTypeLookupAttrOnAssets: "cam_category"
};

function filterAssetsByCategory(executionContext) {
    var formContext = executionContext.getFormContext();
    console.log("onFormLoad: START");

    var assetTypeAttr = formContext.getAttribute(CONFIG.assetTypeAttributeName);
    if (!assetTypeAttr) {
        console.error("onFormLoad: Attribute NOT FOUND ->", CONFIG.assetTypeAttributeName);
    } else {
        assetTypeAttr.removeOnChange(filterAssetsByCategory);
        assetTypeAttr.addOnChange(filterAssetsByCategory);
        console.log("onFormLoad: Bound OnChange to", CONFIG.assetTypeAttributeName);
    }

    filterAssetsByCategory(executionContext);
    console.log("onFormLoad: END");
}

function filterAssetsByCategory(executionContext) {

    var formContext = executionContext.getFormContext();

    var assetTypeAttr = formContext.getAttribute(CONFIG.assetTypeAttributeName);
    var assetLookupCtrl = formContext.getControl(CONFIG.assetLookupControlName);

    if (!assetLookupCtrl || !assetTypeAttr) return;

    assetLookupCtrl.removePreSearch(applyPreSearchFilter);
    assetLookupCtrl.addPreSearch(applyPreSearchFilter);

    function applyPreSearchFilter() {

        var val = assetTypeAttr.getValue();

        if (!val || val.length === 0) return;

        var typeId = val[0].id.replace(/[{}]/g, "");

        var fetchFilter =
            '<filter type="and">' +
            '<condition attribute="' + CONFIG.assetTypeLookupAttrOnAssets + '" operator="eq" value="' + typeId + '" />' +
            '</filter>';

        assetLookupCtrl.addCustomFilter(fetchFilter, CONFIG.assetsEntityLogicalName);
    }
}