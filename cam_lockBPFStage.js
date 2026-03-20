function lockBPFStage(executionContext) {

    var formContext = executionContext.getFormContext();

    formContext.data.process.addOnPreStageChange(function (e) {
        e.getEventArgs().preventDefault();

        Xrm.Navigation.openAlertDialog({
            text: "Stage change is locked.",
            title: "Access Denied"
        });
    });

}