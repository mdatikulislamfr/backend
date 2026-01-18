class DatetimeConfig {
    timezone = "en-US";
    today = () => (new Date()).toLocaleDateString(this.timezone)
    time = () => (new Date()).toLocaleTimeString(this.timezone)
}
module.exports = new DatetimeConfig();