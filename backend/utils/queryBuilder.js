const buildQuery = (query) => {
  const filter = { isDeleted: false };

  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: "i" } },
      { content: { $regex: query.search, $options: "i" } },
    ];
  }

  if (query.tag) {
    filter.tags = query.tag;
  }

  if (query.category) {
    filter.category = query.category;
  }

  if (query.archived === "true") {
    filter.isArchived = true;
  }

  return filter;
};

module.exports = buildQuery;