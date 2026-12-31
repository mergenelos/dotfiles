"use strict";var Gt=Object.create;var Ie=Object.defineProperty;var Ht=Object.getOwnPropertyDescriptor;var Qt=Object.getOwnPropertyNames;var $t=Object.getPrototypeOf,Wt=Object.prototype.hasOwnProperty;var Kt=(e,i)=>{for(var t in i)Ie(e,t,{get:i[t],enumerable:!0})},Ke=(e,i,t,r)=>{if(i&&typeof i=="object"||typeof i=="function")for(let n of Qt(i))!Wt.call(e,n)&&n!==t&&Ie(e,n,{get:()=>i[n],enumerable:!(r=Ht(i,n))||r.enumerable});return e};var Ye=(e,i,t)=>(t=e!=null?Gt($t(e)):{},Ke(i||!e||!e.__esModule?Ie(t,"default",{value:e,enumerable:!0}):t,e)),Yt=e=>Ke(Ie({},"__esModule",{value:!0}),e);var vr={};Kt(vr,{PullRequestForm:()=>kt,default:()=>Ur});module.exports=Yt(vr);var I=require("@raycast/api"),F=require("@raycast/utils"),K=require("react");var rt=require("@octokit/rest"),nt=require("@raycast/api"),ot=require("@raycast/utils"),it=require("graphql-request");var l=Ye(require("graphql-tag")),ie=l.default`
  fragment ShortRepositoryFields on Repository {
    id
    defaultBranchRef {
      target {
        oid
      }
    }
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    mergeCommitAllowed
    squashMergeAllowed
    rebaseMergeAllowed
    autoMergeAllowed
  }
`,Xt=l.default`
  fragment DiscussionFields on Discussion {
    id
    title
    bodyText
    publishedAt
    repository {
      ...ShortRepositoryFields
    }
    url
    upvoteCount
    category {
      name
      emoji
      emojiHTML
    }
    comments {
      totalCount
    }
    answer {
      bodyText
    }
    author {
      login
      avatarUrl
    }
  }
  ${ie}
`,j=l.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,se=l.default`
  fragment AuthorFields on Actor {
    ... on Bot {
      id
      login
      avatarUrl(size: 64)
    }
    ... on User {
      ...UserFields
    }
    ... on Mannequin {
      id
      login
      avatarUrl(size: 64)
    }
    ... on Organization {
      id
      login
      name
      avatarUrl(size: 64)
    }
    ... on EnterpriseUserAccount {
      id
      login
      name
      avatarUrl(size: 64)
    }
  }
  ${j}
`,ue=l.default`
  fragment IssueFields on Issue {
    id
    url
    title
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            id
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    comments(first: 0) {
      totalCount
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
  }
  ${se}
  ${ie}
  ${j}
`,Zt=l.default`
  fragment IssueDetailFields on Issue {
    id
    url
    title
    body
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
        isDefault
      }
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 25) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${se}
  ${ie}
  ${j}
`,Xe=l.default`
  fragment IssueMentionFields on Issue {
    number
    title
    closed
    stateReason
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,Ze=l.default`
  fragment PullRequestMentionFields on PullRequest {
    number
    title
    closed
    merged
    isDraft
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,Je=l.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Jt=l.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,et=l.default`
  fragment ProjectFields on ProjectV2 {
    id
    title
    public
    number
    readme
    closed
    shortDescription
    url
    createdAt
    creator {
      ...AuthorFields
    }
    updatedAt
    views(first: 50) {
      totalCount
      nodes {
        ...ProjectViewerFields
      }
    }
    viewerCanClose
    viewerCanUpdate
    viewerCanReopen
  }
  ${se}
  ${Jt}
`,he=l.default`
  fragment PullRequestFields on PullRequest {
    id
    title
    permalink
    merged
    number
    isDraft
    closed
    updatedAt
    mergeable
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    headRefName
    headRef {
      name
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 0) {
      totalCount
    }
    latestOpinionatedReviews(first: 20) {
      nodes {
        state
        author {
          __typename
          login
        }
      }
    }
    latestReviews(first: 20) {
      nodes {
        state
        author {
          __typename
          login
        }
      }
    }
    reviewThreads(first: 100) {
      totalCount
      nodes {
        comments(first: 0) {
          totalCount
        }
      }
    }
    reviews(first: 100) {
      totalCount
      nodes {
        bodyText
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
  }
  ${ie}
  ${se}
  ${j}
`,ea=l.default`
  fragment PullRequestDetailsFields on PullRequest {
    id
    title
    body
    permalink
    merged
    number
    isDraft
    closed
    createdAt
    updatedAt
    additions
    deletions
    mergeable
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    baseRefName
    baseRef {
      name
    }
    headRefName
    headRef {
      name
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
      }
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 50) {
      totalCount
      nodes {
        requestedReviewer {
          ... on Team {
            id
            teamName: name
            teamAvatarURL: avatarUrl(size: 64)
          }
          ... on User {
            id
            githubUsername: login
            userName: name
            userAvatarURL: avatarUrl(size: 64)
          }
          ... on Mannequin {
            id
            githubUsername: login
            userAvatarURL: avatarUrl(size: 64)
          }
        }
      }
    }
    latestOpinionatedReviews(first: 50) {
      nodes {
        state
        author {
          __typename
          ...AuthorFields
        }
      }
    }
    latestReviews(first: 50) {
      nodes {
        state
        author {
          __typename
          ...AuthorFields
        }
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 20) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${ie}
  ${se}
  ${j}
`,ta=l.default`
  fragment PullRequestCommitFields on PullRequest {
    commits(last: $numberOfItems, before: $before) {
      totalCount
      nodes {
        commit {
          id
          authoredDate
          message
          oid
          abbreviatedOid
          author {
            avatarUrl(size: 64)
            name
          }
          statusCheckRollup {
            state
          }
          url
          treeUrl
        }
      }
      pageInfo {
        hasPreviousPage
        startCursor
      }
    }
  }
`,tt=l.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,Te=l.default`
  fragment ExtendedRepositoryFields on Repository {
    id
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    updatedAt
    pushedAt
    stargazerCount
    isArchived
    isFork
    isPrivate
    viewerHasStarred
    primaryLanguage {
      id
      name
      color
    }
  }
`,aa=l.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,ra=l.default`
  mutation createLinkedBranch($input: CreateLinkedBranchInput!) {
    createLinkedBranch(input: $input) {
      clientMutationId
      linkedBranch {
        ref {
          id
          name
        }
      }
    }
  }
`,na=l.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,oa=l.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,ia=l.default`
  query searchDiscussions($query: String!, $numberOfItems: Int!, $after: String) {
    searchDiscussions: search(query: $query, type: DISCUSSION, first: $numberOfItems, after: $after) {
      nodes {
        ...DiscussionFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Xt}
`,sa=l.default`
  query getGitHubDiscussionNumber($filter: String!) {
    search(query: $filter, type: DISCUSSION, first: 1) {
      nodes {
        ... on Discussion {
          number
          url
        }
      }
    }
  }
`,ua=l.default`
  query repositoryCollaboratorsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      issue(number: $issueNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${j}
`,pa=l.default`
  query repositoryProjectsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      issue(number: $issueNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,la=l.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Zt}
`,ya=l.default`
  query searchIssues($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      nodes {
        ...IssueFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${ue}
`,ca=l.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${ue}
`,da=l.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Sa=l.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,ba=l.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Ia=l.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ga=l.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Ma=l.default`
  mutation createIssue(
    $repositoryId: ID!
    $title: String!
    $body: String!
    $assigneeIds: [ID!]!
    $labelIds: [ID!]!
    $milestoneId: ID
    $issueTypeId: ID
  ) {
    createIssue(
      input: {
        repositoryId: $repositoryId
        title: $title
        body: $body
        assigneeIds: $assigneeIds
        labelIds: $labelIds
        milestoneId: $milestoneId
        issueTypeId: $issueTypeId
      }
    ) {
      issue {
        ...IssueFields
      }
    }
  }
  ${ue}
`,ma=l.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Xe}
`,Ra=l.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Ze}
`,Aa=l.default`
  query issueOrPullRequestMention($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        __typename
        ... on Issue {
          ...IssueMentionFields
        }
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Xe}
  ${Ze}
`,Pa=l.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Je}
`,Ea=l.default`
  query viewerRepositoryMentions($numberOfItems: Int!) {
    viewer {
      repositories(
        first: $numberOfItems
        orderBy: { field: PUSHED_AT, direction: DESC }
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Je}
`,Ca=l.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Da=l.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${et}
`,fa=l.default`
  query searchPullRequests($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      edges {
        node {
          ...PullRequestFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${he}
`,_a=l.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${ea}
`,xa=l.default`
  query repositoryCollaboratorsForPullRequests(
    $owner: String!
    $name: String!
    $pullRequestNumber: Int!
    $searchQuery: String
  ) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25, query: $searchQuery) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      pullRequest(number: $pullRequestNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${j}
`,Ua=l.default`
  query repositoryProjectsForPullRequests($owner: String!, $name: String!, $pullRequestNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      pullRequest(number: $pullRequestNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,va=l.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${ta}
`,ha=l.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ta=l.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,wa=l.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Oa=l.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Ba=l.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,qa=l.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,La=l.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Va=l.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Na=l.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Fa=l.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ja=l.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,ka=l.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,za=l.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ga=l.default`
  mutation createPullRequest(
    $repositoryId: ID!
    $into: String!
    $from: String!
    $title: String!
    $body: String!
    $isDraft: Boolean!
  ) {
    createPullRequest(
      input: {
        repositoryId: $repositoryId
        baseRefName: $into
        headRefName: $from
        title: $title
        body: $body
        draft: $isDraft
      }
    ) {
      pullRequest {
        id
      }
    }
  }
`,Ha=l.default`
  mutation initPullRequest(
    $pullRequestId: ID!
    $reviewersIds: [ID!]!
    $assigneeIds: [ID!]!
    $labelsIds: [ID!]!
    $milestoneId: ID
  ) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: $reviewersIds }) {
      pullRequest {
        id
        reviewRequests {
          totalCount
        }
      }
    }
    updatePullRequest(
      input: {
        pullRequestId: $pullRequestId
        assigneeIds: $assigneeIds
        labelIds: $labelsIds
        milestoneId: $milestoneId
      }
    ) {
      pullRequest {
        ...PullRequestFields
      }
    }
  }
  ${he}
`,Qa=l.default`
  query searchRepositories($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, first: $numberOfItems, after: $after, type: REPOSITORY) {
      nodes {
        ...ExtendedRepositoryFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Te}
`,$a=l.default`
  query myLatestRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: RepositoryOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      repositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  ${Te}
`,Wa=l.default`
  query milestonesForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      milestones(first: 25, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
    }
  }
`,Ka=l.default`
  query commentsForPullRequest($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        comments(first: 100) {
          nodes {
            author {
              login
            }
            body
          }
        }
      }
    }
  }
`,Ya=l.default`
  query dataForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      mergeCommitAllowed
      squashMergeAllowed
      rebaseMergeAllowed
      autoMergeAllowed
      defaultBranchRef {
        id
        name
        target {
          ...CommitFields
        }
      }
      issueTypes(orderBy: { direction: ASC, field: NAME }, first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isEnabled
        }
      }
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50) {
        totalCount
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
      collaborators(first: 50) {
        totalCount
        nodes {
          ...UserFields
        }
      }
      labels(first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isDefault
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          id
          title
        }
      }
      milestones(first: 50, states: OPEN, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
        }
      }
      owner {
        __typename
        ... on Organization {
          projectsV2(first: 50) {
            totalCount
            nodes {
              id
              title
            }
          }
        }
      }
      pullRequestTemplates {
        body
      }
      issueTemplates {
        name
        about
        title
        body
      }
    }
  }
  ${tt}
  ${j}
`,Xa=l.default`
  query searchRepositoryBranches($owner: String!, $name: String!, $query: String!) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50, query: $query) {
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
    }
  }
  ${tt}
`,Za=l.default`
  query repositoryIssues($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      url
      defaultBranchRef {
        id
        name
        target {
          oid
        }
      }
      issues(first: 50, states: OPEN, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes {
          ...IssueFields
        }
      }
    }
  }
  ${ue}
`,Ja=l.default`
  query repositoryReleases($name: String!, $owner: String!, $numberOfItems: Int!, $after: String) {
    repository(name: $name, owner: $owner) {
      ... on Repository {
        releases(first: $numberOfItems, after: $after, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes {
            ...ReleaseFields
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    }
  }
  ${aa}
`,er=l.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,tr=l.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,ar=l.default`
  query myStarredRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: StarOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      starredRepositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${Te}
`,rr=l.default`
  query getViewer {
    viewer {
      ...UserFields
      organizations(first: 50) {
        totalCount
        nodes {
          avatarUrl
          login
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          ...ProjectFields
        }
      }
    }
  }
  ${j}
  ${et}
`,nr=l.default`
  query getViewerStats {
    viewer {
      ...UserFields
      bio
      company
      location
      url
      websiteUrl
      createdAt
      followers {
        totalCount
      }
      following {
        totalCount
      }
      starredRepositories {
        totalCount
      }
      pullRequestsAuthored: pullRequests {
        totalCount
      }
      pullRequestsMerged: pullRequests(states: [MERGED]) {
        totalCount
      }
      pullRequestsOpen: pullRequests(states: [OPEN]) {
        totalCount
      }
      issuesAuthored: issues {
        totalCount
      }
      issuesOpen: issues(states: [OPEN]) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
      }
      publicRepos: repositories(ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
      }
      ownedRepositories: repositories(ownerAffiliations: OWNER) {
        totalCount
      }
    }
    rateLimit {
      remaining
      limit
      used
      resetAt
    }
  }
  ${j}
`,or=l.default`
  query getViewerStatsDetails($repositoriesCount: Int = 100) {
    viewer {
      recentPullRequests: pullRequests(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenPullRequests: pullRequests(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      recentIssues: issues(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenIssues: issues(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      ownedRepositories: repositories(
        first: $repositoriesCount
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          id
          nameWithOwner
          url
          stargazerCount
          forkCount
        }
      }
      organizations(first: 20) {
        nodes {
          id
          login
          name
          avatarUrl
          url
        }
      }
    }
  }
`,ir=l.default`
  query widgetItem($nodeId: ID!) {
    node(id: $nodeId) {
      __typename
      ... on PullRequest {
        ...PullRequestFields
      }
      ... on Issue {
        ...IssueFields
      }
    }
  }
  ${he}
  ${ue}
`,sr=(e,i,t,r)=>e();function at(e,i=sr){return{createLinkedBranch(t,r,n){return i(a=>e.request({document:ra,variables:t,requestHeaders:{...r,...a},signal:n}),"createLinkedBranch","mutation",t)},createRef(t,r,n){return i(a=>e.request({document:na,variables:t,requestHeaders:{...r,...a},signal:n}),"createRef","mutation",t)},deleteLinkedBranch(t,r,n){return i(a=>e.request({document:oa,variables:t,requestHeaders:{...r,...a},signal:n}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,r,n){return i(a=>e.request({document:ia,variables:t,requestHeaders:{...r,...a},signal:n}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,r,n){return i(a=>e.request({document:sa,variables:t,requestHeaders:{...r,...a},signal:n}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,r,n){return i(a=>e.request({document:ua,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,r,n){return i(a=>e.request({document:pa,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryProjectsForIssues","query",t)},issueDetails(t,r,n){return i(a=>e.request({document:la,variables:t,requestHeaders:{...r,...a},signal:n}),"issueDetails","query",t)},searchIssues(t,r,n){return i(a=>e.request({document:ya,variables:t,requestHeaders:{...r,...a},signal:n}),"searchIssues","query",t)},issueByNumber(t,r,n){return i(a=>e.request({document:ca,variables:t,requestHeaders:{...r,...a},signal:n}),"issueByNumber","query",t)},closeIssue(t,r,n){return i(a=>e.request({document:da,variables:t,requestHeaders:{...r,...a},signal:n}),"closeIssue","mutation",t)},reopenIssue(t,r,n){return i(a=>e.request({document:Sa,variables:t,requestHeaders:{...r,...a},signal:n}),"reopenIssue","mutation",t)},changeIssueAssignees(t,r,n){return i(a=>e.request({document:ba,variables:t,requestHeaders:{...r,...a},signal:n}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,r,n){return i(a=>e.request({document:Ia,variables:t,requestHeaders:{...r,...a},signal:n}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,r,n){return i(a=>e.request({document:ga,variables:t,requestHeaders:{...r,...a},signal:n}),"addIssueToProject","mutation",t)},createIssue(t,r,n){return i(a=>e.request({document:Ma,variables:t,requestHeaders:{...r,...a},signal:n}),"createIssue","mutation",t)},searchIssueMentions(t,r,n){return i(a=>e.request({document:ma,variables:t,requestHeaders:{...r,...a},signal:n}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,r,n){return i(a=>e.request({document:Ra,variables:t,requestHeaders:{...r,...a},signal:n}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,r,n){return i(a=>e.request({document:Aa,variables:t,requestHeaders:{...r,...a},signal:n}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,r,n){return i(a=>e.request({document:Pa,variables:t,requestHeaders:{...r,...a},signal:n}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,r,n){return i(a=>e.request({document:Ea,variables:t,requestHeaders:{...r,...a},signal:n}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,r,n){return i(a=>e.request({document:Ca,variables:t,requestHeaders:{...r,...a},signal:n}),"changeProjectStatus","mutation",t)},projectDetails(t,r,n){return i(a=>e.request({document:Da,variables:t,requestHeaders:{...r,...a},signal:n}),"projectDetails","query",t)},searchPullRequests(t,r,n){return i(a=>e.request({document:fa,variables:t,requestHeaders:{...r,...a},signal:n}),"searchPullRequests","query",t)},pullRequestDetails(t,r,n){return i(a=>e.request({document:_a,variables:t,requestHeaders:{...r,...a},signal:n}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,r,n){return i(a=>e.request({document:xa,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,r,n){return i(a=>e.request({document:Ua,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,r,n){return i(a=>e.request({document:va,variables:t,requestHeaders:{...r,...a},signal:n}),"pullRequestCommits","query",t)},closePullRequest(t,r,n){return i(a=>e.request({document:ha,variables:t,requestHeaders:{...r,...a},signal:n}),"closePullRequest","mutation",t)},reopenPullRequest(t,r,n){return i(a=>e.request({document:Ta,variables:t,requestHeaders:{...r,...a},signal:n}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,r,n){return i(a=>e.request({document:wa,variables:t,requestHeaders:{...r,...a},signal:n}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,r,n){return i(a=>e.request({document:Oa,variables:t,requestHeaders:{...r,...a},signal:n}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,r,n){return i(a=>e.request({document:Ba,variables:t,requestHeaders:{...r,...a},signal:n}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,r,n){return i(a=>e.request({document:qa,variables:t,requestHeaders:{...r,...a},signal:n}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,r,n){return i(a=>e.request({document:La,variables:t,requestHeaders:{...r,...a},signal:n}),"addPullRequestToProject","mutation",t)},requestReview(t,r,n){return i(a=>e.request({document:Va,variables:t,requestHeaders:{...r,...a},signal:n}),"requestReview","mutation",t)},mergePullRequest(t,r,n){return i(a=>e.request({document:Na,variables:t,requestHeaders:{...r,...a},signal:n}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,r,n){return i(a=>e.request({document:Fa,variables:t,requestHeaders:{...r,...a},signal:n}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,r,n){return i(a=>e.request({document:ja,variables:t,requestHeaders:{...r,...a},signal:n}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,r,n){return i(a=>e.request({document:ka,variables:t,requestHeaders:{...r,...a},signal:n}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,r,n){return i(a=>e.request({document:za,variables:t,requestHeaders:{...r,...a},signal:n}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,r,n){return i(a=>e.request({document:Ga,variables:t,requestHeaders:{...r,...a},signal:n}),"createPullRequest","mutation",t)},initPullRequest(t,r,n){return i(a=>e.request({document:Ha,variables:t,requestHeaders:{...r,...a},signal:n}),"initPullRequest","mutation",t)},searchRepositories(t,r,n){return i(a=>e.request({document:Qa,variables:t,requestHeaders:{...r,...a},signal:n}),"searchRepositories","query",t)},myLatestRepositories(t,r,n){return i(a=>e.request({document:$a,variables:t,requestHeaders:{...r,...a},signal:n}),"myLatestRepositories","query",t)},milestonesForRepository(t,r,n){return i(a=>e.request({document:Wa,variables:t,requestHeaders:{...r,...a},signal:n}),"milestonesForRepository","query",t)},commentsForPullRequest(t,r,n){return i(a=>e.request({document:Ka,variables:t,requestHeaders:{...r,...a},signal:n}),"commentsForPullRequest","query",t)},dataForRepository(t,r,n){return i(a=>e.request({document:Ya,variables:t,requestHeaders:{...r,...a},signal:n}),"dataForRepository","query",t)},searchRepositoryBranches(t,r,n){return i(a=>e.request({document:Xa,variables:t,requestHeaders:{...r,...a},signal:n}),"searchRepositoryBranches","query",t)},repositoryIssues(t,r,n){return i(a=>e.request({document:Za,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryIssues","query",t)},repositoryReleases(t,r,n){return i(a=>e.request({document:Ja,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryReleases","query",t)},addStar(t,r,n){return i(a=>e.request({document:er,variables:t,requestHeaders:{...r,...a},signal:n}),"addStar","mutation",t)},removeStar(t,r,n){return i(a=>e.request({document:tr,variables:t,requestHeaders:{...r,...a},signal:n}),"removeStar","mutation",t)},myStarredRepositories(t,r,n){return i(a=>e.request({document:ar,variables:t,requestHeaders:{...r,...a},signal:n}),"myStarredRepositories","query",t)},getViewer(t,r,n){return i(a=>e.request({document:rr,variables:t,requestHeaders:{...r,...a},signal:n}),"getViewer","query",t)},getViewerStats(t,r,n){return i(a=>e.request({document:nr,variables:t,requestHeaders:{...r,...a},signal:n}),"getViewerStats","query",t)},getViewerStatsDetails(t,r,n){return i(a=>e.request({document:or,variables:t,requestHeaders:{...r,...a},signal:n}),"getViewerStatsDetails","query",t)},widgetItem(t,r,n){return i(a=>e.request({document:ir,variables:t,requestHeaders:{...r,...a},signal:n}),"widgetItem","query",t)}}}var we=null,Oe=null,st=null,ur=(0,nt.getPreferenceValues)();function pr({token:e,type:i}){let t=i==="personal"?`token ${e}`:`bearer ${e}`;st=e,we=at(new it.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),Oe=new rt.Octokit({auth:e})}var ut=ot.OAuthService.github({personalAccessToken:ur.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:pr});function _(){if(!we||!Oe)throw new Error("GitHub clients not initialized");return{github:we,octokit:Oe,token:st}}var M=require("@raycast/api"),Bt=require("@raycast/utils"),qt=require("date-fns");var E=require("@raycast/api");function ge(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}var J={CHANGES_REQUESTED:{icon:"XMarkCircle",color:"Red",text:"Changes Requested",tooltip:"Changes requested"},APPROVED:{icon:"CheckCircle",color:"Green",text:"Approved",tooltip:"Approved"},COMMENTED:{icon:"Message",color:"Blue",text:"Commented",tooltip:"Reviewed (commented)"},REVIEW_REQUIRED:{icon:"Eye",color:"Yellow",text:"Review Required",tooltip:"Review required"}};function pt(e){return e?e.__typename==="Bot"||!!e.login?.toLowerCase().endsWith("[bot]"):!1}function ee(e){return e?e.toLowerCase():null}function lt(e,i){if(!e||!i)return!1;if(e.id&&i.id&&e.id===i.id)return!0;let t=ee(e.login),r=ee(i.login);return!!(t&&r&&t===r)}function Be(e){if(e.reviewDecision==="CHANGES_REQUESTED")return J.CHANGES_REQUESTED;if(e.reviewDecision==="APPROVED")return J.APPROVED;let i=(e.latestOpinionatedReviews?.nodes??[]).filter(p=>p!=null),t=!1,r=!1,n=new Set,a=new Set;for(let p of i){if(p.state==="CHANGES_REQUESTED")t=!0;else if(p.state==="APPROVED")r=!0;else continue;p.author?.id&&n.add(p.author.id);let c=ee(p.author?.login);c&&a.add(c)}return t?J.CHANGES_REQUESTED:e.reviewDecision==null&&r?J.APPROVED:(e.latestReviews?.nodes??[]).filter(p=>p!=null).some(p=>{if(p.state!=="COMMENTED"||!p.author||lt(p.author,e.author)||pt(p.author)||p.author.id&&n.has(p.author.id))return!1;let c=ee(p.author.login);return!(c&&a.has(c))})?J.COMMENTED:e.reviewDecision==="REVIEW_REQUIRED"||(e.reviewRequests?.totalCount??0)>0?J.REVIEW_REQUIRED:null}function yt(e){let i=[],t=[],r=[],n=[],a=new Set,g=new Set,u=s=>{if(!s)return!1;if(s.id&&a.has(s.id))return!0;let y=ee(s.login);return!!(y&&g.has(y))},p=s=>{if(!s)return;s.id&&a.add(s.id);let y=ee(s.login);y&&g.add(y)};for(let s of e.reviewRequests?.nodes??[]){let y=s?.requestedReviewer;if(!y||!("id"in y)||!y.id)continue;let v;"userName"in y&&(v=y.userName),"teamName"in y&&(v=y.teamName);let U;"githubUsername"in y&&(U=y.githubUsername);let b;"userAvatarURL"in y&&(b=y.userAvatarURL),"teamAvatarURL"in y&&(b=y.teamAvatarURL);let N={id:y.id,name:v,login:U,avatarUrl:b};u(N)||(p(N),n.push(N))}let c=0;for(let s of e.latestOpinionatedReviews?.nodes??[]){if(!s||s.state!=="CHANGES_REQUESTED"&&s.state!=="APPROVED"||u(s.author))continue;p(s.author);let y={id:s.author?.id??s.author?.login??`unknown-reviewer-${++c}`,name:s.author?.name,login:s.author?.login,avatarUrl:s.author?.avatarUrl};s.state==="CHANGES_REQUESTED"?i.push(y):t.push(y)}for(let s of e.latestReviews?.nodes??[])!s||s.state!=="COMMENTED"||!s.author||lt(s.author,e.author)||pt(s.author)||u(s.author)||(p(s.author),r.push({id:s.author.id??s.author.login??`unknown-commenter-${++c}`,name:s.author.name,login:s.author.login,avatarUrl:s.author.avatarUrl}));return{changesRequested:i,approved:t,commented:r,pending:n}}var pe=require("@raycast/api");function h(e){return e?{icon:{source:e.avatarUrl??pe.Icon.Person,mask:pe.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:pe.Icon.Person,text:"Unknown"}}function Me(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let i=e;throw new Error(`Unknown merge method: ${i}`)}}}function Le(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:E.Color.Purple},text:"Merged",color:E.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:E.Color.Red},text:"Closed",color:E.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:E.Color.SecondaryText},text:"Draft",color:E.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:E.Color.Orange},text:"In Merge Queue",color:E.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:E.Color.Green},text:"Open",color:E.Color.Green}}function dt(e){return h(e.author)}function St(e){let i=ge(e);return i?{icon:E.Icon[i.icon],tooltip:`Checks: ${i.text}`}:null}function bt(e){switch(e){case"added":return{icon:{source:E.Icon.PlusCircle,tintColor:E.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:E.Icon.MinusCircle,tintColor:E.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:E.Icon.ArrowRight,tintColor:E.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:E.Icon.CopyClipboard,tintColor:E.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:E.Icon.Circle,tintColor:E.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:E.Icon.Pencil,tintColor:E.Color.Orange},tooltip:"Changed"};default:return{icon:{source:E.Icon.Pencil,tintColor:E.Color.Orange},tooltip:"Modified"}}}var qe=400;function It(e){let i=e.split(`
`);return i.length<=qe?{patch:e,remainingLines:0}:{patch:i.slice(0,qe).join(`
`),remainingLines:i.length-qe}}var gt=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}];function $(e,i,{suffix:t="s",withNumber:r=!1}={}){let n=`${i}${e!==1?t:""}`;return r?`${e} ${n}`:n}var Mt=require("@raycast/utils");function me(){let{github:e}=_(),{data:i}=(0,Mt.useCachedPromise)(async()=>(await e.getViewer()).viewer);return i}var o=require("@raycast/api"),ae=require("@raycast/utils"),te=require("react");function f(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var C=require("@raycast/api"),Re=require("@raycast/utils");var k=require("react/jsx-runtime");function Ve({pullRequest:e,mutate:i}){let{github:t}=_(),{pop:r}=(0,C.useNavigation)(),{handleSubmit:n,itemProps:a}=(0,Re.useForm)({async onSubmit(g){try{await(0,C.showToast)({style:C.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:g.comment,event:g.event}),await i(),r(),await(0,C.showToast)({style:C.Toast.Style.Success,title:"Review added"})}catch(u){await(0,C.showToast)({style:C.Toast.Style.Failure,title:"Failed to add review",message:f(u)})}},validation:{comment:Re.FormValidation.Required}});return(0,k.jsxs)(C.Form,{actions:(0,k.jsx)(C.ActionPanel,{children:(0,k.jsx)(C.Action.SubmitForm,{title:"Submit",icon:C.Icon.Plus,onSubmit:n})}),children:[(0,k.jsx)(C.Form.TextArea,{...a.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,k.jsxs)(C.Form.Dropdown,{...a.event,title:"Review Type",children:[(0,k.jsx)(C.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,k.jsx)(C.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,k.jsx)(C.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var _t=require("node:child_process"),ke=require("node:fs"),xt=Ye(require("node:path")),Ut=require("node:util"),m=require("@raycast/api"),W=require("@raycast/utils");function mt(e,i){let t=e.trim(),r=/^[^@/\s]+@github\.com:(.+)$/i.exec(t),n,a;if(r)n="ssh",a=r[1];else{let u;try{u=new URL(t)}catch{return}if(u.hostname.toLowerCase()!=="github.com")return;if(u.protocol==="ssh:")n="ssh";else if(u.protocol==="https:")n="https";else return;a=u.pathname}return a.replace(/^\/+|\/+$/g,"").replace(/\.git$/i,"").toLowerCase()===i.toLowerCase()?n:void 0}var Fe=require("node:child_process");var At=require("node:util"),q=require("@raycast/api"),lr=require("@raycast/utils");var Sn=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:q.Color.PrimaryText},shortcut:q.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:q.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:q.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:q.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:q.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:q.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:q.Color.PrimaryText}}];var yr=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],cr=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],dr=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],bn=yr[0].value,In=cr[0].value,gn=dr[0].value;var Pt=["git","gh"],Et={git:"Git",gh:"GitHub CLI"};var Ct=(e,i,t)=>{let r=t?.gitFlags??[],n=t?.targetDir??"",a=["clone",...r,je(e,i)];return n&&a.push(n),a},Dt=(e,i)=>{let t=i?.gitFlags??[],r=i?.targetDir??"",n=["repo","clone",e];return r&&n.push(r),t.length>0&&n.push("--",...t),n},Ne=(0,At.promisify)(Fe.execFile),Sr=["/gh","\\gh","/gh.exe","\\gh.exe"],le="\x1B",Rt="\x07",br=new RegExp(`${le}][^${Rt}${le}]*(?:${Rt}|${le}\\\\)`,"g"),Ir=new RegExp(`${le}\\[[0-9;?]*[A-Za-z]`,"g"),gr=new RegExp(`${le}\\([0-9A-Za-z]`,"g");function Mr(e){let i=e.replace(br,"").replace(Ir,"").replace(gr,"");for(let t of i.split(/\r?\n/)){let r=t.trim();if(!(!r||/^(alias|builtin|function)\s/i.test(r))&&Sr.some(n=>r.endsWith(n)))return r}}async function mr(){let e=process.env.SHELL;if(e)for(let i of["-l","-i"])try{let{stdout:t}=await Ne(e,[i,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),r=Mr(t.toString());if(r)return r}catch{}return"gh"}async function ft(){let e=await mr();try{await Ne(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await Ne(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var je=(e,i)=>i==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;var G=require("react/jsx-runtime");function Ae(e){return{title:"Copy Error",onAction:()=>m.Clipboard.copy(e)}}function ze({pullRequest:e}){let{repositoryCloneProtocol:i}=(0,m.getPreferenceValues)(),{itemProps:t,handleSubmit:r}=(0,W.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(n){let a=e.repository.name,g=e.repository.nameWithOwner,u=xt.default.join(n.clonePath[0],a),p=(0,Ut.promisify)(_t.execFile);try{await(0,m.showToast)({title:`Checking out PR #${e.number}`,style:m.Toast.Style.Animated});let c;if(n.checkoutTool==="gh"){let s=await ft();if(!s.available){let y=s.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,W.showFailureToast)(y,{title:s.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:Ae(y)});return}(0,ke.existsSync)(u)||(await(0,m.showToast)({title:`Cloning ${g}`,message:`to ${u}`,style:m.Toast.Style.Animated}),await p(s.executable,Dt(g,{targetDir:u}))),await(0,m.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:m.Toast.Style.Animated}),await p(s.executable,["pr","checkout",String(e.number),"--repo",g],{cwd:u}),c=`Checked out PR #${e.number} in ${a}`}else{(0,ke.existsSync)(u)||(await(0,m.showToast)({title:`Cloning ${g}`,message:`to ${u}`,style:m.Toast.Style.Animated}),await p("git",Ct(g,i,{targetDir:u}))),await(0,m.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:m.Toast.Style.Animated});let s=await p("git",["config","--get-all","remote.origin.url"],{cwd:u}).then(({stdout:U})=>U.split(`
`)[0].trim()).catch(()=>""),y=mt(s,g)==="ssh"?"ssh":i,v=je(g,y);await p("git",["fetch",v,`refs/pull/${e.number}/head`],{cwd:u}),await p("git",["switch","--detach","FETCH_HEAD"],{cwd:u}),c=`Checked out PR #${e.number} (detached HEAD)`}await(0,m.open)(u),await(0,m.popToRoot)(),await(0,m.showHUD)(c)}catch(c){let s=c instanceof Error?c.message:String(c);if(s.includes("Repository not found")){await(0,W.showFailureToast)(c,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:Ae(s)});return}if(s.includes("already exists")){await(0,W.showFailureToast)(c,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:Ae(s)});return}await(0,W.showFailureToast)(c,{title:"Failed checking out pull request",primaryAction:Ae(s)})}}});return(0,G.jsxs)(m.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,G.jsx)(m.ActionPanel,{children:(0,G.jsx)(m.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:r})}),children:[(0,G.jsx)(m.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,G.jsx)(m.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,G.jsx)(m.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:Pt.map(n=>(0,G.jsx)(m.Form.Dropdown.Item,{value:n,title:Et[n]},n))})]})}var T=require("@raycast/api"),vt=require("@raycast/utils"),Pe=require("date-fns");var V=require("react/jsx-runtime");function Ge({pullRequest:e}){let{github:i}=_(),{data:t,isLoading:r,pagination:n}=(0,vt.useCachedPromise)(g=>async({cursor:u})=>{let c=(await i.pullRequestCommits({nodeId:g.id,numberOfItems:25,before:u})).node,s=c.commits.nodes?.filter(y=>y!=null)??[];return s.sort((y,v)=>{let U=y.commit.authoredDate,b=v.commit.authoredDate;return(0,Pe.compareDesc)(new Date(U),new Date(b))}),{data:s,hasMore:c.commits.pageInfo.hasPreviousPage,cursor:c.commits.pageInfo.startCursor??void 0}},[e]),a=[...new Map((t??[]).map(g=>[g.commit.id,g])).values()];return(0,V.jsx)(T.List,{navigationTitle:`#${e.number} Commits`,isLoading:r,pagination:n,children:a.map(g=>{let u=g.commit,p=new Date(u.authoredDate),c=[{date:p,tooltip:(0,Pe.format)(p,"EEEE d MMMM yyyy 'at' HH:mm")}];if(u.statusCheckRollup?.state){let y=St(u.statusCheckRollup.state);y&&c.unshift(y)}let s;if(u.author){let y={source:u.author.avatarUrl,mask:T.Image.Mask.Circle};s=u.author.name?{value:y,tooltip:u.author.name}:y}return(0,V.jsx)(T.List.Item,{title:u.message,subtitle:{value:u.abbreviatedOid,tooltip:u.oid},accessories:c,...s?{icon:s}:{},actions:(0,V.jsxs)(T.ActionPanel,{children:[(0,V.jsx)(T.Action.OpenInBrowser,{title:"Open Commit in Browser",url:u.url}),(0,V.jsx)(T.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:u.treeUrl}),(0,V.jsxs)(T.ActionPanel.Section,{children:[(0,V.jsx)(T.Action.CopyToClipboard,{content:u.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,V.jsx)(T.Action.CopyToClipboard,{content:u.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,V.jsx)(T.Action.CopyToClipboard,{content:u.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,V.jsx)(T.Action.CopyToClipboard,{content:u.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},u.id)})})}var Tt=require("node:crypto"),x=require("@raycast/api"),Ee=require("@raycast/utils");var w=require("react/jsx-runtime"),ht=100,Rr=4;function He({pullRequest:e}){let{octokit:i}=_(),{data:t,isLoading:r,pagination:n}=(0,Ee.useCachedPromise)((u,p,c)=>async({page:s})=>{let{data:y}=await i.pulls.listFiles({owner:u,repo:p,pull_number:c,per_page:ht,page:s+1});return{data:y,hasMore:y.length===ht}},[e.repository.owner.login,e.repository.name,e.number],{async onError(u){await(0,Ee.showFailureToast)(u,{title:"Failed loading changed files"})}}),a=t??[],g="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,w.jsxs)(x.List,{isLoading:r,isShowingDetail:r||a.length>0,pagination:n,navigationTitle:`#${e.number} Diff`,children:[(0,w.jsx)(x.List.Section,{title:$(a.length,"file",{withNumber:!0}),subtitle:g,children:a.map(u=>{let p=bt(u.status);return(0,w.jsx)(x.List.Item,{title:u.filename,icon:{value:p.icon,tooltip:p.tooltip},subtitle:u.previous_filename?{value:u.previous_filename,tooltip:`${u.previous_filename} \u2192 ${u.filename}`}:void 0,accessories:[{text:{value:`+${u.additions}`,color:x.Color.Green}},{text:{value:`\u2212${u.deletions}`,color:x.Color.Red}}],detail:(0,w.jsx)(x.List.Item.Detail,{markdown:Ar(u)}),actions:(0,w.jsxs)(x.ActionPanel,{title:u.filename,children:[(0,w.jsx)(x.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${Er(u.filename)}`}),(0,w.jsx)(x.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,w.jsxs)(x.ActionPanel.Section,{children:[(0,w.jsx)(x.Action.CopyToClipboard,{content:u.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),u.patch?(0,w.jsx)(x.Action.CopyToClipboard,{content:u.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},u.sha+u.filename)})}),(0,w.jsx)(x.List.EmptyView,{icon:x.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,w.jsx)(x.ActionPanel,{children:(0,w.jsx)(x.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function Ar(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:i,remainingLines:t}=It(e.patch),r=Pr(i),n=`${r}diff
${i}
${r}`;return t===0?n:`${n}

_\u2026 truncated, ${$(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function Pr(e){let i=0;for(let[t]of e.matchAll(/`+/g))i=Math.max(i,t.length);return"`".repeat(Math.max(Rr,i+1))}function Er(e){return(0,Tt.createHash)("sha256").update(e).digest("hex")}var O=require("@raycast/api"),z=require("react/jsx-runtime"),Ot=({sortQuery:e,setSortQuery:i,data:t})=>i?(0,z.jsxs)(O.ActionPanel.Submenu,{title:"Sort by",icon:O.Icon.ArrowUp,shortcut:O.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:n})=>(0,z.jsx)(wt,{title:r,value:n,sortQuery:e??"",setSortQuery:i},n||"relevance")),t.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,z.jsx)(O.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:n})=>(0,z.jsx)(wt,{title:r,value:n,sortQuery:e??"",setSortQuery:i},n))})]}):(0,z.jsx)(z.Fragment,{}),wt=({title:e,value:i,sortQuery:t,setSortQuery:r})=>(0,z.jsx)(O.Action,{title:e,icon:t===i?{source:O.Icon.CheckCircle,tintColor:O.Color.Green}:O.Icon.Circle,onAction:()=>r(i)});var S=require("react/jsx-runtime");function Qe({pullRequest:e,viewer:i,mutateList:t,mutateDetail:r,children:n,sortQuery:a,setSortQuery:g}){let{github:u}=_();async function p(){t&&await t(),r&&await r()}async function c(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await u.reopenPullRequest({nodeId:e.id}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(P){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed reopening pull request",message:f(P)})}}async function s(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await u.markPullRequestReadyForReview({nodeId:e.id}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(P){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:f(P)})}}async function y(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await u.closePullRequest({nodeId:e.id}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(P){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed closing pull request",message:f(P)})}}async function v(P){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await u.mergePullRequest({nodeId:e.id,method:P}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(B){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed merging pull request",message:f(B)})}}async function U(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await u.addPullRequestToMergeQueue({nodeId:e.id}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(P){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:f(P)})}}async function b(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await u.removePullRequestFromMergeQueue({nodeId:e.id}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(P){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:f(P)})}}async function N(P){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await u.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:P}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(B){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed enabling auto-merge",message:f(B)})}}async function ye(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await u.disablePullRequestAutoMerge({nodeId:e.id}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(P){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed disabling auto-merge",message:f(P)})}}async function re(P){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Assigning to me"});let B=e.assignees.nodes?.filter(L=>!!L).map(L=>L?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...B,P]}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Assigned to me"})}catch(B){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed assigning to me",message:f(B)})}}async function ne(P){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Un-assigning from me"});let B=e.assignees.nodes?.filter(L=>!!L).map(L=>L?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:B?.filter(L=>L!==P)}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Un-assigned from me"})}catch(B){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed un-assigning from me",message:f(B)})}}let H=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",Y=!e.closed&&!e.merged,Ce=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===i?.login:!1,De=Y&&e.isDraft&&Ce,X=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),oe=Y&&e.repository.autoMergeAllowed,ce=H||oe,fe=h(i),de=e.assignees.nodes?.some(P=>P?.isViewer),{isOpenInBrowser:_e}=(0,o.getPreferenceValues)(),Se=(0,S.jsx)(o.Action.OpenInBrowser,{url:e.permalink}),[be,xe]=_e?[Se,n]:[n,Se];return(0,S.jsxs)(o.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[be,xe,(0,S.jsx)(o.Action.Push,{icon:o.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,S.jsx)(Ve,{pullRequest:e,mutate:p})}),(0,S.jsx)(o.Action.Push,{icon:{source:"commit.svg",tintColor:o.Color.PrimaryText},title:"See Commits",shortcut:o.Keyboard.Shortcut.Common.Copy,target:(0,S.jsx)(Ge,{pullRequest:e})}),(0,S.jsx)(o.Action.Push,{icon:o.Icon.CodeBlock,title:"View Diff",shortcut:o.Keyboard.Shortcut.Common.RemoveAll,target:(0,S.jsx)(He,{pullRequest:e})}),(0,S.jsx)(o.Action.Push,{icon:o.Icon.Download,title:"Checkout Pull Request",shortcut:o.Keyboard.Shortcut.Common.OpenWith,target:(0,S.jsx)(ze,{pullRequest:e})}),ce&&(0,S.jsxs)(o.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,S.jsx)(S.Fragment,{children:e.isInMergeQueue?(0,S.jsx)(o.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>b()}):H?(0,S.jsx)(o.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>U()}):null}):H?(0,S.jsxs)(S.Fragment,{children:[e.repository.mergeCommitAllowed?(0,S.jsx)(o.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>v("MERGE")}):null,e.repository.squashMergeAllowed?(0,S.jsx)(o.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>v("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,S.jsx)(o.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>v("REBASE")}):null]}):null,oe&&!e.autoMergeRequest&&X.length===1&&(0,S.jsx)(o.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:o.Color.PrimaryText},onAction:()=>N(X[0])}),oe&&!e.autoMergeRequest&&X.length>1&&(0,S.jsx)(o.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:o.Color.PrimaryText},children:X.map(P=>(0,S.jsx)(o.Action,{title:Me(P),onAction:()=>N(P)},P))}),Y&&e.autoMergeRequest&&(0,S.jsx)(o.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:o.Color.PrimaryText},onAction:()=>ye()})]}),(0,S.jsxs)(o.ActionPanel.Section,{children:[(0,S.jsx)(Cr,{pullRequest:e,mutate:p}),i?(0,S.jsx)(o.Action,{title:de?"Unassign from Me":"Assign to Me",icon:fe.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>de?ne(i.id):re(i.id)}):null,(0,S.jsx)(Dr,{pullRequest:e,mutate:p}),(0,S.jsx)(fr,{pullRequest:e,mutate:p}),(0,S.jsx)(_r,{pullRequest:e,mutate:p}),(0,S.jsx)(xr,{pullRequest:e,mutate:p})]}),(0,S.jsxs)(o.ActionPanel.Section,{children:[De?(0,S.jsx)(o.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>s()}):null,e.closed&&!e.merged?(0,S.jsx)(o.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:o.Color.PrimaryText},onAction:()=>c()}):null,e.closed?null:(0,S.jsx)(o.Action,{title:"Close Pull Request",style:o.Action.Style.Destructive,icon:o.Icon.XMarkCircle,onAction:()=>y()})]}),(0,S.jsxs)(o.ActionPanel.Section,{children:[(0,S.jsx)(o.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,S.jsx)(o.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,S.jsx)(o.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,S.jsx)(o.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,S.jsx)(o.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,S.jsxs)(o.ActionPanel.Section,{children:[(0,S.jsx)(Ot,{data:gt,sortQuery:a,setSortQuery:g}),(0,S.jsx)(o.Action,{icon:o.Icon.ArrowClockwise,title:"Refresh",onAction:p,shortcut:o.Keyboard.Shortcut.Common.Refresh})]})]})}function Cr({pullRequest:e,mutate:i}){let{github:t}=_(),[r,n]=(0,te.useState)(!1),[a,g]=(0,te.useState)(""),{data:u,isLoading:p}=(0,ae.useCachedPromise)(async(s,y)=>t.repositoryCollaboratorsForPullRequests({owner:s.repository.owner.login,name:s.repository.name,pullRequestNumber:s.number,searchQuery:y}),[e,a],{execute:r});async function c({id:s,text:y}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Requesting review",message:y}),await t.requestReview({pullRequestId:e.id,collaboratorId:s}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Requested review",message:y})}catch(v){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed requesting review",message:f(v)})}}return(0,S.jsx)(o.ActionPanel.Submenu,{title:"Request Review",icon:o.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>n(!0),onSearchTextChange:g,isLoading:p,children:u?.repository?.collaborators?.nodes?.filter(s=>!s?.isViewer).map(s=>{if(!s)return null;let y=h(s);return(0,S.jsx)(o.Action,{title:y.text,icon:y.icon,onAction:()=>c({id:s.id,text:y.text})},s.id)})})}function Dr({pullRequest:e,mutate:i}){let{github:t}=_(),[r,n]=(0,te.useState)(!1),{data:a,isLoading:g}=(0,ae.useCachedPromise)(async p=>t.repositoryCollaboratorsForPullRequests({owner:p.repository.owner.login,name:p.repository.name,pullRequestNumber:p.number}),[e],{execute:r});async function u({id:p,text:c}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Adding assignee",message:c});let s=a?.repository?.pullRequest?.assignees.nodes?.filter(y=>!!y).map(y=>y?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...s,p]}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Added assignee",message:c})}catch(s){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed adding assignee",message:f(s)})}}return(0,S.jsx)(o.ActionPanel.Submenu,{title:"Add Assignee",icon:o.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>n(!0),children:g?(0,S.jsx)(o.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(p=>{if(!p)return null;let c=h(p);return(0,S.jsx)(o.Action,{title:c.text,icon:c.icon,onAction:()=>u({id:p.id,text:c.text})},p.id)})})}function fr({pullRequest:e,mutate:i}){let{github:t}=_(),[r,n]=(0,te.useState)(!1),{data:a,isLoading:g}=(0,ae.useCachedPromise)(async p=>t.repositoryProjectsForPullRequests({owner:p.repository.owner.login,name:p.repository.name,pullRequestNumber:p.number}),[e],{execute:r});async function u({id:p,text:c}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Adding to project",message:c}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:p}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Added to project",message:c})}catch(s){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed adding to project",message:f(s)})}}return(0,S.jsx)(o.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>n(!0),children:g?(0,S.jsx)(o.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(p=>p?(0,S.jsx)(o.Action,{title:p.title,onAction:()=>u({id:p.id,text:p.title})},p.id):null)})}function _r({pullRequest:e,mutate:i}){let{github:t}=_(),[r,n]=(0,te.useState)(!1),{data:a,isLoading:g}=(0,ae.useCachedPromise)(async c=>t.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[e],{execute:r});async function u(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed removing milestone",message:f(c)})}}async function p({id:c,text:s}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Setting milestone",message:s}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:c}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Milestone set",message:s})}catch(y){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed setting milestone",message:f(y)})}}return(0,S.jsx)(o.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>n(!0),children:g?(0,S.jsx)(o.Action,{title:"Loading\u2026"}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(o.Action,{title:"No Milestone",onAction:()=>u()}),a?.repository?.milestones?.nodes?.map(c=>c?(0,S.jsx)(o.Action,{title:c.title,onAction:()=>p({id:c.id,text:c.title}),autoFocus:e.milestone?.id===c.id},c.id):null)]})})}function xr({pullRequest:e}){let{github:i}=_(),{data:t,isLoading:r}=(0,ae.useCachedPromise)(async n=>{let u=(await i.commentsForPullRequest({owner:n.repository.owner.login,name:n.repository.name,number:n.number}))?.repository?.pullRequest?.comments.nodes?.filter(s=>s?.author?.login==="vercel");return u?.length?u.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,S.jsx)(S.Fragment,{children:r?(0,S.jsx)(o.Action,{title:"Loading\u2026"}):t&&(0,S.jsx)(o.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:o.Color.PrimaryText}})})}var R=require("react/jsx-runtime");function $e({initialPullRequest:e,mutateList:i,isRoot:t=!1}){let{github:r}=_(),n=me(),{data:a,isLoading:g,mutate:u}=(0,Bt.useCachedPromise)(async b=>(await r.pullRequestDetails({nodeId:b})).node,[e.id],{initialData:e}),p=`# ${a.title}`;a?.body&&(p+=`

${a.body}`);let c=Le(a),s=Be(a),y=ge(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),v=dt(a),U=yt(a);return(0,R.jsx)(M.Detail,{isLoading:g,markdown:p,navigationTitle:t?void 0:`#${a.number}`,metadata:(0,R.jsxs)(M.Detail.Metadata,{children:[(0,R.jsx)(M.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,R.jsxs)(M.Detail.Metadata.TagList,{title:"Status",children:[(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...c}),a.autoMergeRequest&&(0,R.jsx)(M.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:M.Color.Yellow})]}),s?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Review",text:s.text,icon:{source:M.Icon[s.icon],tintColor:M.Color[s.color]}}):null,y?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Checks",text:y.text,icon:M.Icon[y.icon]}):null,(0,R.jsx)(M.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Created",text:(0,qt.format)(new Date(a.createdAt),"dd MMM")}):null,(0,R.jsx)(M.Detail.Metadata.Label,{title:"Author",...v}),U.changesRequested.length>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:"Changes Requested",children:U.changesRequested.map(b=>(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...h(b),color:M.Color.Red},b.id))}):null,U.approved.length>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:"Approved",children:U.approved.map(b=>(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...h(b),color:M.Color.Green},b.id))}):null,U.commented.length>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:"Commented",children:U.commented.map(b=>(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...h(b),color:M.Color.Blue},b.id))}):null,U.pending.length>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:"Pending Review",children:U.pending.map(b=>(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...h(b),color:M.Color.Yellow},b.id))}):null,a.assignees&&a.assignees.totalCount>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:$(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(b=>{if(!b)return null;let N=h(b);return(0,R.jsx)(M.Detail.Metadata.TagList.Item,{...N},b.id)})}):null,a.labels&&a.labels.totalCount>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:$(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(b=>b?(0,R.jsx)(M.Detail.Metadata.TagList.Item,{text:b.name,color:b.color},b.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,R.jsx)(M.Detail.Metadata.TagList,{title:$(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(b=>b?(0,R.jsx)(M.Detail.Metadata.TagList.Item,{text:b.title},b.id):null)}):null,a.milestone?(0,R.jsx)(M.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,R.jsx)(Qe,{pullRequest:a,viewer:n,mutateList:i,mutateDetail:u})})}var Lt=require("@raycast/utils");var Vt=(0,Lt.withAccessToken)(ut);var Nt=require("@raycast/utils");function Ft(){let{github:e}=_(),r=["user:@me",...me()?.organizations?.nodes?.flatMap(n=>n?.login?[`org:${n.login}`]:[])??[]].join(" ");return(0,Nt.useCachedPromise)(async n=>{let g=(await Promise.allSettled(n.split(" ").map(u=>e.searchRepositories({query:`${u} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(u=>u.status==="fulfilled"?u.value.search.nodes:[]);return[...new Map(g.map(u=>[u.id,u])).values()].sort((u,p)=>new Date(p.updatedAt).getTime()-new Date(u.updatedAt).getTime())},[r])}var A=require("react/jsx-runtime"),We=e=>e?e.reduce((i,t)=>(t?.id&&t?.name&&i.push({id:t.id,name:t.name}),i),[]):[],jt=(e,i,t)=>{if(!t||e.some(a=>a.name===t))return e;let n=i.find(a=>a.name===t);return n?[...e,n]:[...e,{id:`virtual-${t}`,name:t}]};function kt({draftValues:e}){let{push:i}=(0,I.useNavigation)(),{data:t}=Ft(),{github:r}=_(),[n,a]=(0,K.useState)(""),[g,u]=(0,K.useState)(""),{handleSubmit:p,itemProps:c,values:s,setValue:y,reset:v,focus:U}=(0,F.useForm)({async onSubmit(d){let D=await(0,I.showToast)({style:I.Toast.Style.Animated,title:"Creating pull request"});try{let Z=(await r.createPullRequest({repositoryId:d.repository,from:d.from,into:d.into,title:d.title,body:d.description,isDraft:d.draft}))?.createPullRequest?.pullRequest?.id;if(Z){let zt=await r.initPullRequest({pullRequestId:Z,reviewersIds:d.reviewers,assigneeIds:d.assignees,labelsIds:d.labels,milestoneId:d.milestone||null});await Promise.all(d.projects.map(ve=>r.addPullRequestToProject({pullRequestId:Z,projectId:ve})));let Ue=zt?.updatePullRequest?.pullRequest;if(D.style=I.Toast.Style.Success,D.title="Created pull request",d.autoMerge)try{await r.enablePullRequestAutoMerge({nodeId:Z,mergeMethod:d.autoMergeMethod||re[0]})}catch(ve){D.style=I.Toast.Style.Success,D.title="Created pull request, but auto-merge failed",D.message=f(ve)}Ue&&(D.primaryAction={title:"Open Pull Request",shortcut:I.Keyboard.Shortcut.Common.OpenWith,onAction:()=>i((0,A.jsx)($e,{initialPullRequest:Ue}))},D.secondaryAction={title:"Copy URL",shortcut:I.Keyboard.Shortcut.Common.Copy,onAction:()=>I.Clipboard.copy(Ue.permalink)})}v({title:"",from:"",into:"",draft:!1,autoMerge:!1,autoMergeMethod:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:""}),U("repository")}catch(Q){D.style=I.Toast.Style.Failure,D.title="Failed creating pull request",D.message=f(Q)}},initialValues:{repository:e?.repository??"",from:e?.from??"",into:e?.into??"",draft:e?.draft??!1,autoMerge:e?.autoMerge??!1,autoMergeMethod:e?.autoMergeMethod??"",title:e?.title??"",description:e?.description??"",reviewers:e?.reviewers??[],assignees:e?.assignees??[],labels:e?.labels??[],projects:e?.projects??[],milestone:e?.milestone??""},validation:{repository:F.FormValidation.Required,from:F.FormValidation.Required,into:F.FormValidation.Required,title:F.FormValidation.Required}}),{data:b,isLoading:N}=(0,F.useCachedPromise)(d=>{let D=t?.find(Q=>Q.id===d);return D?r.dataForRepository({owner:D.owner.login,name:D.name}):Promise.resolve(null)},[s.repository],{execute:!!s.repository}),ye=b?.repository?.autoMergeAllowed??!1,re=[b?.repository?.mergeCommitAllowed&&"MERGE",b?.repository?.squashMergeAllowed&&"SQUASH",b?.repository?.rebaseMergeAllowed&&"REBASE"].filter(Boolean),ne=b?.repository?.defaultBranchRef,H=ne?.name??"",Y=b?.repository?.collaborators?.nodes,Ce=Y?.filter(d=>!d?.isViewer),De=b?.repository?.labels?.nodes,X=b?.repository?.projectsV2?.nodes,oe=b?.repository?.milestones?.nodes,ce=(d,D)=>{let Q=t?.find(Z=>Z.id===d);return Q?r.searchRepositoryBranches({owner:Q.owner.login,name:Q.name,query:D.trim()}):Promise.resolve(null)},{data:fe,isLoading:de}=(0,F.useCachedPromise)(ce,[s.repository,n],{execute:!!s.repository&&n.trim().length>0}),{data:_e,isLoading:Se}=(0,F.useCachedPromise)(ce,[s.repository,g],{execute:!!s.repository&&g.trim().length>0}),be=We(b?.repository?.refs?.nodes),xe=We(fe?.repository?.refs?.nodes??b?.repository?.refs?.nodes),P=jt(xe,be,s.from),B=We(_e?.repository?.refs?.nodes??b?.repository?.refs?.nodes),L=jt(B.filter(d=>d.name!==s.from),be,s.into);return(0,K.useEffect)(()=>{let d=b?.repository?.pullRequestTemplates?.[0];d&&d.body&&!s.description&&y("description",d.body),ne&&y("into",ne.name)},[b]),(0,K.useEffect)(()=>{s.from&&s.into&&s.from===s.into&&(H&&H!==s.from?y("into",H):y("into",""))},[s.from,s.into,H]),(0,K.useEffect)(()=>{y("from",""),y("into",""),y("description",""),y("reviewers",[]),y("assignees",[]),y("labels",[]),y("projects",[]),y("milestone","")},[s.repository]),(0,A.jsxs)(I.Form,{actions:(0,A.jsx)(I.ActionPanel,{children:(0,A.jsx)(I.Action.SubmitForm,{onSubmit:p,title:"Create Pull Request"})}),enableDrafts:!0,isLoading:N,children:[(0,A.jsx)(I.Form.Dropdown,{...c.repository,title:"Repository",storeValue:!0,children:t?.map(d=>(0,A.jsx)(I.Form.Dropdown.Item,{title:d.nameWithOwner,value:d.id,icon:{source:d.owner.avatarUrl,mask:I.Image.Mask.Circle}},d.id))}),(0,A.jsx)(I.Form.Dropdown,{...c.from,title:"From",isLoading:de,throttle:!0,onSearchTextChange:a,children:P?P.map(d=>d?(0,A.jsx)(I.Form.Dropdown.Item,{title:d.name,value:d.name},d?.id):null):null}),(0,A.jsx)(I.Form.Dropdown,{...c.into,title:"Into",storeValue:!0,isLoading:Se,throttle:!0,onSearchTextChange:u,children:L?L.map(d=>d?(0,A.jsx)(I.Form.Dropdown.Item,{title:d.name,value:d.name},d?.id):null):null}),(0,A.jsx)(I.Form.Checkbox,{...c.draft,label:"As draft"}),ye&&(0,A.jsx)(I.Form.Checkbox,{...c.autoMerge,label:"Enable auto-merge"}),ye&&s.autoMerge&&re.length>1&&(0,A.jsx)(I.Form.Dropdown,{...c.autoMergeMethod,title:"Auto-merge Method",children:re.map(d=>(0,A.jsx)(I.Form.Dropdown.Item,{title:Me(d),value:d},d))}),(0,A.jsx)(I.Form.Separator,{}),(0,A.jsx)(I.Form.TextField,{...c.title,title:"Title",placeholder:"Pull request title"}),(0,A.jsx)(I.Form.TextArea,{...c.description,placeholder:"Pull request description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,A.jsx)(I.Form.TagPicker,{...c.reviewers,title:"Reviewers",children:Ce?.map(d=>{if(!d)return null;let D=h(d);return(0,A.jsx)(I.Form.TagPicker.Item,{icon:D.icon,title:D.text,value:d.id},d.id)})}),(0,A.jsx)(I.Form.TagPicker,{...c.assignees,title:"Assignees",children:Y?.map(d=>{if(!d)return null;let D=h(d);return(0,A.jsx)(I.Form.TagPicker.Item,{icon:D.icon,title:D.text,value:d.id},d.id)})}),(0,A.jsx)(I.Form.TagPicker,{...c.labels,title:"Labels",children:De?.map(d=>d?(0,A.jsx)(I.Form.TagPicker.Item,{title:d.name,value:d.id,icon:{source:I.Icon.Dot,tintColor:d.color}},d.id):null)}),(0,A.jsx)(I.Form.TagPicker,{...c.projects,title:"Projects",children:X?.map(d=>d?(0,A.jsx)(I.Form.TagPicker.Item,{title:d.title,value:d.id},d.id):null)}),(0,A.jsxs)(I.Form.Dropdown,{...c.milestone,title:"Milestone",children:[(0,A.jsx)(I.Form.Dropdown.Item,{value:"",title:"None"}),oe?.map(d=>d?(0,A.jsx)(I.Form.Dropdown.Item,{title:d.title,value:d.id},d.id):null)]})]})}var Ur=Vt(kt);0&&(module.exports={PullRequestForm});
