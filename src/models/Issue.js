function Product(issueId,assigneeId,createdOn,lastUpdated,projectId,description,summary,priority,status,issueType,createdBy,sprint,storyPoint,tags){    

    return {
        issueId,
        assigneeId,
        createdOn,
        lastUpdated,
        projectId,
        description,
        summary,
        priority,
        status,
        issueType,
        createdBy,
        sprint,
        storyPoint,
        tags
    }
}

export default Product;