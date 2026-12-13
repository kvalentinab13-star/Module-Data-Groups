function parseQueryString(queryString) {
  if (typeof queryString !== "string") {
    throw new TypeError("queryString must be a string");
  }
  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }
  const keyValuePairs = queryString.split("&");
  
  for (const pair of keyValuePairs) {
    const [key, ...valueParts] = pair.split("=");
    const value = valueParts.join("=");
    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;
