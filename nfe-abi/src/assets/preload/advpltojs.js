(codeType, content) => {
    console.log('ADVPLTOJS codeType',codeType);
    console.log('ADVPLTOJS content',content);
    this.twebchannel.eventTarget.send(codeType, content)
}