"use strict";var fr=Object.create;var Xe=Object.defineProperty;var Dr=Object.getOwnPropertyDescriptor;var _r=Object.getOwnPropertyNames;var xr=Object.getPrototypeOf,Ur=Object.prototype.hasOwnProperty;var vr=(e,r)=>{for(var t in r)Xe(e,t,{get:r[t],enumerable:!0})},Yt=(e,r,t,o)=>{if(r&&typeof r=="object"||typeof r=="function")for(let n of _r(r))!Ur.call(e,n)&&n!==t&&Xe(e,n,{get:()=>r[n],enumerable:!(o=Dr(r,n))||o.enumerable});return e};var Le=(e,r,t)=>(t=e!=null?fr(xr(e)):{},Yt(r||!e||!e.__esModule?Xe(t,"default",{value:e,enumerable:!0}):t,e)),hr=e=>Yt(Xe({},"__esModule",{value:!0}),e);var To={};vr(To,{default:()=>ho});module.exports=hr(To);var Mt=require("@raycast/api"),mt=require("@raycast/utils"),Ae=require("react");var ra=require("@octokit/rest"),na=require("@raycast/api"),oa=require("@raycast/utils"),ia=require("graphql-request");var I=Le(require("graphql-tag")),qe=I.default`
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
`,Tr=I.default`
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
  ${qe}
`,ie=I.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,Ve=I.default`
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
  ${ie}
`,Ne=I.default`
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
  ${Ve}
  ${qe}
  ${ie}
`,wr=I.default`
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
  ${Ve}
  ${qe}
  ${ie}
`,Xt=I.default`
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
`,Zt=I.default`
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
`,Jt=I.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Or=I.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,ea=I.default`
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
  ${Ve}
  ${Or}
`,At=I.default`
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
  ${qe}
  ${Ve}
  ${ie}
`,Br=I.default`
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
  ${qe}
  ${Ve}
  ${ie}
`,Lr=I.default`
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
`,ta=I.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,Pt=I.default`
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
`,qr=I.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Vr=I.default`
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
`,Nr=I.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Fr=I.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,kr=I.default`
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
  ${Tr}
`,jr=I.default`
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
`,zr=I.default`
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
  ${ie}
`,Gr=I.default`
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
`,Hr=I.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${wr}
`,$r=I.default`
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
  ${Ne}
`,Qr=I.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${Ne}
`,Wr=I.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Kr=I.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Yr=I.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Xr=I.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Zr=I.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Jr=I.default`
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
  ${Ne}
`,en=I.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Xt}
`,tn=I.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Zt}
`,an=I.default`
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
  ${Xt}
  ${Zt}
`,rn=I.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Jt}
`,nn=I.default`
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
  ${Jt}
`,on=I.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,sn=I.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${ea}
`,un=I.default`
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
  ${At}
`,pn=I.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Br}
`,ln=I.default`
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
  ${ie}
`,cn=I.default`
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
`,yn=I.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Lr}
`,dn=I.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Sn=I.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,bn=I.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,In=I.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,gn=I.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Mn=I.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,mn=I.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Rn=I.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,An=I.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Pn=I.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,En=I.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Cn=I.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,fn=I.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Dn=I.default`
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
`,_n=I.default`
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
  ${At}
`,xn=I.default`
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
  ${Pt}
`,Un=I.default`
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
  ${Pt}
`,vn=I.default`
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
`,hn=I.default`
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
`,Tn=I.default`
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
  ${ta}
  ${ie}
`,wn=I.default`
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
  ${ta}
`,On=I.default`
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
  ${Ne}
`,Bn=I.default`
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
  ${qr}
`,Ln=I.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,qn=I.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Vn=I.default`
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
  ${Pt}
`,Nn=I.default`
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
  ${ie}
  ${ea}
`,Fn=I.default`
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
  ${ie}
`,kn=I.default`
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
`,jn=I.default`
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
  ${At}
  ${Ne}
`,zn=(e,r,t,o)=>e();function aa(e,r=zn){return{createLinkedBranch(t,o,n){return r(a=>e.request({document:Vr,variables:t,requestHeaders:{...o,...a},signal:n}),"createLinkedBranch","mutation",t)},createRef(t,o,n){return r(a=>e.request({document:Nr,variables:t,requestHeaders:{...o,...a},signal:n}),"createRef","mutation",t)},deleteLinkedBranch(t,o,n){return r(a=>e.request({document:Fr,variables:t,requestHeaders:{...o,...a},signal:n}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,o,n){return r(a=>e.request({document:kr,variables:t,requestHeaders:{...o,...a},signal:n}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,o,n){return r(a=>e.request({document:jr,variables:t,requestHeaders:{...o,...a},signal:n}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,o,n){return r(a=>e.request({document:zr,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,o,n){return r(a=>e.request({document:Gr,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryProjectsForIssues","query",t)},issueDetails(t,o,n){return r(a=>e.request({document:Hr,variables:t,requestHeaders:{...o,...a},signal:n}),"issueDetails","query",t)},searchIssues(t,o,n){return r(a=>e.request({document:$r,variables:t,requestHeaders:{...o,...a},signal:n}),"searchIssues","query",t)},issueByNumber(t,o,n){return r(a=>e.request({document:Qr,variables:t,requestHeaders:{...o,...a},signal:n}),"issueByNumber","query",t)},closeIssue(t,o,n){return r(a=>e.request({document:Wr,variables:t,requestHeaders:{...o,...a},signal:n}),"closeIssue","mutation",t)},reopenIssue(t,o,n){return r(a=>e.request({document:Kr,variables:t,requestHeaders:{...o,...a},signal:n}),"reopenIssue","mutation",t)},changeIssueAssignees(t,o,n){return r(a=>e.request({document:Yr,variables:t,requestHeaders:{...o,...a},signal:n}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,o,n){return r(a=>e.request({document:Xr,variables:t,requestHeaders:{...o,...a},signal:n}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,o,n){return r(a=>e.request({document:Zr,variables:t,requestHeaders:{...o,...a},signal:n}),"addIssueToProject","mutation",t)},createIssue(t,o,n){return r(a=>e.request({document:Jr,variables:t,requestHeaders:{...o,...a},signal:n}),"createIssue","mutation",t)},searchIssueMentions(t,o,n){return r(a=>e.request({document:en,variables:t,requestHeaders:{...o,...a},signal:n}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,o,n){return r(a=>e.request({document:tn,variables:t,requestHeaders:{...o,...a},signal:n}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,o,n){return r(a=>e.request({document:an,variables:t,requestHeaders:{...o,...a},signal:n}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,o,n){return r(a=>e.request({document:rn,variables:t,requestHeaders:{...o,...a},signal:n}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,o,n){return r(a=>e.request({document:nn,variables:t,requestHeaders:{...o,...a},signal:n}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,o,n){return r(a=>e.request({document:on,variables:t,requestHeaders:{...o,...a},signal:n}),"changeProjectStatus","mutation",t)},projectDetails(t,o,n){return r(a=>e.request({document:sn,variables:t,requestHeaders:{...o,...a},signal:n}),"projectDetails","query",t)},searchPullRequests(t,o,n){return r(a=>e.request({document:un,variables:t,requestHeaders:{...o,...a},signal:n}),"searchPullRequests","query",t)},pullRequestDetails(t,o,n){return r(a=>e.request({document:pn,variables:t,requestHeaders:{...o,...a},signal:n}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,o,n){return r(a=>e.request({document:ln,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,o,n){return r(a=>e.request({document:cn,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,o,n){return r(a=>e.request({document:yn,variables:t,requestHeaders:{...o,...a},signal:n}),"pullRequestCommits","query",t)},closePullRequest(t,o,n){return r(a=>e.request({document:dn,variables:t,requestHeaders:{...o,...a},signal:n}),"closePullRequest","mutation",t)},reopenPullRequest(t,o,n){return r(a=>e.request({document:Sn,variables:t,requestHeaders:{...o,...a},signal:n}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,o,n){return r(a=>e.request({document:bn,variables:t,requestHeaders:{...o,...a},signal:n}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,o,n){return r(a=>e.request({document:In,variables:t,requestHeaders:{...o,...a},signal:n}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,o,n){return r(a=>e.request({document:gn,variables:t,requestHeaders:{...o,...a},signal:n}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,o,n){return r(a=>e.request({document:Mn,variables:t,requestHeaders:{...o,...a},signal:n}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,o,n){return r(a=>e.request({document:mn,variables:t,requestHeaders:{...o,...a},signal:n}),"addPullRequestToProject","mutation",t)},requestReview(t,o,n){return r(a=>e.request({document:Rn,variables:t,requestHeaders:{...o,...a},signal:n}),"requestReview","mutation",t)},mergePullRequest(t,o,n){return r(a=>e.request({document:An,variables:t,requestHeaders:{...o,...a},signal:n}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,o,n){return r(a=>e.request({document:Pn,variables:t,requestHeaders:{...o,...a},signal:n}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,o,n){return r(a=>e.request({document:En,variables:t,requestHeaders:{...o,...a},signal:n}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,o,n){return r(a=>e.request({document:Cn,variables:t,requestHeaders:{...o,...a},signal:n}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,o,n){return r(a=>e.request({document:fn,variables:t,requestHeaders:{...o,...a},signal:n}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,o,n){return r(a=>e.request({document:Dn,variables:t,requestHeaders:{...o,...a},signal:n}),"createPullRequest","mutation",t)},initPullRequest(t,o,n){return r(a=>e.request({document:_n,variables:t,requestHeaders:{...o,...a},signal:n}),"initPullRequest","mutation",t)},searchRepositories(t,o,n){return r(a=>e.request({document:xn,variables:t,requestHeaders:{...o,...a},signal:n}),"searchRepositories","query",t)},myLatestRepositories(t,o,n){return r(a=>e.request({document:Un,variables:t,requestHeaders:{...o,...a},signal:n}),"myLatestRepositories","query",t)},milestonesForRepository(t,o,n){return r(a=>e.request({document:vn,variables:t,requestHeaders:{...o,...a},signal:n}),"milestonesForRepository","query",t)},commentsForPullRequest(t,o,n){return r(a=>e.request({document:hn,variables:t,requestHeaders:{...o,...a},signal:n}),"commentsForPullRequest","query",t)},dataForRepository(t,o,n){return r(a=>e.request({document:Tn,variables:t,requestHeaders:{...o,...a},signal:n}),"dataForRepository","query",t)},searchRepositoryBranches(t,o,n){return r(a=>e.request({document:wn,variables:t,requestHeaders:{...o,...a},signal:n}),"searchRepositoryBranches","query",t)},repositoryIssues(t,o,n){return r(a=>e.request({document:On,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryIssues","query",t)},repositoryReleases(t,o,n){return r(a=>e.request({document:Bn,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryReleases","query",t)},addStar(t,o,n){return r(a=>e.request({document:Ln,variables:t,requestHeaders:{...o,...a},signal:n}),"addStar","mutation",t)},removeStar(t,o,n){return r(a=>e.request({document:qn,variables:t,requestHeaders:{...o,...a},signal:n}),"removeStar","mutation",t)},myStarredRepositories(t,o,n){return r(a=>e.request({document:Vn,variables:t,requestHeaders:{...o,...a},signal:n}),"myStarredRepositories","query",t)},getViewer(t,o,n){return r(a=>e.request({document:Nn,variables:t,requestHeaders:{...o,...a},signal:n}),"getViewer","query",t)},getViewerStats(t,o,n){return r(a=>e.request({document:Fn,variables:t,requestHeaders:{...o,...a},signal:n}),"getViewerStats","query",t)},getViewerStatsDetails(t,o,n){return r(a=>e.request({document:kn,variables:t,requestHeaders:{...o,...a},signal:n}),"getViewerStatsDetails","query",t)},widgetItem(t,o,n){return r(a=>e.request({document:jn,variables:t,requestHeaders:{...o,...a},signal:n}),"widgetItem","query",t)}}}var Et=null,Ct=null,sa=null,Gn=(0,na.getPreferenceValues)();function Hn({token:e,type:r}){let t=r==="personal"?`token ${e}`:`bearer ${e}`;sa=e,Et=aa(new ia.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),Ct=new ra.Octokit({auth:e})}var ua=oa.OAuthService.github({personalAccessToken:Gn.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Hn});function P(){if(!Et||!Ct)throw new Error("GitHub clients not initialized");return{github:Et,octokit:Ct,token:sa}}var Me=require("@raycast/api"),$n=Le(require("react")),la=require("react/jsx-runtime");function Qn(e){let r=e.min||1,t=e.max||100,o=e.default||10,a=(0,Me.getPreferenceValues)()[e.name]||"",d=Number(a);return isNaN(d)||d<r||d>t?o:d}function pa(){return Math.min(Qn({name:"numberOfResults",default:50}),25)}var De=require("@raycast/api"),Re=require("date-fns");var Fe=require("@raycast/api");function q(e){return e?{icon:{source:e.avatarUrl??Fe.Icon.Person,mask:Fe.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:Fe.Icon.Person,text:"Unknown"}}var b=require("@raycast/api"),gr=require("@raycast/utils");function x(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var je=require("node:child_process"),da=require("node:fs"),ft=require("node:os"),Sa=require("node:util"),F=require("@raycast/api"),ba=require("@raycast/utils");function ca(e,r){let t=(r??"").split(/\s+/).map(n=>/^(?:user|org):(.+)$/i.exec(n)?.[1]?.toLowerCase()).filter(n=>!!n);if(t.length===0)return!0;let o=e.split("/")[0]?.toLowerCase();return t.includes(o)}var Ia=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:F.Color.PrimaryText},shortcut:F.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:F.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:F.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:F.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:F.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:F.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:F.Color.PrimaryText}}],Wn=25;async function ga(e){let{application:r,baseClonePath:t,repositoryCloneProtocol:o}=(0,F.getPreferenceValues)(),n=`${t}/${e.name}`,a=n.replace(/^~/,(0,ft.homedir)()),d=r?["-a",r.path,a]:[a],u=await(0,F.showToast)({title:`Opening ${e.name}`,message:`at ${n}`,style:F.Toast.Style.Animated});if(!(0,da.existsSync)(n.replace("~",(0,ft.homedir)())))try{(0,je.execFileSync)("git",ze(e.nameWithOwner,o),{cwd:t})}catch(i){u.style=F.Toast.Style.Failure,u.title="Error while cloning the repository",u.message=x(i),console.error(i);return}try{(0,je.execFileSync)("open",d)}catch(i){u.style=F.Toast.Style.Failure,u.title="Error while opening the repository",u.message=x(i),console.error(i);return}u.title="Code editor launched!",u.style=F.Toast.Style.Success}function Ma(e,r){let[t,o]=(0,ba.useCachedState)("history",[]);function n(i){let l=[i,...t?.filter(p=>p.id!==i.id)??[]].slice(0,Wn);o(l)}function a(i){o(l=>(l??[]).map(p=>p.id===i.id?{...p,viewerHasStarred:i.viewerHasStarred,stargazerCount:i.stargazerCount}:p))}function d(i){o(l=>(l??[]).filter(p=>p.id!==i.id))}let u=t;return e&&(u=u.filter(i=>i.nameWithOwner.toLowerCase().includes(e.toLowerCase()))),r&&(u=u.filter(i=>ca(i.nameWithOwner,r))),{data:u,visitRepository:n,updateRepository:a,removeRepository:d}}var Kn=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],_t=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],Yn=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],Ko=Kn[0].value,ma=_t[0].value,Yo=Yn[0].value,Ra=["https","ssh"],Aa={https:"HTTPS",ssh:"SSH"},Ze=["git","gh"],Je={git:"Git",gh:"GitHub CLI"},Pa=(e,r,t)=>{let o=t?.gitFlags?.join(" ")??"",n=(t?.targetDir??"").replace(/"/g,'\\"'),a=at(e,r),d=`git clone ${o} ${a}`;return n&&(d+=` "${n}"`),d},ze=(e,r,t)=>{let o=t?.gitFlags??[],n=t?.targetDir??"",a=["clone",...o,at(e,r)];return n&&a.push(n),a},et=(e,r)=>{let t=r?.gitFlags??[],o=r?.targetDir??"",n=["repo","clone",e];return o&&n.push(o),t.length>0&&n.push("--",...t),n},Dt=(0,Sa.promisify)(je.execFile),Xn=["/gh","\\gh","/gh.exe","\\gh.exe"],ke="\x1B",ya="\x07",Zn=new RegExp(`${ke}][^${ya}${ke}]*(?:${ya}|${ke}\\\\)`,"g"),Jn=new RegExp(`${ke}\\[[0-9;?]*[A-Za-z]`,"g"),eo=new RegExp(`${ke}\\([0-9A-Za-z]`,"g");function to(e){let r=e.replace(Zn,"").replace(Jn,"").replace(eo,"");for(let t of r.split(/\r?\n/)){let o=t.trim();if(!(!o||/^(alias|builtin|function)\s/i.test(o))&&Xn.some(n=>o.endsWith(n)))return o}}async function ao(){let e=process.env.SHELL;if(e)for(let r of["-l","-i"])try{let{stdout:t}=await Dt(e,[r,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),o=to(t.toString());if(o)return o}catch{}return"gh"}async function tt(){let e=await ao();try{await Dt(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await Dt(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var at=(e,r)=>r==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;function Ea(e,r,t=""){if(!r)return e;let o=g=>g.replace(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\//,"https://github.com/$1/$2/blob/"),n=r.slice(0,r.lastIndexOf("/")+1),a=t?r.slice(0,r.length-t.length):n,d=o(n),u=o(a),i=g=>/^[a-z][a-z0-9+.-]*:/i.test(g)||g.startsWith("//")||g.startsWith("#"),l=(g,S,A)=>{let C=g.trim();if(!C||i(C))return g;try{return C.startsWith("/")?new URL(C.replace(/^\/+/,""),A).toString():new URL(C,S).toString()}catch{return g}},p="((?:\\([^)]*\\)|[^()\\s])+)([^)]*)",c=new RegExp(`!\\[([^\\]]*)\\]\\(${p}\\)`,"g"),M=new RegExp(`(?<!!)\\[([^\\]]+)\\]\\(${p}\\)`,"g");return e.replace(c,(g,S,A,C)=>`![${S}](${l(A,n,a)}${C})`).replace(M,(g,S,A,C)=>`[${S}](${l(A,d,u)}${C})`).replace(/(<img[^>]+src=["'])([^"']+)(["'])/gi,(g,S,A,C)=>`${S}${l(A,n,a)}${C}`).replace(/(<a[^>]+href=["'])([^"']+)(["'])/gi,(g,S,A,C)=>`${S}${l(A,d,u)}${C}`)}var Ca=require("child_process"),fa=Le(require("path")),Da=require("util"),B=require("@raycast/api"),se=require("@raycast/utils"),_a=require("react");var G=require("react/jsx-runtime");function xt({repository:e}){let{octokit:r}=P(),{application:t,baseClonePath:o,repositoryCloneProtocol:n}=(0,B.getPreferenceValues)(),{data:a,isLoading:d}=(0,se.useCachedPromise)(async c=>(await r.repos.listBranches({owner:c.owner.login,repo:c.name})).data.map(g=>g.name),[e]),{itemProps:u,handleSubmit:i,setValue:l,values:p}=(0,se.useForm)({initialValues:{clonePath:o?[o]:[],cloneProtocol:n,cloneTool:"git"},async onSubmit(c){let M=e.name,g=fa.default.join(c.clonePath[0],M);await(0,B.showToast)({title:`Cloning ${e.nameWithOwner} to ${g}`,style:B.Toast.Style.Animated});let S=c.branch?["-b",c.branch]:[],A=(0,Da.promisify)(Ca.execFile),C="gh";if(c.cloneTool==="gh"){let m=await tt();if(!m.available){m.reason==="not-installed"?await(0,se.showFailureToast)(void 0,{title:"GitHub CLI is not installed",message:"Install it with `brew install gh` or visit https://cli.github.com, then try again."}):await(0,se.showFailureToast)(void 0,{title:"GitHub CLI is not authenticated",message:"Run `gh auth login` in your terminal to authenticate, then try again."});return}C=m.executable}try{c.cloneTool==="gh"?await A(C,et(e.nameWithOwner,{gitFlags:S,targetDir:g})):await A("git",ze(e.nameWithOwner,c.cloneProtocol,{gitFlags:S,targetDir:g})),await(0,B.showToast)({style:B.Toast.Style.Success,title:"Repository cloned successfully",primaryAction:{title:"Open Repository",async onAction(){await A("open",t?["-a",t.path,g]:[g]),await(0,B.closeMainWindow)()}}})}catch(m){if(m instanceof Error&&m.message.includes("Repository not found")){await(0,se.showFailureToast)(m,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS."});return}if(m instanceof Error&&m.message.includes("already exists")){await(0,se.showFailureToast)(m,{title:"The repository already exists",message:"Please choose a different directory to clone the repository."});return}await(0,se.showFailureToast)(m,{title:"Failed cloning repository"})}}});return(0,_a.useEffect)(()=>{let c=a?.find(g=>g==="main"),M=a?.find(g=>g==="master");(c||M)&&l("branch",c??M??"")},[a]),(0,G.jsxs)(B.Form,{isLoading:d,navigationTitle:`Clone ${e.nameWithOwner}`,actions:(0,G.jsx)(B.ActionPanel,{children:(0,G.jsx)(B.Action.SubmitForm,{title:"Clone and Open Repository",onSubmit:i})}),children:[(0,G.jsx)(B.Form.Dropdown,{...u.cloneTool,title:"Clone Tool",children:Ze.map(c=>(0,G.jsx)(B.Form.Dropdown.Item,{value:c,title:Je[c]},c))}),(0,G.jsx)(B.Form.Description,{title:"Clone Location",text:o?`Starts at your Default Clone Path (${o}). Choose another directory to override it for this clone.`:"Choose the directory where the repository should be cloned. Set a Default Clone Path in extension preferences to reuse a directory."}),(0,G.jsx)(B.Form.FilePicker,{...u.clonePath,title:"Clone Path",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,G.jsx)(B.Form.Dropdown,{...u.branch,title:"Branch Name",children:a?.map(c=>(0,G.jsx)(B.Form.Dropdown.Item,{value:c,title:c},c))}),p.cloneTool==="gh"?(0,G.jsx)(B.Form.Description,{title:"Authentication",text:"Cloning uses your existing GitHub CLI (gh) authentication and git protocol configuration. Run `gh auth login` in your terminal if you are not authenticated."}):(0,G.jsx)(G.Fragment,{children:(0,G.jsx)(B.Form.Dropdown,{...u.cloneProtocol,title:"Repository Clone Protocol",storeValue:!0,children:Ra.map(c=>(0,G.jsx)(B.Form.Dropdown.Item,{value:c,title:Aa[c]},c))})})]})}var rt=require("fs"),Ut=Le(require("path")),k=require("@raycast/api"),ve=require("@raycast/utils"),xa=require("react");var Se=require("react/jsx-runtime");function vt({repository:e}){let{octokit:r,token:t}=P(),{data:o,isLoading:n}=(0,ve.useCachedPromise)(async i=>(await r.repos.listBranches({owner:i.owner.login,repo:i.name})).data.map(p=>p.name),[e]),{itemProps:a,handleSubmit:d,setValue:u}=(0,ve.useForm)({async onSubmit(i){let l=e.url+"/archive/refs/heads/"+i.branch+".zip";await(0,k.showToast)({title:`Downloading ${e.nameWithOwner}`,style:k.Toast.Style.Animated});try{let p;if(e.isPrivate&&t){let m=`https://api.github.com/repos/${e.owner.login}/${e.name}/zipball/${i.branch}`;p=await fetch(m,{headers:{Authorization:`token ${t}`,Accept:"application/vnd.github.v3+json"},redirect:"follow"})}else p=await fetch(l);if(!p.ok)throw new Error(`HTTP error! status: ${p.status}`);let M=await(await p.blob()).arrayBuffer(),g=new Uint8Array(M),S=`${e.name}-${i.branch.replaceAll("/","-")}.zip`,A=Ut.default.join(i.downloadPath[0],S),C=1;for(;(0,rt.existsSync)(A);)S=`${`${e.name}-${i.branch.replaceAll("/","-")}`} (${C}).zip`,A=Ut.default.join(i.downloadPath[0],S),C++;(0,rt.writeFileSync)(A,g),await(0,k.showToast)({style:k.Toast.Style.Success,title:"Downloaded repository successfully",message:e.name,primaryAction:{title:"Show in Finder",async onAction(){await(0,k.showInFinder)(A)}}})}catch(p){await(0,ve.showFailureToast)(p,{title:"Failed downloading repository",message:p instanceof Error?p.message:"Unknown error"});return}},validation:{downloadPath:i=>{if(!i||i.length===0)return"Please select a download path"},branch:i=>{if(!i||i.trim()==="")return"Please select a branch"}}});return(0,xa.useEffect)(()=>{let i=o?.find(p=>p==="main"),l=o?.find(p=>p==="master");(i||l)&&u("branch",i??l??"")},[o]),(0,Se.jsxs)(k.Form,{isLoading:n,navigationTitle:`Download ${e.nameWithOwner} as ZIP`,actions:(0,Se.jsx)(k.ActionPanel,{children:(0,Se.jsx)(k.Action.SubmitForm,{title:"Download ZIP",onSubmit:d})}),children:[(0,Se.jsx)(k.Form.Description,{title:"ZIP Download",text:"Downloads a branch as a ZIP archive. To create a Git clone, use 'Clone with Options' instead."}),(0,Se.jsx)(k.Form.FilePicker,{...a.downloadPath,title:"ZIP Save Location",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,Se.jsx)(k.Form.Dropdown,{...a.branch,title:"Branch Name",children:o?.map(i=>(0,Se.jsx)(k.Form.Dropdown.Item,{value:i,title:i},i))})]})}var H=require("@raycast/api"),ut=require("@raycast/utils"),wt=require("react");var T=require("@raycast/api");function nt(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}var he={CHANGES_REQUESTED:{icon:"XMarkCircle",color:"Red",text:"Changes Requested",tooltip:"Changes requested"},APPROVED:{icon:"CheckCircle",color:"Green",text:"Approved",tooltip:"Approved"},COMMENTED:{icon:"Message",color:"Blue",text:"Commented",tooltip:"Reviewed (commented)"},REVIEW_REQUIRED:{icon:"Eye",color:"Yellow",text:"Review Required",tooltip:"Review required"}};function Ua(e){return e?e.__typename==="Bot"||!!e.login?.toLowerCase().endsWith("[bot]"):!1}function Te(e){return e?e.toLowerCase():null}function va(e,r){if(!e||!r)return!1;if(e.id&&r.id&&e.id===r.id)return!0;let t=Te(e.login),o=Te(r.login);return!!(t&&o&&t===o)}function ot(e){if(e.reviewDecision==="CHANGES_REQUESTED")return he.CHANGES_REQUESTED;if(e.reviewDecision==="APPROVED")return he.APPROVED;let r=(e.latestOpinionatedReviews?.nodes??[]).filter(i=>i!=null),t=!1,o=!1,n=new Set,a=new Set;for(let i of r){if(i.state==="CHANGES_REQUESTED")t=!0;else if(i.state==="APPROVED")o=!0;else continue;i.author?.id&&n.add(i.author.id);let l=Te(i.author?.login);l&&a.add(l)}return t?he.CHANGES_REQUESTED:e.reviewDecision==null&&o?he.APPROVED:(e.latestReviews?.nodes??[]).filter(i=>i!=null).some(i=>{if(i.state!=="COMMENTED"||!i.author||va(i.author,e.author)||Ua(i.author)||i.author.id&&n.has(i.author.id))return!1;let l=Te(i.author.login);return!(l&&a.has(l))})?he.COMMENTED:e.reviewDecision==="REVIEW_REQUIRED"||(e.reviewRequests?.totalCount??0)>0?he.REVIEW_REQUIRED:null}function ha(e){let r=[],t=[],o=[],n=[],a=new Set,d=new Set,u=p=>{if(!p)return!1;if(p.id&&a.has(p.id))return!0;let c=Te(p.login);return!!(c&&d.has(c))},i=p=>{if(!p)return;p.id&&a.add(p.id);let c=Te(p.login);c&&d.add(c)};for(let p of e.reviewRequests?.nodes??[]){let c=p?.requestedReviewer;if(!c||!("id"in c)||!c.id)continue;let M;"userName"in c&&(M=c.userName),"teamName"in c&&(M=c.teamName);let g;"githubUsername"in c&&(g=c.githubUsername);let S;"userAvatarURL"in c&&(S=c.userAvatarURL),"teamAvatarURL"in c&&(S=c.teamAvatarURL);let A={id:c.id,name:M,login:g,avatarUrl:S};u(A)||(i(A),n.push(A))}let l=0;for(let p of e.latestOpinionatedReviews?.nodes??[]){if(!p||p.state!=="CHANGES_REQUESTED"&&p.state!=="APPROVED"||u(p.author))continue;i(p.author);let c={id:p.author?.id??p.author?.login??`unknown-reviewer-${++l}`,name:p.author?.name,login:p.author?.login,avatarUrl:p.author?.avatarUrl};p.state==="CHANGES_REQUESTED"?r.push(c):t.push(c)}for(let p of e.latestReviews?.nodes??[])!p||p.state!=="COMMENTED"||!p.author||va(p.author,e.author)||Ua(p.author)||u(p.author)||(i(p.author),o.push({id:p.author.id??p.author.login??`unknown-commenter-${++l}`,name:p.author.name,login:p.author.login,avatarUrl:p.author.avatarUrl}));return{changesRequested:r,approved:t,commented:o,pending:n}}function Ta(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let r=e;throw new Error(`Unknown merge method: ${r}`)}}}function Ge(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:T.Color.Purple},text:"Merged",color:T.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:T.Color.Red},text:"Closed",color:T.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:T.Color.SecondaryText},text:"Draft",color:T.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:T.Color.Orange},text:"In Merge Queue",color:T.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:T.Color.Green},text:"Open",color:T.Color.Green}}function it(e){return q(e.author)}function wa(e){let r=e.comments.totalCount,t=e.reviews?.nodes?.reduce((n,a)=>n+(a?.bodyText===""?0:1),0)??0,o=e.reviewThreads.nodes?.map(n=>n?.comments.totalCount??0).reduce((n,a)=>n+a,0)??0;return r+t+o}function st(e){let r=nt(e);return r?{icon:T.Icon[r.icon],tooltip:`Checks: ${r.text}`}:null}function Oa(e){switch(e){case"added":return{icon:{source:T.Icon.PlusCircle,tintColor:T.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:T.Icon.MinusCircle,tintColor:T.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:T.Icon.ArrowRight,tintColor:T.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:T.Icon.CopyClipboard,tintColor:T.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:T.Icon.Circle,tintColor:T.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:T.Icon.Pencil,tintColor:T.Color.Orange},tooltip:"Changed"};default:return{icon:{source:T.Icon.Pencil,tintColor:T.Color.Orange},tooltip:"Modified"}}}var ht=400;function Ba(e){let r=e.split(`
`);return r.length<=ht?{patch:e,remainingLines:0}:{patch:r.slice(0,ht).join(`
`),remainingLines:r.length-ht}}function La(e){let r=ot(e);return r?{icon:{source:T.Icon[r.icon],tintColor:T.Color[r.color]},tooltip:r.tooltip}:null}var qa=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Va="sort:updated-desc";function ue(e){return[...new Map(e.map(r=>[r.id,r])).values()]}function Na(e){return e?.filter(r=>typeof r=="object"&&r!==null&&"id"in r)??[]}function re(e,r,{suffix:t="s",withNumber:o=!1}={}){let n=`${r}${e!==1?t:""}`;return o?`${e} ${n}`:n}var pe=require("date-fns"),Tt=[{title:"Latest Activity",value:"sort:latest"},{title:"Date Created",value:"sort:date_created"},{title:"Top: Past Day",value:"sort:top created:>=1d"},{title:"Top: Past Week",value:"sort:top created:>=1w"},{title:"Top: Past Month",value:"sort:top created:>=1m"},{title:"Top: Past Year",value:"sort:top created:>=1y"},{title:"Top: All",value:"sort:top"}],Fa=Tt[0].value,ka=e=>{let r=new Date,t,o=e.match(/sort:top created:>=(\d+)([dwmy])/);if(!o)return e;let n=parseInt(o[1],10);switch(o[2]){case"d":t=(0,pe.subDays)(r,n);break;case"w":t=(0,pe.subWeeks)(r,n);break;case"m":t=(0,pe.subMonths)(r,n);break;case"y":t=(0,pe.subYears)(r,n);break;default:throw new Error("Unsupported time unit")}return`sort:top created:>=${(0,pe.format)(t,"yyyy-MM-dd")}`};var X=require("@raycast/api"),za=require("date-fns");var K=require("@raycast/api"),le=require("react/jsx-runtime"),me=({sortQuery:e,setSortQuery:r,data:t})=>r?(0,le.jsxs)(K.ActionPanel.Submenu,{title:"Sort by",icon:K.Icon.ArrowUp,shortcut:K.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:o})=>!o.startsWith("sort:reaction")).map(({title:o,value:n})=>(0,le.jsx)(ja,{title:o,value:n,sortQuery:e??"",setSortQuery:r},n||"relevance")),t.some(({value:o})=>o.startsWith("sort:reaction"))&&(0,le.jsx)(K.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:o})=>o.startsWith("sort:reaction")).map(({title:o,value:n})=>(0,le.jsx)(ja,{title:o,value:n,sortQuery:e??"",setSortQuery:r},n))})]}):(0,le.jsx)(le.Fragment,{}),ja=({title:e,value:r,sortQuery:t,setSortQuery:o})=>(0,le.jsx)(K.Action,{title:e,icon:t===r?{source:K.Icon.CheckCircle,tintColor:K.Color.Green}:K.Icon.Circle,onAction:()=>o(r)});var Pe=require("react/jsx-runtime");function no(e){let r=e.category?.name?`Category: ${e.category?.name}`:"Unknown",t=e.category?.emojiHTML;if(!t)return{value:{source:e.repository?.owner?.avatarUrl},tooltip:r};let n=(()=>{let a=/fallback-src="(.*)"/,d=t.match(a);if(d)return d[1]})();return n&&{value:{source:n},tooltip:r}}function Ga(e){let r=e.discussion,t=q(r.author);return(0,Pe.jsx)(X.List.Item,{icon:no(r),title:r.title,subtitle:r.repository?.nameWithOwner,accessories:[{icon:r.answer?{source:X.Icon.Checkmark,tintColor:X.Color.Green}:void 0,tooltip:r.answer?"Answered":void 0},{icon:X.Icon.ArrowUp,text:`${r.upvoteCount}`,tooltip:`${r.upvoteCount} Upvotes`},{text:r.comments?`${r.comments.totalCount}`:void 0,icon:r.comments?X.Icon.SpeechBubble:void 0,tooltip:r.comments?`Comments: ${r.comments.totalCount}`:void 0},...r.publishedAt?[{date:new Date(r.publishedAt),tooltip:(0,za.format)(new Date(r.publishedAt),"EEEE d MMMM yyyy 'at' HH:mm")}]:[],{icon:t.icon,tooltip:t.text}],actions:(0,Pe.jsxs)(X.ActionPanel,{children:[(0,Pe.jsx)(X.Action.OpenInBrowser,{url:r.url}),(0,Pe.jsx)(X.ActionPanel.Section,{children:(0,Pe.jsx)(me,{data:Tt,...e})})]})})}var J=require("react/jsx-runtime"),oo=20;function io(e){return(0,J.jsxs)(H.List.Dropdown,{tooltip:"Filter",value:e.value,onChange:e.onChange,children:[(0,J.jsx)(H.List.Dropdown.Item,{value:"",title:"All",icon:H.Icon.SpeechBubble}),(0,J.jsx)(H.List.Dropdown.Item,{value:"answered",title:"Answered",icon:{source:H.Icon.Checkmark,tintColor:H.Color.Green}}),(0,J.jsx)(H.List.Dropdown.Item,{value:"unanswered",title:"Unanswered",icon:H.Icon.Circle}),(0,J.jsx)(H.List.Dropdown.Item,{value:"locked",title:"Locked",icon:H.Icon.Lock}),(0,J.jsx)(H.List.Dropdown.Item,{value:"unlocked",title:"Unlocked",icon:H.Icon.LockUnlocked})]})}function Ha(e){let{github:r}=P(),[t,o]=(0,wt.useState)(""),[n,a]=(0,wt.useState)(""),[d,u]=(0,ut.useCachedState)("sort-query",Fa,{cacheNamespace:"github-repo-discussion"}),i=n.length>0?`is:${n}`:"",l=e.repository&&e.repository.length>0?`repo:${e.repository}`:"",{data:p,isLoading:c,pagination:M}=(0,ut.useCachedPromise)((S,A,C)=>async m=>{let U=await r.searchDiscussions({query:`${l} ${A} ${ka(C)} ${S}`.replace(/\s+/g," ").trim(),numberOfItems:oo,after:m.page>0?m.cursor:void 0});return{data:U.searchDiscussions.nodes?.map(f=>f)??[],hasMore:U.searchDiscussions.pageInfo.hasNextPage,cursor:U.searchDiscussions.pageInfo.endCursor??void 0}},[t,i,d]),g=ue(p??[]);return(0,J.jsx)(H.List,{isLoading:c,onSearchTextChange:o,navigationTitle:e.repository,throttle:!0,pagination:M,searchBarAccessory:(0,J.jsx)(io,{value:n,onChange:a}),children:(0,J.jsx)(H.List.Section,{title:"Discussions",subtitle:`${g.length}`,children:g.map(S=>(0,J.jsx)(Ga,{discussion:S,sortQuery:d,setSortQuery:u},S.id))})})}var ne=require("@raycast/api"),Qe=require("@raycast/utils"),er=require("react");var be=require("@raycast/api");function pt(e){return e.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:be.Color.SecondaryText},text:"Closed as not planned",color:be.Color.Purple}:e.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:be.Color.Purple},text:"Closed as completed",color:be.Color.Purple}:e.closed?{icon:{source:"issue-closed.svg",tintColor:be.Color.Purple},text:"Closed",color:be.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:be.Color.Green},text:"Open",color:be.Color.Green}}function lt(e){return q(e.author)}var $a=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Qa="sort:updated-desc",so=/\brepo:([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\b/i,uo=/(?:https?:\/\/github\.com\/)?([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)(?:\/issues\/|#)(\d+)\b/i,po=/\b(?:repo|author|assignee|mentions|commenter|involves|team|label|milestone|project|status|head|base|language|is|type|state|user|org|sort|archived|no|review|draft|created|updated|closed|linked|in|comments|interactions|reactions):[^\s]+/gi;function Wa(e,r){let t=e.match(uo);if(t)return{owner:t[1],name:t[2],issueNumber:Number.parseInt(t[3],10)};let o=e.match(so),n=r?.replace(/^repo:/,""),a=o?`${o[1]}/${o[2]}`:n?.includes("/")?n:null;if(!a)return null;let u=e.replace(po," ").replace(/\s+/g," ").trim().match(/^#?(\d+)$/)??e.match(/(?:^|\s)#(\d+)(?:\s|$)/);if(!u)return null;let[i,l]=a.split("/");return!i||!l?null:{owner:i,name:l,issueNumber:Number.parseInt(u[1],10)}}function Ka(e){return e.replace(/(^|\s)#(\d+)(?=\s|$)/g,"$1$2").trim()}var Ie=require("@raycast/api"),Ja=require("date-fns");var y=require("@raycast/api"),ct=require("@raycast/utils"),yt=require("react");var Ya=require("@raycast/utils");function Ee(){let{github:e}=P(),{data:r}=(0,Ya.useCachedPromise)(async()=>(await e.getViewer()).viewer);return r}var D=require("react/jsx-runtime");function He({issue:e,mutateList:r,mutateDetail:t,children:o,setSortQuery:n,sortQuery:a}){let{github:d}=P(),u=Ee();async function i(){r&&await r(),t&&await t()}async function l(){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:`Reopening issue #${e.number}`}),await d.reopenIssue({nodeId:e.id}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:`Issue #${e.number} is now open`})}catch(f){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed reopening issue",message:x(f)})}}async function p(){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:`Closing issue #${e.number} as completed`}),await d.closeIssue({nodeId:e.id,stateReason:"COMPLETED"}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:`Issue #${e.number} closed as completed`})}catch(f){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed closing issue as completed",message:x(f)})}}async function c(){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:`Closing issue #${e.number} as not planned`}),await d.closeIssue({nodeId:e.id,stateReason:"NOT_PLANNED"}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:`Issue #${e.number} closed as not planned`})}catch(f){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed closing issue as not planned",message:x(f)})}}async function M(f){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Assigning to me"});let L=e.assignees.nodes?.filter(w=>!!w).map(w=>w?.id)??[];await d.changeIssueAssignees({issueId:e.id,assigneeIds:[...L,f]}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Assigned to me"})}catch(L){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed assigning to me",message:x(L)})}}async function g(f){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Un-assigning from me"});let L=e.assignees.nodes?.filter(w=>!!w).map(w=>w?.id)??[];await d.changeIssueAssignees({issueId:e.id,assigneeIds:L?.filter(w=>w!==f)}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Un-assigned from me"})}catch(L){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed un-assigning from me",message:x(L)})}}async function S(){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:`Creating branch for issue #${e.number}`});let f=e.repository.defaultBranchRef?.target?.oid;if(!f)throw new Error("Repository default branch commit SHA is unavailable");let w=(await d.createLinkedBranch({input:{issueId:e.id,oid:f}})).createLinkedBranch?.linkedBranch?.ref?.name;await i(),w&&await(0,y.showToast)({style:y.Toast.Style.Success,title:`${w} is created`,primaryAction:{title:"Copy Branch Name",shortcut:y.Keyboard.Shortcut.Common.Copy,onAction:()=>y.Clipboard.copy(w)}})}catch(f){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed creating a branch",message:x(f)})}}async function A(f,L){if(await(0,y.confirmAlert)({icon:y.Icon.Trash,title:"Delete the branch",message:`${L} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:y.Alert.ActionStyle.Destructive}}))try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Deleting a branch"}),await d.deleteLinkedBranch({input:{linkedBranchId:f}}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Deleted the branch"})}catch(w){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed deleting the branch",message:x(w)})}}let C=q(u),m=e.assignees.nodes?.some(f=>f?.isViewer),U=e.linkedBranches?.nodes?.length?e.linkedBranches.nodes[0]:null;return(0,D.jsxs)(y.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[o,(0,D.jsx)(y.Action.OpenInBrowser,{url:e.url}),(0,D.jsxs)(y.ActionPanel.Section,{children:[u?(0,D.jsx)(y.Action,{title:m?"Unassign from Me":"Assign to Me",icon:C.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>m?g(u.id):M(u.id)}):null,(0,D.jsx)(lo,{issue:e,mutate:i}),(0,D.jsx)(co,{issue:e,mutate:i}),U?null:(0,D.jsx)(y.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:y.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>S()}),(0,D.jsx)(yo,{issue:e,mutate:i})]}),(0,D.jsx)(y.ActionPanel.Section,{children:e.closed?(0,D.jsx)(y.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:y.Color.Green},onAction:l}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(y.Action,{title:"Close Issue as Completed",style:y.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:y.Color.Red},onAction:p}),(0,D.jsx)(y.Action,{title:"Close Issue as Not Planned",style:y.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:y.Color.Red},onAction:c}),U?(0,D.jsx)(y.Action,{title:"Delete Issue Branch",style:y.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:y.Color.Red},onAction:()=>A(U?.id||"",U.ref?.name??"")}):null]})}),(0,D.jsxs)(y.ActionPanel.Section,{children:[(0,D.jsx)(y.Action.CopyToClipboard,{content:e.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,D.jsx)(y.Action.CopyToClipboard,{content:e.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,D.jsx)(y.Action.CopyToClipboard,{content:e.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,D.jsx)(y.Action.CopyToClipboard,{content:`[${e.title}](${e.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),U?.ref?.name?(0,D.jsx)(y.Action.CopyToClipboard,{content:U.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,D.jsxs)(y.ActionPanel.Section,{children:[(0,D.jsx)(me,{data:$a,sortQuery:a,setSortQuery:n}),(0,D.jsx)(y.Action,{icon:y.Icon.ArrowClockwise,title:"Refresh",onAction:i,shortcut:y.Keyboard.Shortcut.Common.Refresh})]})]})}function lo({issue:e,mutate:r}){let{github:t}=P(),[o,n]=(0,yt.useState)(!1),{data:a,isLoading:d}=(0,ct.useCachedPromise)(async i=>t.repositoryCollaboratorsForIssues({owner:i.repository.owner.login,name:i.repository.name,issueNumber:i.number}),[e],{execute:o});async function u({id:i,text:l}){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Adding assignee",message:l});let p=a?.repository?.issue?.assignees.nodes?.filter(c=>!!c).map(c=>c?.id)??[];await t.changeIssueAssignees({issueId:e.id,assigneeIds:[...p,i]}),await r(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Added assignee",message:l})}catch(p){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed adding assignee",message:x(p)})}}return(0,D.jsx)(y.ActionPanel.Submenu,{title:"Add Assignee",icon:y.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>n(!0),children:d?(0,D.jsx)(y.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(i=>{if(!i)return null;let l=q(i);return(0,D.jsx)(y.Action,{title:l.text,icon:l.icon,onAction:()=>u({id:i.id,text:l.text})},i.id)})})}function co({issue:e,mutate:r}){let{github:t}=P(),[o,n]=(0,yt.useState)(!1),{data:a,isLoading:d}=(0,ct.useCachedPromise)(async i=>t.repositoryProjectsForIssues({owner:i.repository.owner.login,name:i.repository.name,issueNumber:i.number}),[e],{execute:o});async function u({id:i,text:l}){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Adding to project",message:l}),await t.addIssueToProject({issueId:e.id,projectId:i}),await r(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Added to project",message:l})}catch(p){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed adding to project",message:x(p)})}}return(0,D.jsx)(y.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:y.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>n(!0),children:d?(0,D.jsx)(y.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(i=>i?(0,D.jsx)(y.Action,{title:i.title,onAction:()=>u({id:i.id,text:i.title})},i.id):null)})}function yo({issue:e,mutate:r}){let{github:t}=P(),[o,n]=(0,yt.useState)(!1),{data:a,isLoading:d}=(0,ct.useCachedPromise)(async l=>t.milestonesForRepository({owner:l.repository.owner.login,name:l.repository.name}),[e],{execute:o});async function u(){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Removing milestone"}),await t.changeIssueMilestone({issueId:e.id,milestoneId:null}),await r(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Removed milestone"})}catch(l){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed removing milestone",message:x(l)})}}async function i({id:l,text:p}){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Setting milestone",message:p}),await t.changeIssueMilestone({issueId:e.id,milestoneId:l}),await r(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Milestone set",message:p})}catch(c){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed setting milestone",message:x(c)})}}return(0,D.jsx)(y.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:y.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>n(!0),children:d?(0,D.jsx)(y.Action,{title:"Loading\u2026"}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(y.Action,{title:"No Milestone",onAction:()=>u()}),a?.repository?.milestones?.nodes?.map(l=>l?(0,D.jsx)(y.Action,{title:l.title,onAction:()=>i({id:l.id,text:l.title}),autoFocus:e.milestone?.id===l.id},l.id):null)]})})}var j=require("@raycast/api"),Xa=require("@raycast/utils"),Za=require("date-fns");var z=require("react/jsx-runtime");function Ot({initialIssue:e,mutateList:r,isRoot:t=!1}){let{github:o}=P(),n=Ee(),{data:a,isLoading:d,mutate:u}=(0,Xa.useCachedPromise)(async M=>(await o.issueDetails({nodeId:M})).node,[e.id],{initialData:e}),i=`# ${a.title}`;a?.body&&(i+=`

${a.body}`);let l=pt(a),p=lt(a),c=a.linkedBranches.nodes?.length?a.linkedBranches.nodes[0]?.ref?.name:null;return(0,z.jsx)(j.Detail,{isLoading:d,markdown:i,navigationTitle:t?void 0:`#${a.number}`,metadata:(0,z.jsxs)(j.Detail.Metadata,{children:[(0,z.jsx)(j.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,z.jsx)(j.Detail.Metadata.TagList,{title:"Status",children:(0,z.jsx)(j.Detail.Metadata.TagList.Item,{...l})}),c?(0,z.jsx)(j.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:j.Color.PrimaryText},text:c}):null,a.updatedAt?(0,z.jsx)(j.Detail.Metadata.Label,{title:"Updated",text:(0,Za.format)(new Date(a.updatedAt),"dd MMM")}):null,(0,z.jsx)(j.Detail.Metadata.Label,{title:"Author",...p}),a.assignees&&a.assignees.totalCount>0?(0,z.jsx)(j.Detail.Metadata.TagList,{title:re(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(M=>{if(!M)return null;let g=q(M);return(0,z.jsx)(j.Detail.Metadata.TagList.Item,{...g},M.id)})}):null,a.labels&&a.labels.totalCount>0?(0,z.jsx)(j.Detail.Metadata.TagList,{title:re(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(M=>M?(0,z.jsx)(j.Detail.Metadata.TagList.Item,{text:M.name,color:M.color},M.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,z.jsx)(j.Detail.Metadata.TagList,{title:re(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(M=>M?(0,z.jsx)(j.Detail.Metadata.TagList.Item,{text:M.title},M.id):null)}):null,a.milestone?(0,z.jsx)(j.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,z.jsx)(He,{issue:a,viewer:n,mutateList:r,mutateDetail:u})})}var $e=require("react/jsx-runtime");function Bt({issue:e,viewer:r,mutateList:t,sortQuery:o,setSortQuery:n}){let a=new Date(e.updatedAt),d=lt(e),u=pt(e),i=[{date:a,tooltip:`Updated: ${(0,Ja.format)(a,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:d.icon,tooltip:`Author: ${d.text}`}];e.comments.totalCount>0&&i.unshift({text:`${e.comments.totalCount}`,icon:Ie.Icon.Bubble}),e.linkedBranches?.nodes?.length&&i.unshift({icon:{source:"branch.svg",tintColor:Ie.Color.SecondaryText},tooltip:e.linkedBranches.nodes[0]?.ref?.name});let l=[`${e.number}`];return e.author?.login&&l.push(e.author.login),(0,$e.jsx)(Ie.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:u.icon,tooltip:`Status: ${u.text}`},keywords:l,accessories:i,actions:(0,$e.jsx)(He,{issue:e,mutateList:t,viewer:r,sortQuery:o,setSortQuery:n,children:(0,$e.jsx)(Ie.Action.Push,{title:"Show Details",icon:Ie.Icon.Sidebar,target:(0,$e.jsx)(Ot,{initialIssue:e,viewer:r,mutateList:t})})})},e.id)}var ce=require("react/jsx-runtime"),So=20;function bo(e){return(0,ce.jsxs)(ne.List.Dropdown,{tooltip:"Status",value:e.value,onChange:r=>e.onChange(r),children:[(0,ce.jsx)(ne.List.Dropdown.Item,{value:"open",title:"Open",icon:{source:"issue-open.svg",tintColor:ne.Color.Green}}),(0,ce.jsx)(ne.List.Dropdown.Item,{value:"closed",title:"Closed",icon:{source:"issue-closed.svg",tintColor:ne.Color.Purple}}),(0,ce.jsx)(ne.List.Dropdown.Item,{value:"all",title:"All",icon:{source:"issue-open.svg",tintColor:ne.Color.PrimaryText}})]})}function tr(e){let{github:r}=P(),[t,o]=(0,er.useState)(""),[n,a]=(0,Qe.useCachedState)("status-filter","open",{cacheNamespace:"github-repo-issue"}),[d,u]=(0,Qe.useCachedState)("sort-query",Qa,{cacheNamespace:"github-repo-issue"}),i=e.repo&&e.repo.length>0?`repo:${e.repo}`:"",{data:l,isLoading:p,mutate:c,pagination:M}=(0,Qe.useCachedPromise)((S,A,C)=>async m=>{let U=C==="all"?"":`is:${C}`,f=Wa(S,e.repo);if(f&&m.page===0)try{let xe=(await r.issueByNumber(f)).repository?.issue,Ue=C==="all"||(C==="closed"?xe?.closed:!xe?.closed);if(xe&&Ue)return{data:[xe],hasMore:!1}}catch{}let L=await r.searchIssues({query:`is:issue ${U} ${A} ${i} ${Ka(S)}`.replace(/\s+/g," ").trim(),numberOfItems:So,after:m.page>0?m.cursor:void 0});return{data:L.search.nodes?.map(w=>w)??[],hasMore:L.search.pageInfo.hasNextPage,cursor:L.search.pageInfo.endCursor??void 0}},[t,d,n]),g=ue(l??[]);return(0,ce.jsx)(ne.List,{isLoading:p,onSearchTextChange:o,navigationTitle:e.repo,searchBarPlaceholder:"Filter by title or #123",throttle:!0,pagination:M,searchBarAccessory:(0,ce.jsx)(bo,{value:n,onChange:a}),children:(0,ce.jsx)(ne.List.Section,{title:"Issues",subtitle:`${g.length}`,children:g.map(S=>(0,ce.jsx)(Bt,{issue:S,mutateList:c,sortQuery:d,setSortQuery:u},S.id))})})}var W=require("@raycast/api"),Ye=require("@raycast/utils"),yr=require("react");var Z=require("@raycast/api"),jt=require("date-fns"),cr=require("react");var s=require("@raycast/api"),Oe=require("@raycast/utils"),we=require("react");var V=require("@raycast/api"),dt=require("@raycast/utils");var ye=require("react/jsx-runtime");function Lt({pullRequest:e,mutate:r}){let{github:t}=P(),{pop:o}=(0,V.useNavigation)(),{handleSubmit:n,itemProps:a}=(0,dt.useForm)({async onSubmit(d){try{await(0,V.showToast)({style:V.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:d.comment,event:d.event}),await r(),o(),await(0,V.showToast)({style:V.Toast.Style.Success,title:"Review added"})}catch(u){await(0,V.showToast)({style:V.Toast.Style.Failure,title:"Failed to add review",message:x(u)})}},validation:{comment:dt.FormValidation.Required}});return(0,ye.jsxs)(V.Form,{actions:(0,ye.jsx)(V.ActionPanel,{children:(0,ye.jsx)(V.Action.SubmitForm,{title:"Submit",icon:V.Icon.Plus,onSubmit:n})}),children:[(0,ye.jsx)(V.Form.TextArea,{...a.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,ye.jsxs)(V.Form.Dropdown,{...a.event,title:"Review Type",children:[(0,ye.jsx)(V.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,ye.jsx)(V.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,ye.jsx)(V.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var rr=require("node:child_process"),qt=require("node:fs"),nr=Le(require("node:path")),or=require("node:util"),v=require("@raycast/api"),Ce=require("@raycast/utils");function ar(e,r){let t=e.trim(),o=/^[^@/\s]+@github\.com:(.+)$/i.exec(t),n,a;if(o)n="ssh",a=o[1];else{let u;try{u=new URL(t)}catch{return}if(u.hostname.toLowerCase()!=="github.com")return;if(u.protocol==="ssh:")n="ssh";else if(u.protocol==="https:")n="https";else return;a=u.pathname}return a.replace(/^\/+|\/+$/g,"").replace(/\.git$/i,"").toLowerCase()===r.toLowerCase()?n:void 0}var ge=require("react/jsx-runtime");function St(e){return{title:"Copy Error",onAction:()=>v.Clipboard.copy(e)}}function Vt({pullRequest:e}){let{repositoryCloneProtocol:r}=(0,v.getPreferenceValues)(),{itemProps:t,handleSubmit:o}=(0,Ce.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(n){let a=e.repository.name,d=e.repository.nameWithOwner,u=nr.default.join(n.clonePath[0],a),i=(0,or.promisify)(rr.execFile);try{await(0,v.showToast)({title:`Checking out PR #${e.number}`,style:v.Toast.Style.Animated});let l;if(n.checkoutTool==="gh"){let p=await tt();if(!p.available){let c=p.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,Ce.showFailureToast)(c,{title:p.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:St(c)});return}(0,qt.existsSync)(u)||(await(0,v.showToast)({title:`Cloning ${d}`,message:`to ${u}`,style:v.Toast.Style.Animated}),await i(p.executable,et(d,{targetDir:u}))),await(0,v.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:v.Toast.Style.Animated}),await i(p.executable,["pr","checkout",String(e.number),"--repo",d],{cwd:u}),l=`Checked out PR #${e.number} in ${a}`}else{(0,qt.existsSync)(u)||(await(0,v.showToast)({title:`Cloning ${d}`,message:`to ${u}`,style:v.Toast.Style.Animated}),await i("git",ze(d,r,{targetDir:u}))),await(0,v.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:v.Toast.Style.Animated});let p=await i("git",["config","--get-all","remote.origin.url"],{cwd:u}).then(({stdout:g})=>g.split(`
`)[0].trim()).catch(()=>""),c=ar(p,d)==="ssh"?"ssh":r,M=at(d,c);await i("git",["fetch",M,`refs/pull/${e.number}/head`],{cwd:u}),await i("git",["switch","--detach","FETCH_HEAD"],{cwd:u}),l=`Checked out PR #${e.number} (detached HEAD)`}await(0,v.open)(u),await(0,v.popToRoot)(),await(0,v.showHUD)(l)}catch(l){let p=l instanceof Error?l.message:String(l);if(p.includes("Repository not found")){await(0,Ce.showFailureToast)(l,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:St(p)});return}if(p.includes("already exists")){await(0,Ce.showFailureToast)(l,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:St(p)});return}await(0,Ce.showFailureToast)(l,{title:"Failed checking out pull request",primaryAction:St(p)})}}});return(0,ge.jsxs)(v.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,ge.jsx)(v.ActionPanel,{children:(0,ge.jsx)(v.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:o})}),children:[(0,ge.jsx)(v.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,ge.jsx)(v.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,ge.jsx)(v.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:Ze.map(n=>(0,ge.jsx)(v.Form.Dropdown.Item,{value:n,title:Je[n]},n))})]})}var $=require("@raycast/api"),ir=require("@raycast/utils"),bt=require("date-fns");var ee=require("react/jsx-runtime");function Nt({pullRequest:e}){let{github:r}=P(),{data:t,isLoading:o,pagination:n}=(0,ir.useCachedPromise)(d=>async({cursor:u})=>{let l=(await r.pullRequestCommits({nodeId:d.id,numberOfItems:25,before:u})).node,p=l.commits.nodes?.filter(c=>c!=null)??[];return p.sort((c,M)=>{let g=c.commit.authoredDate,S=M.commit.authoredDate;return(0,bt.compareDesc)(new Date(g),new Date(S))}),{data:p,hasMore:l.commits.pageInfo.hasPreviousPage,cursor:l.commits.pageInfo.startCursor??void 0}},[e]),a=[...new Map((t??[]).map(d=>[d.commit.id,d])).values()];return(0,ee.jsx)($.List,{navigationTitle:`#${e.number} Commits`,isLoading:o,pagination:n,children:a.map(d=>{let u=d.commit,i=new Date(u.authoredDate),l=[{date:i,tooltip:(0,bt.format)(i,"EEEE d MMMM yyyy 'at' HH:mm")}];if(u.statusCheckRollup?.state){let c=st(u.statusCheckRollup.state);c&&l.unshift(c)}let p;if(u.author){let c={source:u.author.avatarUrl,mask:$.Image.Mask.Circle};p=u.author.name?{value:c,tooltip:u.author.name}:c}return(0,ee.jsx)($.List.Item,{title:u.message,subtitle:{value:u.abbreviatedOid,tooltip:u.oid},accessories:l,...p?{icon:p}:{},actions:(0,ee.jsxs)($.ActionPanel,{children:[(0,ee.jsx)($.Action.OpenInBrowser,{title:"Open Commit in Browser",url:u.url}),(0,ee.jsx)($.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:u.treeUrl}),(0,ee.jsxs)($.ActionPanel.Section,{children:[(0,ee.jsx)($.Action.CopyToClipboard,{content:u.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,ee.jsx)($.Action.CopyToClipboard,{content:u.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,ee.jsx)($.Action.CopyToClipboard,{content:u.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,ee.jsx)($.Action.CopyToClipboard,{content:u.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},u.id)})})}var ur=require("node:crypto"),N=require("@raycast/api"),It=require("@raycast/utils");var Q=require("react/jsx-runtime"),sr=100,Io=4;function Ft({pullRequest:e}){let{octokit:r}=P(),{data:t,isLoading:o,pagination:n}=(0,It.useCachedPromise)((u,i,l)=>async({page:p})=>{let{data:c}=await r.pulls.listFiles({owner:u,repo:i,pull_number:l,per_page:sr,page:p+1});return{data:c,hasMore:c.length===sr}},[e.repository.owner.login,e.repository.name,e.number],{async onError(u){await(0,It.showFailureToast)(u,{title:"Failed loading changed files"})}}),a=t??[],d="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,Q.jsxs)(N.List,{isLoading:o,isShowingDetail:o||a.length>0,pagination:n,navigationTitle:`#${e.number} Diff`,children:[(0,Q.jsx)(N.List.Section,{title:re(a.length,"file",{withNumber:!0}),subtitle:d,children:a.map(u=>{let i=Oa(u.status);return(0,Q.jsx)(N.List.Item,{title:u.filename,icon:{value:i.icon,tooltip:i.tooltip},subtitle:u.previous_filename?{value:u.previous_filename,tooltip:`${u.previous_filename} \u2192 ${u.filename}`}:void 0,accessories:[{text:{value:`+${u.additions}`,color:N.Color.Green}},{text:{value:`\u2212${u.deletions}`,color:N.Color.Red}}],detail:(0,Q.jsx)(N.List.Item.Detail,{markdown:go(u)}),actions:(0,Q.jsxs)(N.ActionPanel,{title:u.filename,children:[(0,Q.jsx)(N.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${mo(u.filename)}`}),(0,Q.jsx)(N.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,Q.jsxs)(N.ActionPanel.Section,{children:[(0,Q.jsx)(N.Action.CopyToClipboard,{content:u.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),u.patch?(0,Q.jsx)(N.Action.CopyToClipboard,{content:u.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},u.sha+u.filename)})}),(0,Q.jsx)(N.List.EmptyView,{icon:N.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,Q.jsx)(N.ActionPanel,{children:(0,Q.jsx)(N.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function go(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:r,remainingLines:t}=Ba(e.patch),o=Mo(r),n=`${o}diff
${r}
${o}`;return t===0?n:`${n}

_\u2026 truncated, ${re(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function Mo(e){let r=0;for(let[t]of e.matchAll(/`+/g))r=Math.max(r,t.length);return"`".repeat(Math.max(Io,r+1))}function mo(e){return(0,ur.createHash)("sha256").update(e).digest("hex")}var R=require("react/jsx-runtime");function We({pullRequest:e,viewer:r,mutateList:t,mutateDetail:o,children:n,sortQuery:a,setSortQuery:d}){let{github:u}=P();async function i(){t&&await t(),o&&await o()}async function l(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await u.reopenPullRequest({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed reopening pull request",message:x(O)})}}async function p(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await u.markPullRequestReadyForReview({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:x(O)})}}async function c(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await u.closePullRequest({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed closing pull request",message:x(O)})}}async function M(O){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await u.mergePullRequest({nodeId:e.id,method:O}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(ae){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed merging pull request",message:x(ae)})}}async function g(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await u.addPullRequestToMergeQueue({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:x(O)})}}async function S(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await u.removePullRequestFromMergeQueue({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:x(O)})}}async function A(O){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await u.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:O}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(ae){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed enabling auto-merge",message:x(ae)})}}async function C(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await u.disablePullRequestAutoMerge({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed disabling auto-merge",message:x(O)})}}async function m(O){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Assigning to me"});let ae=e.assignees.nodes?.filter(de=>!!de).map(de=>de?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...ae,O]}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Assigned to me"})}catch(ae){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed assigning to me",message:x(ae)})}}async function U(O){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Un-assigning from me"});let ae=e.assignees.nodes?.filter(de=>!!de).map(de=>de?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:ae?.filter(de=>de!==O)}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Un-assigned from me"})}catch(ae){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed un-assigning from me",message:x(ae)})}}let f=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",L=!e.closed&&!e.merged,w=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===r?.login:!1,xe=L&&e.isDraft&&w,Ue=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),Rt=L&&e.repository.autoMergeAllowed,Rr=f||Rt,Ar=q(r),Wt=e.assignees.nodes?.some(O=>O?.isViewer),{isOpenInBrowser:Pr}=(0,s.getPreferenceValues)(),Kt=(0,R.jsx)(s.Action.OpenInBrowser,{url:e.permalink}),[Er,Cr]=Pr?[Kt,n]:[n,Kt];return(0,R.jsxs)(s.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[Er,Cr,(0,R.jsx)(s.Action.Push,{icon:s.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,R.jsx)(Lt,{pullRequest:e,mutate:i})}),(0,R.jsx)(s.Action.Push,{icon:{source:"commit.svg",tintColor:s.Color.PrimaryText},title:"See Commits",shortcut:s.Keyboard.Shortcut.Common.Copy,target:(0,R.jsx)(Nt,{pullRequest:e})}),(0,R.jsx)(s.Action.Push,{icon:s.Icon.CodeBlock,title:"View Diff",shortcut:s.Keyboard.Shortcut.Common.RemoveAll,target:(0,R.jsx)(Ft,{pullRequest:e})}),(0,R.jsx)(s.Action.Push,{icon:s.Icon.Download,title:"Checkout Pull Request",shortcut:s.Keyboard.Shortcut.Common.OpenWith,target:(0,R.jsx)(Vt,{pullRequest:e})}),Rr&&(0,R.jsxs)(s.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,R.jsx)(R.Fragment,{children:e.isInMergeQueue?(0,R.jsx)(s.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>S()}):f?(0,R.jsx)(s.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>g()}):null}):f?(0,R.jsxs)(R.Fragment,{children:[e.repository.mergeCommitAllowed?(0,R.jsx)(s.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>M("MERGE")}):null,e.repository.squashMergeAllowed?(0,R.jsx)(s.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>M("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,R.jsx)(s.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>M("REBASE")}):null]}):null,Rt&&!e.autoMergeRequest&&Ue.length===1&&(0,R.jsx)(s.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},onAction:()=>A(Ue[0])}),Rt&&!e.autoMergeRequest&&Ue.length>1&&(0,R.jsx)(s.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},children:Ue.map(O=>(0,R.jsx)(s.Action,{title:Ta(O),onAction:()=>A(O)},O))}),L&&e.autoMergeRequest&&(0,R.jsx)(s.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},onAction:()=>C()})]}),(0,R.jsxs)(s.ActionPanel.Section,{children:[(0,R.jsx)(Ro,{pullRequest:e,mutate:i}),r?(0,R.jsx)(s.Action,{title:Wt?"Unassign from Me":"Assign to Me",icon:Ar.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>Wt?U(r.id):m(r.id)}):null,(0,R.jsx)(Ao,{pullRequest:e,mutate:i}),(0,R.jsx)(Po,{pullRequest:e,mutate:i}),(0,R.jsx)(Eo,{pullRequest:e,mutate:i}),(0,R.jsx)(Co,{pullRequest:e,mutate:i})]}),(0,R.jsxs)(s.ActionPanel.Section,{children:[xe?(0,R.jsx)(s.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>p()}):null,e.closed&&!e.merged?(0,R.jsx)(s.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:s.Color.PrimaryText},onAction:()=>l()}):null,e.closed?null:(0,R.jsx)(s.Action,{title:"Close Pull Request",style:s.Action.Style.Destructive,icon:s.Icon.XMarkCircle,onAction:()=>c()})]}),(0,R.jsxs)(s.ActionPanel.Section,{children:[(0,R.jsx)(s.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,R.jsx)(s.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,R.jsx)(s.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,R.jsx)(s.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,R.jsx)(s.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,R.jsxs)(s.ActionPanel.Section,{children:[(0,R.jsx)(me,{data:qa,sortQuery:a,setSortQuery:d}),(0,R.jsx)(s.Action,{icon:s.Icon.ArrowClockwise,title:"Refresh",onAction:i,shortcut:s.Keyboard.Shortcut.Common.Refresh})]})]})}function Ro({pullRequest:e,mutate:r}){let{github:t}=P(),[o,n]=(0,we.useState)(!1),[a,d]=(0,we.useState)(""),{data:u,isLoading:i}=(0,Oe.useCachedPromise)(async(p,c)=>t.repositoryCollaboratorsForPullRequests({owner:p.repository.owner.login,name:p.repository.name,pullRequestNumber:p.number,searchQuery:c}),[e,a],{execute:o});async function l({id:p,text:c}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Requesting review",message:c}),await t.requestReview({pullRequestId:e.id,collaboratorId:p}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Requested review",message:c})}catch(M){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed requesting review",message:x(M)})}}return(0,R.jsx)(s.ActionPanel.Submenu,{title:"Request Review",icon:s.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>n(!0),onSearchTextChange:d,isLoading:i,children:u?.repository?.collaborators?.nodes?.filter(p=>!p?.isViewer).map(p=>{if(!p)return null;let c=q(p);return(0,R.jsx)(s.Action,{title:c.text,icon:c.icon,onAction:()=>l({id:p.id,text:c.text})},p.id)})})}function Ao({pullRequest:e,mutate:r}){let{github:t}=P(),[o,n]=(0,we.useState)(!1),{data:a,isLoading:d}=(0,Oe.useCachedPromise)(async i=>t.repositoryCollaboratorsForPullRequests({owner:i.repository.owner.login,name:i.repository.name,pullRequestNumber:i.number}),[e],{execute:o});async function u({id:i,text:l}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Adding assignee",message:l});let p=a?.repository?.pullRequest?.assignees.nodes?.filter(c=>!!c).map(c=>c?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...p,i]}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Added assignee",message:l})}catch(p){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding assignee",message:x(p)})}}return(0,R.jsx)(s.ActionPanel.Submenu,{title:"Add Assignee",icon:s.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>n(!0),children:d?(0,R.jsx)(s.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(i=>{if(!i)return null;let l=q(i);return(0,R.jsx)(s.Action,{title:l.text,icon:l.icon,onAction:()=>u({id:i.id,text:l.text})},i.id)})})}function Po({pullRequest:e,mutate:r}){let{github:t}=P(),[o,n]=(0,we.useState)(!1),{data:a,isLoading:d}=(0,Oe.useCachedPromise)(async i=>t.repositoryProjectsForPullRequests({owner:i.repository.owner.login,name:i.repository.name,pullRequestNumber:i.number}),[e],{execute:o});async function u({id:i,text:l}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Adding to project",message:l}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:i}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Added to project",message:l})}catch(p){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding to project",message:x(p)})}}return(0,R.jsx)(s.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>n(!0),children:d?(0,R.jsx)(s.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(i=>i?(0,R.jsx)(s.Action,{title:i.title,onAction:()=>u({id:i.id,text:i.title})},i.id):null)})}function Eo({pullRequest:e,mutate:r}){let{github:t}=P(),[o,n]=(0,we.useState)(!1),{data:a,isLoading:d}=(0,Oe.useCachedPromise)(async l=>t.milestonesForRepository({owner:l.repository.owner.login,name:l.repository.name}),[e],{execute:o});async function u(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Removed milestone"})}catch(l){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed removing milestone",message:x(l)})}}async function i({id:l,text:p}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Setting milestone",message:p}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:l}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Milestone set",message:p})}catch(c){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed setting milestone",message:x(c)})}}return(0,R.jsx)(s.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>n(!0),children:d?(0,R.jsx)(s.Action,{title:"Loading\u2026"}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(s.Action,{title:"No Milestone",onAction:()=>u()}),a?.repository?.milestones?.nodes?.map(l=>l?(0,R.jsx)(s.Action,{title:l.title,onAction:()=>i({id:l.id,text:l.title}),autoFocus:e.milestone?.id===l.id},l.id):null)]})})}function Co({pullRequest:e}){let{github:r}=P(),{data:t,isLoading:o}=(0,Oe.useCachedPromise)(async n=>{let u=(await r.commentsForPullRequest({owner:n.repository.owner.login,name:n.repository.name,number:n.number}))?.repository?.pullRequest?.comments.nodes?.filter(p=>p?.author?.login==="vercel");return u?.length?u.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,R.jsx)(R.Fragment,{children:o?(0,R.jsx)(s.Action,{title:"Loading\u2026"}):t&&(0,R.jsx)(s.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:s.Color.PrimaryText}})})}var _=require("@raycast/api"),pr=require("@raycast/utils"),lr=require("date-fns");var h=require("react/jsx-runtime");function kt({initialPullRequest:e,mutateList:r,isRoot:t=!1}){let{github:o}=P(),n=Ee(),{data:a,isLoading:d,mutate:u}=(0,pr.useCachedPromise)(async S=>(await o.pullRequestDetails({nodeId:S})).node,[e.id],{initialData:e}),i=`# ${a.title}`;a?.body&&(i+=`

${a.body}`);let l=Ge(a),p=ot(a),c=nt(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),M=it(a),g=ha(a);return(0,h.jsx)(_.Detail,{isLoading:d,markdown:i,navigationTitle:t?void 0:`#${a.number}`,metadata:(0,h.jsxs)(_.Detail.Metadata,{children:[(0,h.jsx)(_.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,h.jsxs)(_.Detail.Metadata.TagList,{title:"Status",children:[(0,h.jsx)(_.Detail.Metadata.TagList.Item,{...l}),a.autoMergeRequest&&(0,h.jsx)(_.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:_.Color.Yellow})]}),p?(0,h.jsx)(_.Detail.Metadata.Label,{title:"Review",text:p.text,icon:{source:_.Icon[p.icon],tintColor:_.Color[p.color]}}):null,c?(0,h.jsx)(_.Detail.Metadata.Label,{title:"Checks",text:c.text,icon:_.Icon[c.icon]}):null,(0,h.jsx)(_.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,h.jsx)(_.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,h.jsx)(_.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,h.jsx)(_.Detail.Metadata.Label,{title:"Created",text:(0,lr.format)(new Date(a.createdAt),"dd MMM")}):null,(0,h.jsx)(_.Detail.Metadata.Label,{title:"Author",...M}),g.changesRequested.length>0?(0,h.jsx)(_.Detail.Metadata.TagList,{title:"Changes Requested",children:g.changesRequested.map(S=>(0,h.jsx)(_.Detail.Metadata.TagList.Item,{...q(S),color:_.Color.Red},S.id))}):null,g.approved.length>0?(0,h.jsx)(_.Detail.Metadata.TagList,{title:"Approved",children:g.approved.map(S=>(0,h.jsx)(_.Detail.Metadata.TagList.Item,{...q(S),color:_.Color.Green},S.id))}):null,g.commented.length>0?(0,h.jsx)(_.Detail.Metadata.TagList,{title:"Commented",children:g.commented.map(S=>(0,h.jsx)(_.Detail.Metadata.TagList.Item,{...q(S),color:_.Color.Blue},S.id))}):null,g.pending.length>0?(0,h.jsx)(_.Detail.Metadata.TagList,{title:"Pending Review",children:g.pending.map(S=>(0,h.jsx)(_.Detail.Metadata.TagList.Item,{...q(S),color:_.Color.Yellow},S.id))}):null,a.assignees&&a.assignees.totalCount>0?(0,h.jsx)(_.Detail.Metadata.TagList,{title:re(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(S=>{if(!S)return null;let A=q(S);return(0,h.jsx)(_.Detail.Metadata.TagList.Item,{...A},S.id)})}):null,a.labels&&a.labels.totalCount>0?(0,h.jsx)(_.Detail.Metadata.TagList,{title:re(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(S=>S?(0,h.jsx)(_.Detail.Metadata.TagList.Item,{text:S.name,color:S.color},S.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,h.jsx)(_.Detail.Metadata.TagList,{title:re(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(S=>S?(0,h.jsx)(_.Detail.Metadata.TagList.Item,{text:S.title},S.id):null)}):null,a.milestone?(0,h.jsx)(_.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,h.jsx)(We,{pullRequest:a,viewer:n,mutateList:r,mutateDetail:u})})}var Ke=require("react/jsx-runtime");function zt({pullRequest:e,viewer:r,mutateList:t,sortQuery:o,setSortQuery:n,showAuthor:a=!1}){let d=new Date(e.updatedAt),u=(0,cr.useMemo)(()=>wa(e),[e]),i=a?it(e):null,l=Ge(e),p=La(e),c=[{text:(0,jt.format)(d,"MMM dd"),tooltip:`Updated: ${(0,jt.format)(d,"EEEE d MMMM yyyy 'at' HH:mm")}`}];if(c.unshift({text:{value:`${u}`,color:u>0?Z.Color.PrimaryText:Z.Color.SecondaryText},icon:Z.Icon.Bubble}),c.unshift(p??{icon:{source:Z.Icon.Circle,tintColor:Z.Color.SecondaryText},tooltip:"No review requested"}),e.repository.autoMergeAllowed&&e.autoMergeRequest&&c.unshift({tag:{value:"Auto-merge",color:Z.Color.Yellow}}),e.commits.nodes){let g=e.commits.nodes[0]?.commit.statusCheckRollup?.state,S=g?st(g):null;S&&c.unshift(S)}i&&c.splice(c.length-1,0,{icon:i.icon,tooltip:`Author: ${i.text}`});let M=[`${e.number}`];return e.author?.login&&M.push(e.author.login),(0,Ke.jsx)(Z.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:l.icon,tooltip:`Status: ${l.text}`},keywords:M,accessories:c,actions:(0,Ke.jsx)(We,{pullRequest:e,viewer:r,mutateList:t,sortQuery:o,setSortQuery:n,children:(0,Ke.jsx)(Z.Action.Push,{title:"Show Details",icon:Z.Icon.Sidebar,target:(0,Ke.jsx)(kt,{initialPullRequest:e,viewer:r,mutateList:t})})})},e.id)}var te=require("react/jsx-runtime"),fo=20;function Do(e){return(0,te.jsxs)(W.List.Dropdown,{tooltip:"Status",value:e.value,onChange:r=>e.onChange(r),children:[(0,te.jsx)(W.List.Dropdown.Item,{value:"open",title:"Open",icon:{source:"pull-request-open.svg",tintColor:W.Color.Green}}),(0,te.jsx)(W.List.Dropdown.Item,{value:"merged",title:"Merged",icon:{source:"pull-request-merged.svg",tintColor:W.Color.Purple}}),(0,te.jsx)(W.List.Dropdown.Item,{value:"draft",title:"Draft",icon:{source:"pull-request-draft.svg",tintColor:W.Color.SecondaryText}}),(0,te.jsx)(W.List.Dropdown.Item,{value:"closed",title:"Closed",icon:{source:"pull-request-closed.svg",tintColor:W.Color.Red}}),(0,te.jsx)(W.List.Dropdown.Item,{value:"all",title:"All",icon:{source:"pull-request-open.svg",tintColor:W.Color.PrimaryText}})]})}function dr(e){let{github:r}=P(),[t,o]=(0,yr.useState)(""),[n,a]=(0,Ye.useCachedState)("status-filter","open",{cacheNamespace:"github-repo-pr"}),[d,u]=(0,Ye.useCachedState)("sort-query",Va,{cacheNamespace:"github-repo-pr"}),i=n==="all"?"":`is:${n}`,{data:l,isLoading:p,mutate:c,pagination:M}=(0,Ye.useCachedPromise)((S,A,C,m)=>async U=>{let f=S&&S.length>0?`repo:${S}`:"",L=await r.searchPullRequests({query:`is:pr ${m} ${f} ${C} archived:false ${A}`.replace(/\s+/g," ").trim(),numberOfItems:fo,after:U.page>0?U.cursor:void 0});return{data:L.search.edges?.map(w=>w?.node).filter(w=>w!=null)??[],hasMore:L.search.pageInfo.hasNextPage,cursor:L.search.pageInfo.endCursor??void 0}},[e.repo,t,d,i]),g=ue(l??[]);return(0,te.jsx)(W.List,{isLoading:p,onSearchTextChange:o,navigationTitle:e.repo,throttle:!0,pagination:M,searchBarAccessory:(0,te.jsx)(Do,{value:n,onChange:a}),children:(0,te.jsx)(W.List.Section,{title:"Pull Requests",subtitle:`${g.length}`,children:g.map(S=>(0,te.jsx)(zt,{showAuthor:!0,pullRequest:S,mutateList:c,sortQuery:d,setSortQuery:u},S.id))})})}var fe=require("@raycast/api");var Sr=require("@raycast/utils");var _o=/\.(md|markdown|mdown|mkdn?)$/i;function br(e){let{octokit:r}=P(),[t,o]=e.nameWithOwner.split("/");return(0,Sr.useCachedPromise)(async(n,a)=>{try{let{data:d}=await r.repos.getReadme({owner:n,repo:a});if(d.encoding!=="base64"||!d.content)return{markdown:"> This README is too large to preview here. Open the repository in your browser to read it.",found:!0};let u=Buffer.from(d.content,"base64").toString("utf-8");return{markdown:_o.test(d.name)?Ea(u,d.download_url??"",d.path):`\`\`\`
${u}
\`\`\``,found:!0}}catch(d){if(d.status===404)return{markdown:"",found:!1};throw d}},[t,o])}var Be=require("react/jsx-runtime");function Gt({repository:e}){let{data:r,isLoading:t}=br(e),o=r&&!r.found?`# ${e.nameWithOwner}

> This repository doesn't have a README.`:r?.markdown??"";return(0,Be.jsx)(fe.Detail,{isLoading:t,navigationTitle:`${e.nameWithOwner} \xB7 README`,markdown:o,actions:(0,Be.jsxs)(fe.ActionPanel,{title:e.nameWithOwner,children:[(0,Be.jsx)(fe.Action.OpenInBrowser,{url:e.url}),(0,Be.jsx)(fe.Action.CopyToClipboard,{content:e.url,title:"Copy Repository URL"})]})})}var Y=require("@raycast/api"),Ir=require("@raycast/utils");var oe=require("react/jsx-runtime"),xo=25;function Ht(e){let{github:r}=P(),[t,o]=e.repository.nameWithOwner.split("/"),{data:n,isLoading:a,pagination:d}=(0,Ir.useCachedPromise)((i,l)=>async p=>{let M=(await r.repositoryReleases({owner:i,name:l,numberOfItems:xo,after:p.page>0?p.cursor:void 0})).repository?.releases;return{data:M?.nodes?.filter(g=>g!=null)??[],hasMore:M?.pageInfo?.hasNextPage??!1,cursor:M?.pageInfo?.endCursor??void 0}},[t,o]),u=ue(n??[]);return(0,oe.jsx)(Y.List,{isLoading:a,navigationTitle:e.repository.nameWithOwner,pagination:d,children:u.map(i=>(0,oe.jsx)(Y.List.Item,{title:i.name||i.tagName,subtitle:i.tagName,actions:(0,oe.jsxs)(Y.ActionPanel,{title:i.tagName,children:[i.description&&(0,oe.jsx)(Y.Action.Push,{icon:Y.Icon.Eye,title:"View Release Detail",target:(0,oe.jsx)(Uo,{release:i})}),(0,oe.jsx)(Y.Action.OpenInBrowser,{url:i.url})]}),accessories:i.publishedAt?[{date:new Date(i.publishedAt),tooltip:`Published at: ${new Date(i.publishedAt).toLocaleString()}`}]:void 0},i.id))})}function Uo(e){return(0,oe.jsx)(Y.Detail,{markdown:e.release.description,actions:(0,oe.jsx)(Y.ActionPanel,{title:e.release.tagName,children:(0,oe.jsx)(Y.Action.OpenInBrowser,{url:e.release.url})})})}var E=require("react/jsx-runtime");function $t({repository:e,mutateList:r,onVisit:t,onUpdate:o,onRemove:n,setSortQuery:a,sortQuery:d,sortTypesData:u}){let{github:i}=P(),{baseClonePath:l,repositoryCloneProtocol:p,application:c}=(0,b.getPreferenceValues)(),{vscodeBuild:M}=(0,b.getPreferenceValues)(),g=M||"vscode";function S(m){let U={...e,viewerHasStarred:m,stargazerCount:Math.max(0,e.stargazerCount+(m?1:-1))};return o?.(U),U}async function A(){await(0,b.showToast)({style:b.Toast.Style.Animated,title:"Starring repository",message:e.name});try{await i.addStar({repositoryId:e.id});let m=S(!0);await r(void 0,{optimisticUpdate(U){return Array.isArray(U)?U.map(f=>f.id===m.id?{...f,...m}:f):U}}),await(0,b.showToast)({style:b.Toast.Style.Success,title:"Starred repository",message:e.name})}catch(m){await(0,b.showToast)({style:b.Toast.Style.Failure,title:"Failed starring repository",message:x(m)})}}async function C(){await(0,b.showToast)({style:b.Toast.Style.Animated,title:"Removing star from repository",message:e.name});try{await i.removeStar({repositoryId:e.id});let m=S(!1);await r(void 0,{optimisticUpdate(U){return Array.isArray(U)?U.map(f=>f.id===m.id?{...f,...m}:f):U}}),await(0,b.showToast)({style:b.Toast.Style.Success,title:"Removed star from repository",message:e.name})}catch(m){await(0,b.showToast)({style:b.Toast.Style.Failure,title:"Failed removing star from repository",message:x(m)})}}return(0,E.jsxs)(b.ActionPanel,{title:e.nameWithOwner,children:[(0,E.jsxs)(b.ActionPanel.Section,{children:[(0,E.jsx)(b.Action.OpenInBrowser,{url:e.url,onOpen:()=>t(e)}),(0,E.jsx)(b.ActionPanel.Submenu,{icon:b.Icon.Globe,title:"Open in Web IDE",shortcut:b.Keyboard.Shortcut.Common.Open,children:Ia.map(m=>(0,E.jsx)(b.Action.OpenInBrowser,{title:m.title,icon:m.icon||(0,gr.getFavicon)(m.baseUrl),url:m.baseUrl+e.nameWithOwner,shortcut:m.shortcut,onOpen:()=>t(e)},m.title))}),l&&c&&(0,E.jsx)(b.Action,{icon:b.Icon.Terminal,title:"Clone and Open (Default Path)",onAction:()=>{t(e),ga(e)},shortcut:{macOS:{modifiers:["cmd","opt"],key:"o"},Windows:{modifiers:["ctrl","alt"],key:"o"}}}),(0,E.jsx)(b.Action.Push,{icon:b.Icon.Terminal,title:"Clone with Options (Choose Path)",target:(0,E.jsx)(xt,{repository:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"c"},Windows:{modifiers:["ctrl","alt","shift"],key:"c"}},onPush:()=>t(e)}),(0,E.jsx)(b.Action.Push,{icon:b.Icon.Download,title:"Download as ZIP",target:(0,E.jsx)(vt,{repository:e}),shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onPush:()=>t(e)}),(0,E.jsx)(b.Action.OpenInBrowser,{icon:{source:"vscode.svg",tintColor:b.Color.PrimaryText},title:"Clone in VS Code",url:`${g}://vscode.git/clone?url=${e.url}`,shortcut:b.Keyboard.Shortcut.Common.Copy,onOpen:()=>t(e)}),e.viewerHasStarred?(0,E.jsx)(b.Action,{title:"Unstar",icon:b.Icon.Star,onAction:C,shortcut:b.Keyboard.Shortcut.Common.Pin}):(0,E.jsx)(b.Action,{title:"Star",icon:{source:"star-filled.svg",tintColor:b.Color.PrimaryText},onAction:A,shortcut:b.Keyboard.Shortcut.Common.Pin})]}),(0,E.jsxs)(b.ActionPanel.Section,{title:"Open in Raycast",children:[(0,E.jsx)(b.Action.Push,{title:"Show Readme",icon:b.Icon.Book,shortcut:{macOS:{modifiers:["cmd","opt"],key:"r"},Windows:{modifiers:["ctrl","alt"],key:"r"}},target:(0,E.jsx)(Gt,{repository:e}),onPush:()=>t(e)}),(0,E.jsx)(b.Action.Push,{title:"Show Issues",icon:{source:"issue-open.svg",tintColor:b.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"i"},Windows:{modifiers:["ctrl"],key:"i"}},target:(0,E.jsx)(tr,{repo:e.nameWithOwner}),onPush:()=>t(e)}),(0,E.jsx)(b.Action.Push,{title:"Show Pull Requests",icon:{source:"pull-request-open.svg",tintColor:b.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"m"},Windows:{modifiers:["ctrl"],key:"m"}},target:(0,E.jsx)(dr,{repo:e.nameWithOwner}),onPush:()=>t(e)}),(0,E.jsx)(b.Action.Push,{icon:b.Icon.List,title:"Show Releases",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,E.jsx)(Ht,{repository:e}),onPush:()=>t(e)}),(0,E.jsx)(b.Action.Push,{icon:b.Icon.SpeechBubble,title:"Show Discussions",shortcut:{macOS:{modifiers:["cmd","ctrl","opt"],key:"d"},Windows:{modifiers:["ctrl","alt"],key:"d"}},target:(0,E.jsx)(Ha,{repository:e.nameWithOwner}),onPush:()=>t(e)})]}),(0,E.jsxs)(b.ActionPanel.Section,{title:"Open in Browser",children:[(0,E.jsx)(b.Action.OpenInBrowser,{icon:{source:"pull-request-open.svg",tintColor:b.Color.PrimaryText},title:"Open Pull Requests",url:`${e.url}/pulls`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>t(e)}),(0,E.jsx)(b.Action.OpenInBrowser,{icon:{source:"issue-open.svg",tintColor:b.Color.PrimaryText},title:"Open Issues",url:`${e.url}/issues`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onOpen:()=>t(e)}),(0,E.jsx)(b.Action.OpenInBrowser,{icon:{source:"book.svg",tintColor:b.Color.PrimaryText},title:"Open Wiki",url:`${e.url}/wiki`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"w"},Windows:{modifiers:["ctrl","shift"],key:"w"}},onOpen:()=>t(e)}),(0,E.jsx)(b.Action.OpenInBrowser,{icon:{source:"project.svg",tintColor:b.Color.PrimaryText},title:"Open Projects",url:`${e.url}/projects`,shortcut:{macOS:{modifiers:["cmd","shift","opt"],key:"p"},Windows:{modifiers:["ctrl","shift","alt"],key:"p"}},onOpen:()=>t(e)}),(0,E.jsx)(b.Action.OpenInBrowser,{icon:b.Icon.SpeechBubble,title:"Open Discussions",url:`${e.url}/discussions`,onOpen:()=>t(e)})]}),(0,E.jsxs)(b.ActionPanel.Section,{children:[(0,E.jsx)(b.Action.CopyToClipboard,{content:e.url,title:"Copy Repository URL",shortcut:b.Keyboard.Shortcut.Common.CopyPath}),(0,E.jsx)(b.Action.CopyToClipboard,{content:Pa(e.nameWithOwner,p),title:"Copy Clone Command",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,E.jsx)(b.Action.CopyToClipboard,{content:e.nameWithOwner,title:"Copy Name with Owner",shortcut:b.Keyboard.Shortcut.Common.CopyName}),(0,E.jsx)(b.Action.CopyToClipboard,{content:e.name,title:"Copy Repository Name"}),(0,E.jsx)(b.Action.CopyToClipboard,{content:e.owner.login,title:"Copy Repository Owner"})]}),(0,E.jsx)(b.ActionPanel.Section,{children:(0,E.jsx)(me,{data:u,sortQuery:d,setSortQuery:a})}),n?(0,E.jsx)(b.ActionPanel.Section,{children:(0,E.jsx)(b.Action,{title:"Remove from Recently Visited",icon:b.Icon.Trash,style:b.Action.Style.Destructive,shortcut:b.Keyboard.Shortcut.Common.Remove,onAction:()=>n(e)})}):null]})}var Qt=require("react/jsx-runtime");function gt({repository:e,mutateList:r,onVisit:t,onUpdate:o,onRemove:n,sortQuery:a,setSortQuery:d,sortTypesData:u}){let i=q(e.owner),l=e.stargazerCount,p=e.pushedAt?new Date(e.pushedAt):e.updatedAt?new Date(e.updatedAt):void 0,c=[],M=e.primaryLanguage,g=p?(0,Re.isToday)(p)?`${(0,Re.differenceInHours)(Date.now(),p)}h`:(0,Re.format)(p,"MMM d"):void 0;if(M||g){let A=[M?.name,g].filter(Boolean),C=[M?`Language: ${M.name}`:void 0,p?`Updated ${(0,Re.formatDistanceToNow)(p,{addSuffix:!0})}`:void 0].filter(Boolean);c.push({text:A.join(" \u2022 "),tooltip:C.join(" \u2022 ")})}e.isArchived&&c.unshift({tag:{value:"",color:De.Color.Orange},icon:De.Icon.Tray,tooltip:"This repository is archived"}),e.isFork&&c.unshift({icon:{source:"fork.svg",tintColor:De.Color.Purple},tooltip:"This repository is a fork"});let S=e.viewerHasStarred?"\u2605":"\u2606";return(0,Qt.jsx)(De.List.Item,{icon:i.icon,title:e.nameWithOwner,...l>0?{subtitle:{value:`${S} ${l}`,tooltip:e.viewerHasStarred?"Starred \xB7 Number of Stars":"Number of Stars"}}:{},accessories:c,actions:(0,Qt.jsx)($t,{repository:e,onVisit:t,onUpdate:o,onRemove:n,mutateList:r,sortQuery:a,setSortQuery:d,sortTypesData:u})})}var Mr=require("@raycast/utils");var mr=(0,Mr.withAccessToken)(ua);var _e=require("react/jsx-runtime");function vo(){let{github:e}=P(),{data:r,visitRepository:t,updateRepository:o,removeRepository:n}=Ma(void 0,null),[a,d]=(0,mt.useCachedState)("sort-query",ma,{cacheNamespace:"github-my-latest-repo"}),u=_t,{data:i,isLoading:l,mutate:p,pagination:c}=(0,mt.useCachedPromise)(m=>async({cursor:U})=>{let f=m.split(":")[0].toUpperCase(),L=m.split(":")[1].toUpperCase(),w=await e.myLatestRepositories({numberOfItems:pa(),after:U,orderByField:f,orderByDirection:L});return{data:Na(w.viewer.repositories.nodes),hasMore:w.viewer.repositories.pageInfo.hasNextPage,cursor:w.viewer.repositories.pageInfo.endCursor??void 0}},[a],{keepPreviousData:!0}),M=(0,Ae.useMemo)(()=>ue(i??[]),[i]),g=(0,Ae.useMemo)(()=>new Set(M.map(m=>m.id)),[M]);(0,Ae.useEffect)(()=>r.forEach(m=>M.find(U=>U.id===m.id&&t(U))),[M]);let S=(0,Ae.useMemo)(()=>r.filter(m=>g.has(m.id)),[r,g]),A=(0,Ae.useMemo)(()=>new Set(S.map(m=>m.id)),[S]),C=(0,Ae.useMemo)(()=>M.filter(m=>!A.has(m.id)),[A,M]);return(0,_e.jsxs)(Mt.List,{isLoading:l,throttle:!0,pagination:c,children:[(0,_e.jsx)(Mt.List.Section,{title:"Visited Repositories",subtitle:S?String(S.length):void 0,children:S.map(m=>(0,_e.jsx)(gt,{repository:m,mutateList:p,onVisit:t,onUpdate:o,onRemove:n,sortQuery:a,setSortQuery:d,sortTypesData:u},m.id))}),i?(0,_e.jsx)(Mt.List.Section,{title:"My Latest Repositories",subtitle:`${C.length}`,children:C.map(m=>(0,_e.jsx)(gt,{repository:m,mutateList:p,onVisit:t,onUpdate:o,sortQuery:a,setSortQuery:d,sortTypesData:u},m.id))}):null]})}var ho=mr(vo);
