import fs from "fs";

 const loggerMiddleware = (req, res, next) => {
  if (req.originalUrl.startsWith('/api/user')) {
    const timestamp = new Date().toString();
    const logData = `${timestamp} \nreq URL: ${req.originalUrl} \nreqBody: ${JSON.stringify(req.body)}\n\n`;
    fs.appendFile('log.txt', logData, (err) => {
      if (err) console.error(err);
    });
  }
  next();
};

export default loggerMiddleware;