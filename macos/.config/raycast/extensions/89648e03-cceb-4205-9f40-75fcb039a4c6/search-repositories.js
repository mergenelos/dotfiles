"use strict";var Br=Object.create;var it=Object.defineProperty;var Lr=Object.getOwnPropertyDescriptor;var qr=Object.getOwnPropertyNames;var Vr=Object.getPrototypeOf,Nr=Object.prototype.hasOwnProperty;var Fr=(e,r)=>{for(var t in r)it(e,t,{get:r[t],enumerable:!0})},oa=(e,r,t,o)=>{if(r&&typeof r=="object"||typeof r=="function")for(let n of qr(r))!Nr.call(e,n)&&n!==t&&it(e,n,{get:()=>r[n],enumerable:!(o=Lr(r,n))||o.enumerable});return e};var Ge=(e,r,t)=>(t=e!=null?Br(Vr(e)):{},oa(r||!e||!e.__esModule?it(t,"default",{value:e,enumerable:!0}):t,e)),kr=e=>oa(it({},"__esModule",{value:!0}),e);var jo={};Fr(jo,{default:()=>ko});module.exports=kr(jo);var ze=require("@raycast/api"),_t=require("@raycast/utils"),ne=require("react");var ya=require("@octokit/rest"),da=require("@raycast/api"),Sa=require("@raycast/utils"),ba=require("graphql-request");var I=Ge(require("graphql-tag")),He=I.default`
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
`,jr=I.default`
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
  ${He}
`,pe=I.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,$e=I.default`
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
  ${pe}
`,Qe=I.default`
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
  ${$e}
  ${He}
  ${pe}
`,zr=I.default`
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
  ${$e}
  ${He}
  ${pe}
`,ia=I.default`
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
`,sa=I.default`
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
`,ua=I.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Gr=I.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,pa=I.default`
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
  ${$e}
  ${Gr}
`,xt=I.default`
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
  ${He}
  ${$e}
  ${pe}
`,Hr=I.default`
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
  ${He}
  ${$e}
  ${pe}
`,$r=I.default`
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
`,la=I.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,Ut=I.default`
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
`,Qr=I.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Wr=I.default`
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
`,Kr=I.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Yr=I.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Xr=I.default`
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
  ${jr}
`,Zr=I.default`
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
`,Jr=I.default`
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
  ${pe}
`,en=I.default`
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
`,tn=I.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${zr}
`,an=I.default`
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
  ${Qe}
`,rn=I.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${Qe}
`,nn=I.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,on=I.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,sn=I.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,un=I.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,pn=I.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,ln=I.default`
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
  ${Qe}
`,cn=I.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${ia}
`,yn=I.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${sa}
`,dn=I.default`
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
  ${ia}
  ${sa}
`,Sn=I.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${ua}
`,bn=I.default`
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
  ${ua}
`,In=I.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,gn=I.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${pa}
`,mn=I.default`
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
  ${xt}
`,Mn=I.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Hr}
`,Rn=I.default`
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
  ${pe}
`,An=I.default`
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
`,Pn=I.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${$r}
`,En=I.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Cn=I.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,fn=I.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Dn=I.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,_n=I.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,xn=I.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Un=I.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,vn=I.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,hn=I.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Tn=I.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,wn=I.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,On=I.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Bn=I.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ln=I.default`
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
`,qn=I.default`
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
  ${xt}
`,Vn=I.default`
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
  ${Ut}
`,Nn=I.default`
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
  ${Ut}
`,Fn=I.default`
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
`,kn=I.default`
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
`,jn=I.default`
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
  ${la}
  ${pe}
`,zn=I.default`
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
  ${la}
`,Gn=I.default`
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
  ${Qe}
`,Hn=I.default`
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
  ${Qr}
`,$n=I.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Qn=I.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Wn=I.default`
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
  ${Ut}
`,Kn=I.default`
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
  ${pe}
  ${pa}
`,Yn=I.default`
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
  ${pe}
`,Xn=I.default`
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
`,Zn=I.default`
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
  ${xt}
  ${Qe}
`,Jn=(e,r,t,o)=>e();function ca(e,r=Jn){return{createLinkedBranch(t,o,n){return r(a=>e.request({document:Wr,variables:t,requestHeaders:{...o,...a},signal:n}),"createLinkedBranch","mutation",t)},createRef(t,o,n){return r(a=>e.request({document:Kr,variables:t,requestHeaders:{...o,...a},signal:n}),"createRef","mutation",t)},deleteLinkedBranch(t,o,n){return r(a=>e.request({document:Yr,variables:t,requestHeaders:{...o,...a},signal:n}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,o,n){return r(a=>e.request({document:Xr,variables:t,requestHeaders:{...o,...a},signal:n}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,o,n){return r(a=>e.request({document:Zr,variables:t,requestHeaders:{...o,...a},signal:n}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,o,n){return r(a=>e.request({document:Jr,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,o,n){return r(a=>e.request({document:en,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryProjectsForIssues","query",t)},issueDetails(t,o,n){return r(a=>e.request({document:tn,variables:t,requestHeaders:{...o,...a},signal:n}),"issueDetails","query",t)},searchIssues(t,o,n){return r(a=>e.request({document:an,variables:t,requestHeaders:{...o,...a},signal:n}),"searchIssues","query",t)},issueByNumber(t,o,n){return r(a=>e.request({document:rn,variables:t,requestHeaders:{...o,...a},signal:n}),"issueByNumber","query",t)},closeIssue(t,o,n){return r(a=>e.request({document:nn,variables:t,requestHeaders:{...o,...a},signal:n}),"closeIssue","mutation",t)},reopenIssue(t,o,n){return r(a=>e.request({document:on,variables:t,requestHeaders:{...o,...a},signal:n}),"reopenIssue","mutation",t)},changeIssueAssignees(t,o,n){return r(a=>e.request({document:sn,variables:t,requestHeaders:{...o,...a},signal:n}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,o,n){return r(a=>e.request({document:un,variables:t,requestHeaders:{...o,...a},signal:n}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,o,n){return r(a=>e.request({document:pn,variables:t,requestHeaders:{...o,...a},signal:n}),"addIssueToProject","mutation",t)},createIssue(t,o,n){return r(a=>e.request({document:ln,variables:t,requestHeaders:{...o,...a},signal:n}),"createIssue","mutation",t)},searchIssueMentions(t,o,n){return r(a=>e.request({document:cn,variables:t,requestHeaders:{...o,...a},signal:n}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,o,n){return r(a=>e.request({document:yn,variables:t,requestHeaders:{...o,...a},signal:n}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,o,n){return r(a=>e.request({document:dn,variables:t,requestHeaders:{...o,...a},signal:n}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,o,n){return r(a=>e.request({document:Sn,variables:t,requestHeaders:{...o,...a},signal:n}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,o,n){return r(a=>e.request({document:bn,variables:t,requestHeaders:{...o,...a},signal:n}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,o,n){return r(a=>e.request({document:In,variables:t,requestHeaders:{...o,...a},signal:n}),"changeProjectStatus","mutation",t)},projectDetails(t,o,n){return r(a=>e.request({document:gn,variables:t,requestHeaders:{...o,...a},signal:n}),"projectDetails","query",t)},searchPullRequests(t,o,n){return r(a=>e.request({document:mn,variables:t,requestHeaders:{...o,...a},signal:n}),"searchPullRequests","query",t)},pullRequestDetails(t,o,n){return r(a=>e.request({document:Mn,variables:t,requestHeaders:{...o,...a},signal:n}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,o,n){return r(a=>e.request({document:Rn,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,o,n){return r(a=>e.request({document:An,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,o,n){return r(a=>e.request({document:Pn,variables:t,requestHeaders:{...o,...a},signal:n}),"pullRequestCommits","query",t)},closePullRequest(t,o,n){return r(a=>e.request({document:En,variables:t,requestHeaders:{...o,...a},signal:n}),"closePullRequest","mutation",t)},reopenPullRequest(t,o,n){return r(a=>e.request({document:Cn,variables:t,requestHeaders:{...o,...a},signal:n}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,o,n){return r(a=>e.request({document:fn,variables:t,requestHeaders:{...o,...a},signal:n}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,o,n){return r(a=>e.request({document:Dn,variables:t,requestHeaders:{...o,...a},signal:n}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,o,n){return r(a=>e.request({document:_n,variables:t,requestHeaders:{...o,...a},signal:n}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,o,n){return r(a=>e.request({document:xn,variables:t,requestHeaders:{...o,...a},signal:n}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,o,n){return r(a=>e.request({document:Un,variables:t,requestHeaders:{...o,...a},signal:n}),"addPullRequestToProject","mutation",t)},requestReview(t,o,n){return r(a=>e.request({document:vn,variables:t,requestHeaders:{...o,...a},signal:n}),"requestReview","mutation",t)},mergePullRequest(t,o,n){return r(a=>e.request({document:hn,variables:t,requestHeaders:{...o,...a},signal:n}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,o,n){return r(a=>e.request({document:Tn,variables:t,requestHeaders:{...o,...a},signal:n}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,o,n){return r(a=>e.request({document:wn,variables:t,requestHeaders:{...o,...a},signal:n}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,o,n){return r(a=>e.request({document:On,variables:t,requestHeaders:{...o,...a},signal:n}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,o,n){return r(a=>e.request({document:Bn,variables:t,requestHeaders:{...o,...a},signal:n}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,o,n){return r(a=>e.request({document:Ln,variables:t,requestHeaders:{...o,...a},signal:n}),"createPullRequest","mutation",t)},initPullRequest(t,o,n){return r(a=>e.request({document:qn,variables:t,requestHeaders:{...o,...a},signal:n}),"initPullRequest","mutation",t)},searchRepositories(t,o,n){return r(a=>e.request({document:Vn,variables:t,requestHeaders:{...o,...a},signal:n}),"searchRepositories","query",t)},myLatestRepositories(t,o,n){return r(a=>e.request({document:Nn,variables:t,requestHeaders:{...o,...a},signal:n}),"myLatestRepositories","query",t)},milestonesForRepository(t,o,n){return r(a=>e.request({document:Fn,variables:t,requestHeaders:{...o,...a},signal:n}),"milestonesForRepository","query",t)},commentsForPullRequest(t,o,n){return r(a=>e.request({document:kn,variables:t,requestHeaders:{...o,...a},signal:n}),"commentsForPullRequest","query",t)},dataForRepository(t,o,n){return r(a=>e.request({document:jn,variables:t,requestHeaders:{...o,...a},signal:n}),"dataForRepository","query",t)},searchRepositoryBranches(t,o,n){return r(a=>e.request({document:zn,variables:t,requestHeaders:{...o,...a},signal:n}),"searchRepositoryBranches","query",t)},repositoryIssues(t,o,n){return r(a=>e.request({document:Gn,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryIssues","query",t)},repositoryReleases(t,o,n){return r(a=>e.request({document:Hn,variables:t,requestHeaders:{...o,...a},signal:n}),"repositoryReleases","query",t)},addStar(t,o,n){return r(a=>e.request({document:$n,variables:t,requestHeaders:{...o,...a},signal:n}),"addStar","mutation",t)},removeStar(t,o,n){return r(a=>e.request({document:Qn,variables:t,requestHeaders:{...o,...a},signal:n}),"removeStar","mutation",t)},myStarredRepositories(t,o,n){return r(a=>e.request({document:Wn,variables:t,requestHeaders:{...o,...a},signal:n}),"myStarredRepositories","query",t)},getViewer(t,o,n){return r(a=>e.request({document:Kn,variables:t,requestHeaders:{...o,...a},signal:n}),"getViewer","query",t)},getViewerStats(t,o,n){return r(a=>e.request({document:Yn,variables:t,requestHeaders:{...o,...a},signal:n}),"getViewerStats","query",t)},getViewerStatsDetails(t,o,n){return r(a=>e.request({document:Xn,variables:t,requestHeaders:{...o,...a},signal:n}),"getViewerStatsDetails","query",t)},widgetItem(t,o,n){return r(a=>e.request({document:Zn,variables:t,requestHeaders:{...o,...a},signal:n}),"widgetItem","query",t)}}}var vt=null,ht=null,Ia=null,eo=(0,da.getPreferenceValues)();function to({token:e,type:r}){let t=r==="personal"?`token ${e}`:`bearer ${e}`;Ia=e,vt=ca(new ba.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),ht=new ya.Octokit({auth:e})}var ga=Sa.OAuthService.github({personalAccessToken:eo.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:to});function E(){if(!vt||!ht)throw new Error("GitHub clients not initialized");return{github:vt,octokit:ht,token:Ia}}var De=require("@raycast/api"),ao=Ge(require("react")),Ma=require("react/jsx-runtime");function ro(e){let r=e.min||1,t=e.max||100,o=e.default||10,a=(0,De.getPreferenceValues)()[e.name]||"",d=Number(a);return isNaN(d)||d<r||d>t?o:d}function ma(){return Math.min(ro({name:"numberOfResults",default:50}),25)}var he=require("@raycast/api"),Aa=require("lodash"),Pa=require("react");function x(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var We=require("react/jsx-runtime"),Ra=["apollo-11","rails","gridsome","youtube-dl","iterm2","vscode","textmate","swift","tensorflow","grdb"];function Tt({searchText:e,isLoading:r,error:t}){let o=(0,Pa.useMemo)(()=>Ra[(0,Aa.random)(0,Ra.length-1)],[]);return t?(0,We.jsx)(he.List.EmptyView,{icon:he.Icon.Warning,title:"Failed to Load Repositories",description:x(t)}):e.length>0&&r?(0,We.jsx)(he.List.EmptyView,{title:"Searching repositories..."}):e.length>0&&!r?(0,We.jsx)(he.List.EmptyView,{title:"No repositories found"}):(0,We.jsx)(he.List.EmptyView,{title:`Type query e.g "${o}"`})}var Be=require("@raycast/api"),xe=require("date-fns");var Ke=require("@raycast/api");function q(e){return e?{icon:{source:e.avatarUrl??Ke.Icon.Person,mask:Ke.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:Ke.Icon.Person,text:"Unknown"}}var b=require("@raycast/api"),Ur=require("@raycast/utils");var Xe=require("node:child_process"),fa=require("node:fs"),Ot=require("node:os"),Da=require("node:util"),k=require("@raycast/api"),_a=require("@raycast/utils");function wt(e){return[...e.userLogin?[`user:${e.userLogin}`]:[],...(e.orgLogins??[]).filter(t=>!!t).map(t=>`org:${t}`)].join(" ")}function Ea(e,r){let t=(r??"").split(/\s+/).map(n=>/^(?:user|org):(.+)$/i.exec(n)?.[1]?.toLowerCase()).filter(n=>!!n);if(t.length===0)return!0;let o=e.split("/")[0]?.toLowerCase();return t.includes(o)}var xa=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:k.Color.PrimaryText},shortcut:k.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:k.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:k.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:k.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:k.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:k.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:k.Color.PrimaryText}}],no=25;async function Ua(e){let{application:r,baseClonePath:t,repositoryCloneProtocol:o}=(0,k.getPreferenceValues)(),n=`${t}/${e.name}`,a=n.replace(/^~/,(0,Ot.homedir)()),d=r?["-a",r.path,a]:[a],u=await(0,k.showToast)({title:`Opening ${e.name}`,message:`at ${n}`,style:k.Toast.Style.Animated});if(!(0,fa.existsSync)(n.replace("~",(0,Ot.homedir)())))try{(0,Xe.execFileSync)("git",Ze(e.nameWithOwner,o),{cwd:t})}catch(i){u.style=k.Toast.Style.Failure,u.title="Error while cloning the repository",u.message=x(i),console.error(i);return}try{(0,Xe.execFileSync)("open",d)}catch(i){u.style=k.Toast.Style.Failure,u.title="Error while opening the repository",u.message=x(i),console.error(i);return}u.title="Code editor launched!",u.style=k.Toast.Style.Success}function va(e,r){let[t,o]=(0,_a.useCachedState)("history",[]);function n(i){let l=[i,...t?.filter(p=>p.id!==i.id)??[]].slice(0,no);o(l)}function a(i){o(l=>(l??[]).map(p=>p.id===i.id?{...p,viewerHasStarred:i.viewerHasStarred,stargazerCount:i.stargazerCount}:p))}function d(i){o(l=>(l??[]).filter(p=>p.id!==i.id))}let u=t;return e&&(u=u.filter(i=>i.nameWithOwner.toLowerCase().includes(e.toLowerCase()))),r&&(u=u.filter(i=>Ea(i.nameWithOwner,r))),{data:u,visitRepository:n,updateRepository:a,removeRepository:d}}var Lt=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],oo=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],io=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],ha=Lt[0].value,si=oo[0].value,ui=io[0].value,Ta=["https","ssh"],wa={https:"HTTPS",ssh:"SSH"},st=["git","gh"],ut={git:"Git",gh:"GitHub CLI"},Oa=(e,r,t)=>{let o=t?.gitFlags?.join(" ")??"",n=(t?.targetDir??"").replace(/"/g,'\\"'),a=ct(e,r),d=`git clone ${o} ${a}`;return n&&(d+=` "${n}"`),d},Ze=(e,r,t)=>{let o=t?.gitFlags??[],n=t?.targetDir??"",a=["clone",...o,ct(e,r)];return n&&a.push(n),a},pt=(e,r)=>{let t=r?.gitFlags??[],o=r?.targetDir??"",n=["repo","clone",e];return o&&n.push(o),t.length>0&&n.push("--",...t),n},Bt=(0,Da.promisify)(Xe.execFile),so=["/gh","\\gh","/gh.exe","\\gh.exe"],Ye="\x1B",Ca="\x07",uo=new RegExp(`${Ye}][^${Ca}${Ye}]*(?:${Ca}|${Ye}\\\\)`,"g"),po=new RegExp(`${Ye}\\[[0-9;?]*[A-Za-z]`,"g"),lo=new RegExp(`${Ye}\\([0-9A-Za-z]`,"g");function co(e){let r=e.replace(uo,"").replace(po,"").replace(lo,"");for(let t of r.split(/\r?\n/)){let o=t.trim();if(!(!o||/^(alias|builtin|function)\s/i.test(o))&&so.some(n=>o.endsWith(n)))return o}}async function yo(){let e=process.env.SHELL;if(e)for(let r of["-l","-i"])try{let{stdout:t}=await Bt(e,[r,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),o=co(t.toString());if(o)return o}catch{}return"gh"}async function lt(){let e=await yo();try{await Bt(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await Bt(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var ct=(e,r)=>r==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;function Ba(e,r,t=""){if(!r)return e;let o=g=>g.replace(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\//,"https://github.com/$1/$2/blob/"),n=r.slice(0,r.lastIndexOf("/")+1),a=t?r.slice(0,r.length-t.length):n,d=o(n),u=o(a),i=g=>/^[a-z][a-z0-9+.-]*:/i.test(g)||g.startsWith("//")||g.startsWith("#"),l=(g,S,P)=>{let _=g.trim();if(!_||i(_))return g;try{return _.startsWith("/")?new URL(_.replace(/^\/+/,""),P).toString():new URL(_,S).toString()}catch{return g}},p="((?:\\([^)]*\\)|[^()\\s])+)([^)]*)",c=new RegExp(`!\\[([^\\]]*)\\]\\(${p}\\)`,"g"),M=new RegExp(`(?<!!)\\[([^\\]]+)\\]\\(${p}\\)`,"g");return e.replace(c,(g,S,P,_)=>`![${S}](${l(P,n,a)}${_})`).replace(M,(g,S,P,_)=>`[${S}](${l(P,d,u)}${_})`).replace(/(<img[^>]+src=["'])([^"']+)(["'])/gi,(g,S,P,_)=>`${S}${l(P,n,a)}${_}`).replace(/(<a[^>]+href=["'])([^"']+)(["'])/gi,(g,S,P,_)=>`${S}${l(P,d,u)}${_}`)}var La=require("child_process"),qa=Ge(require("path")),Va=require("util"),L=require("@raycast/api"),le=require("@raycast/utils"),Na=require("react");var $=require("react/jsx-runtime");function qt({repository:e}){let{octokit:r}=E(),{application:t,baseClonePath:o,repositoryCloneProtocol:n}=(0,L.getPreferenceValues)(),{data:a,isLoading:d}=(0,le.useCachedPromise)(async c=>(await r.repos.listBranches({owner:c.owner.login,repo:c.name})).data.map(g=>g.name),[e]),{itemProps:u,handleSubmit:i,setValue:l,values:p}=(0,le.useForm)({initialValues:{clonePath:o?[o]:[],cloneProtocol:n,cloneTool:"git"},async onSubmit(c){let M=e.name,g=qa.default.join(c.clonePath[0],M);await(0,L.showToast)({title:`Cloning ${e.nameWithOwner} to ${g}`,style:L.Toast.Style.Animated});let S=c.branch?["-b",c.branch]:[],P=(0,Va.promisify)(La.execFile),_="gh";if(c.cloneTool==="gh"){let R=await lt();if(!R.available){R.reason==="not-installed"?await(0,le.showFailureToast)(void 0,{title:"GitHub CLI is not installed",message:"Install it with `brew install gh` or visit https://cli.github.com, then try again."}):await(0,le.showFailureToast)(void 0,{title:"GitHub CLI is not authenticated",message:"Run `gh auth login` in your terminal to authenticate, then try again."});return}_=R.executable}try{c.cloneTool==="gh"?await P(_,pt(e.nameWithOwner,{gitFlags:S,targetDir:g})):await P("git",Ze(e.nameWithOwner,c.cloneProtocol,{gitFlags:S,targetDir:g})),await(0,L.showToast)({style:L.Toast.Style.Success,title:"Repository cloned successfully",primaryAction:{title:"Open Repository",async onAction(){await P("open",t?["-a",t.path,g]:[g]),await(0,L.closeMainWindow)()}}})}catch(R){if(R instanceof Error&&R.message.includes("Repository not found")){await(0,le.showFailureToast)(R,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS."});return}if(R instanceof Error&&R.message.includes("already exists")){await(0,le.showFailureToast)(R,{title:"The repository already exists",message:"Please choose a different directory to clone the repository."});return}await(0,le.showFailureToast)(R,{title:"Failed cloning repository"})}}});return(0,Na.useEffect)(()=>{let c=a?.find(g=>g==="main"),M=a?.find(g=>g==="master");(c||M)&&l("branch",c??M??"")},[a]),(0,$.jsxs)(L.Form,{isLoading:d,navigationTitle:`Clone ${e.nameWithOwner}`,actions:(0,$.jsx)(L.ActionPanel,{children:(0,$.jsx)(L.Action.SubmitForm,{title:"Clone and Open Repository",onSubmit:i})}),children:[(0,$.jsx)(L.Form.Dropdown,{...u.cloneTool,title:"Clone Tool",children:st.map(c=>(0,$.jsx)(L.Form.Dropdown.Item,{value:c,title:ut[c]},c))}),(0,$.jsx)(L.Form.Description,{title:"Clone Location",text:o?`Starts at your Default Clone Path (${o}). Choose another directory to override it for this clone.`:"Choose the directory where the repository should be cloned. Set a Default Clone Path in extension preferences to reuse a directory."}),(0,$.jsx)(L.Form.FilePicker,{...u.clonePath,title:"Clone Path",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,$.jsx)(L.Form.Dropdown,{...u.branch,title:"Branch Name",children:a?.map(c=>(0,$.jsx)(L.Form.Dropdown.Item,{value:c,title:c},c))}),p.cloneTool==="gh"?(0,$.jsx)(L.Form.Description,{title:"Authentication",text:"Cloning uses your existing GitHub CLI (gh) authentication and git protocol configuration. Run `gh auth login` in your terminal if you are not authenticated."}):(0,$.jsx)($.Fragment,{children:(0,$.jsx)(L.Form.Dropdown,{...u.cloneProtocol,title:"Repository Clone Protocol",storeValue:!0,children:Ta.map(c=>(0,$.jsx)(L.Form.Dropdown.Item,{value:c,title:wa[c]},c))})})]})}var yt=require("fs"),Vt=Ge(require("path")),j=require("@raycast/api"),qe=require("@raycast/utils"),Fa=require("react");var Re=require("react/jsx-runtime");function Nt({repository:e}){let{octokit:r,token:t}=E(),{data:o,isLoading:n}=(0,qe.useCachedPromise)(async i=>(await r.repos.listBranches({owner:i.owner.login,repo:i.name})).data.map(p=>p.name),[e]),{itemProps:a,handleSubmit:d,setValue:u}=(0,qe.useForm)({async onSubmit(i){let l=e.url+"/archive/refs/heads/"+i.branch+".zip";await(0,j.showToast)({title:`Downloading ${e.nameWithOwner}`,style:j.Toast.Style.Animated});try{let p;if(e.isPrivate&&t){let R=`https://api.github.com/repos/${e.owner.login}/${e.name}/zipball/${i.branch}`;p=await fetch(R,{headers:{Authorization:`token ${t}`,Accept:"application/vnd.github.v3+json"},redirect:"follow"})}else p=await fetch(l);if(!p.ok)throw new Error(`HTTP error! status: ${p.status}`);let M=await(await p.blob()).arrayBuffer(),g=new Uint8Array(M),S=`${e.name}-${i.branch.replaceAll("/","-")}.zip`,P=Vt.default.join(i.downloadPath[0],S),_=1;for(;(0,yt.existsSync)(P);)S=`${`${e.name}-${i.branch.replaceAll("/","-")}`} (${_}).zip`,P=Vt.default.join(i.downloadPath[0],S),_++;(0,yt.writeFileSync)(P,g),await(0,j.showToast)({style:j.Toast.Style.Success,title:"Downloaded repository successfully",message:e.name,primaryAction:{title:"Show in Finder",async onAction(){await(0,j.showInFinder)(P)}}})}catch(p){await(0,qe.showFailureToast)(p,{title:"Failed downloading repository",message:p instanceof Error?p.message:"Unknown error"});return}},validation:{downloadPath:i=>{if(!i||i.length===0)return"Please select a download path"},branch:i=>{if(!i||i.trim()==="")return"Please select a branch"}}});return(0,Fa.useEffect)(()=>{let i=o?.find(p=>p==="main"),l=o?.find(p=>p==="master");(i||l)&&u("branch",i??l??"")},[o]),(0,Re.jsxs)(j.Form,{isLoading:n,navigationTitle:`Download ${e.nameWithOwner} as ZIP`,actions:(0,Re.jsx)(j.ActionPanel,{children:(0,Re.jsx)(j.Action.SubmitForm,{title:"Download ZIP",onSubmit:d})}),children:[(0,Re.jsx)(j.Form.Description,{title:"ZIP Download",text:"Downloads a branch as a ZIP archive. To create a Git clone, use 'Clone with Options' instead."}),(0,Re.jsx)(j.Form.FilePicker,{...a.downloadPath,title:"ZIP Save Location",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,Re.jsx)(j.Form.Dropdown,{...a.branch,title:"Branch Name",children:o?.map(i=>(0,Re.jsx)(j.Form.Dropdown.Item,{value:i,title:i},i))})]})}var Q=require("@raycast/api"),gt=require("@raycast/utils"),jt=require("react");var T=require("@raycast/api");function dt(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}var Ve={CHANGES_REQUESTED:{icon:"XMarkCircle",color:"Red",text:"Changes Requested",tooltip:"Changes requested"},APPROVED:{icon:"CheckCircle",color:"Green",text:"Approved",tooltip:"Approved"},COMMENTED:{icon:"Message",color:"Blue",text:"Commented",tooltip:"Reviewed (commented)"},REVIEW_REQUIRED:{icon:"Eye",color:"Yellow",text:"Review Required",tooltip:"Review required"}};function ka(e){return e?e.__typename==="Bot"||!!e.login?.toLowerCase().endsWith("[bot]"):!1}function Ne(e){return e?e.toLowerCase():null}function ja(e,r){if(!e||!r)return!1;if(e.id&&r.id&&e.id===r.id)return!0;let t=Ne(e.login),o=Ne(r.login);return!!(t&&o&&t===o)}function St(e){if(e.reviewDecision==="CHANGES_REQUESTED")return Ve.CHANGES_REQUESTED;if(e.reviewDecision==="APPROVED")return Ve.APPROVED;let r=(e.latestOpinionatedReviews?.nodes??[]).filter(i=>i!=null),t=!1,o=!1,n=new Set,a=new Set;for(let i of r){if(i.state==="CHANGES_REQUESTED")t=!0;else if(i.state==="APPROVED")o=!0;else continue;i.author?.id&&n.add(i.author.id);let l=Ne(i.author?.login);l&&a.add(l)}return t?Ve.CHANGES_REQUESTED:e.reviewDecision==null&&o?Ve.APPROVED:(e.latestReviews?.nodes??[]).filter(i=>i!=null).some(i=>{if(i.state!=="COMMENTED"||!i.author||ja(i.author,e.author)||ka(i.author)||i.author.id&&n.has(i.author.id))return!1;let l=Ne(i.author.login);return!(l&&a.has(l))})?Ve.COMMENTED:e.reviewDecision==="REVIEW_REQUIRED"||(e.reviewRequests?.totalCount??0)>0?Ve.REVIEW_REQUIRED:null}function za(e){let r=[],t=[],o=[],n=[],a=new Set,d=new Set,u=p=>{if(!p)return!1;if(p.id&&a.has(p.id))return!0;let c=Ne(p.login);return!!(c&&d.has(c))},i=p=>{if(!p)return;p.id&&a.add(p.id);let c=Ne(p.login);c&&d.add(c)};for(let p of e.reviewRequests?.nodes??[]){let c=p?.requestedReviewer;if(!c||!("id"in c)||!c.id)continue;let M;"userName"in c&&(M=c.userName),"teamName"in c&&(M=c.teamName);let g;"githubUsername"in c&&(g=c.githubUsername);let S;"userAvatarURL"in c&&(S=c.userAvatarURL),"teamAvatarURL"in c&&(S=c.teamAvatarURL);let P={id:c.id,name:M,login:g,avatarUrl:S};u(P)||(i(P),n.push(P))}let l=0;for(let p of e.latestOpinionatedReviews?.nodes??[]){if(!p||p.state!=="CHANGES_REQUESTED"&&p.state!=="APPROVED"||u(p.author))continue;i(p.author);let c={id:p.author?.id??p.author?.login??`unknown-reviewer-${++l}`,name:p.author?.name,login:p.author?.login,avatarUrl:p.author?.avatarUrl};p.state==="CHANGES_REQUESTED"?r.push(c):t.push(c)}for(let p of e.latestReviews?.nodes??[])!p||p.state!=="COMMENTED"||!p.author||ja(p.author,e.author)||ka(p.author)||u(p.author)||(i(p.author),o.push({id:p.author.id??p.author.login??`unknown-commenter-${++l}`,name:p.author.name,login:p.author.login,avatarUrl:p.author.avatarUrl}));return{changesRequested:r,approved:t,commented:o,pending:n}}function Ga(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let r=e;throw new Error(`Unknown merge method: ${r}`)}}}function Je(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:T.Color.Purple},text:"Merged",color:T.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:T.Color.Red},text:"Closed",color:T.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:T.Color.SecondaryText},text:"Draft",color:T.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:T.Color.Orange},text:"In Merge Queue",color:T.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:T.Color.Green},text:"Open",color:T.Color.Green}}function bt(e){return q(e.author)}function Ha(e){let r=e.comments.totalCount,t=e.reviews?.nodes?.reduce((n,a)=>n+(a?.bodyText===""?0:1),0)??0,o=e.reviewThreads.nodes?.map(n=>n?.comments.totalCount??0).reduce((n,a)=>n+a,0)??0;return r+t+o}function It(e){let r=dt(e);return r?{icon:T.Icon[r.icon],tooltip:`Checks: ${r.text}`}:null}function $a(e){switch(e){case"added":return{icon:{source:T.Icon.PlusCircle,tintColor:T.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:T.Icon.MinusCircle,tintColor:T.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:T.Icon.ArrowRight,tintColor:T.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:T.Icon.CopyClipboard,tintColor:T.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:T.Icon.Circle,tintColor:T.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:T.Icon.Pencil,tintColor:T.Color.Orange},tooltip:"Changed"};default:return{icon:{source:T.Icon.Pencil,tintColor:T.Color.Orange},tooltip:"Modified"}}}var Ft=400;function Qa(e){let r=e.split(`
`);return r.length<=Ft?{patch:e,remainingLines:0}:{patch:r.slice(0,Ft).join(`
`),remainingLines:r.length-Ft}}function Wa(e){let r=St(e);return r?{icon:{source:T.Icon[r.icon],tintColor:T.Color[r.color]},tooltip:r.tooltip}:null}var Ka=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Ya="sort:updated-desc";function ce(e){return[...new Map(e.map(r=>[r.id,r])).values()]}function Xa(e){return e?.filter(r=>typeof r=="object"&&r!==null&&"id"in r)??[]}function ie(e,r,{suffix:t="s",withNumber:o=!1}={}){let n=`${r}${e!==1?t:""}`;return o?`${e} ${n}`:n}var ye=require("date-fns"),kt=[{title:"Latest Activity",value:"sort:latest"},{title:"Date Created",value:"sort:date_created"},{title:"Top: Past Day",value:"sort:top created:>=1d"},{title:"Top: Past Week",value:"sort:top created:>=1w"},{title:"Top: Past Month",value:"sort:top created:>=1m"},{title:"Top: Past Year",value:"sort:top created:>=1y"},{title:"Top: All",value:"sort:top"}],Za=kt[0].value,Ja=e=>{let r=new Date,t,o=e.match(/sort:top created:>=(\d+)([dwmy])/);if(!o)return e;let n=parseInt(o[1],10);switch(o[2]){case"d":t=(0,ye.subDays)(r,n);break;case"w":t=(0,ye.subWeeks)(r,n);break;case"m":t=(0,ye.subMonths)(r,n);break;case"y":t=(0,ye.subYears)(r,n);break;default:throw new Error("Unsupported time unit")}return`sort:top created:>=${(0,ye.format)(t,"yyyy-MM-dd")}`};var J=require("@raycast/api"),tr=require("date-fns");var X=require("@raycast/api"),de=require("react/jsx-runtime"),_e=({sortQuery:e,setSortQuery:r,data:t})=>r?(0,de.jsxs)(X.ActionPanel.Submenu,{title:"Sort by",icon:X.Icon.ArrowUp,shortcut:X.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:o})=>!o.startsWith("sort:reaction")).map(({title:o,value:n})=>(0,de.jsx)(er,{title:o,value:n,sortQuery:e??"",setSortQuery:r},n||"relevance")),t.some(({value:o})=>o.startsWith("sort:reaction"))&&(0,de.jsx)(X.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:o})=>o.startsWith("sort:reaction")).map(({title:o,value:n})=>(0,de.jsx)(er,{title:o,value:n,sortQuery:e??"",setSortQuery:r},n))})]}):(0,de.jsx)(de.Fragment,{}),er=({title:e,value:r,sortQuery:t,setSortQuery:o})=>(0,de.jsx)(X.Action,{title:e,icon:t===r?{source:X.Icon.CheckCircle,tintColor:X.Color.Green}:X.Icon.Circle,onAction:()=>o(r)});var Te=require("react/jsx-runtime");function bo(e){let r=e.category?.name?`Category: ${e.category?.name}`:"Unknown",t=e.category?.emojiHTML;if(!t)return{value:{source:e.repository?.owner?.avatarUrl},tooltip:r};let n=(()=>{let a=/fallback-src="(.*)"/,d=t.match(a);if(d)return d[1]})();return n&&{value:{source:n},tooltip:r}}function ar(e){let r=e.discussion,t=q(r.author);return(0,Te.jsx)(J.List.Item,{icon:bo(r),title:r.title,subtitle:r.repository?.nameWithOwner,accessories:[{icon:r.answer?{source:J.Icon.Checkmark,tintColor:J.Color.Green}:void 0,tooltip:r.answer?"Answered":void 0},{icon:J.Icon.ArrowUp,text:`${r.upvoteCount}`,tooltip:`${r.upvoteCount} Upvotes`},{text:r.comments?`${r.comments.totalCount}`:void 0,icon:r.comments?J.Icon.SpeechBubble:void 0,tooltip:r.comments?`Comments: ${r.comments.totalCount}`:void 0},...r.publishedAt?[{date:new Date(r.publishedAt),tooltip:(0,tr.format)(new Date(r.publishedAt),"EEEE d MMMM yyyy 'at' HH:mm")}]:[],{icon:t.icon,tooltip:t.text}],actions:(0,Te.jsxs)(J.ActionPanel,{children:[(0,Te.jsx)(J.Action.OpenInBrowser,{url:r.url}),(0,Te.jsx)(J.ActionPanel.Section,{children:(0,Te.jsx)(_e,{data:kt,...e})})]})})}var te=require("react/jsx-runtime"),Io=20;function go(e){return(0,te.jsxs)(Q.List.Dropdown,{tooltip:"Filter",value:e.value,onChange:e.onChange,children:[(0,te.jsx)(Q.List.Dropdown.Item,{value:"",title:"All",icon:Q.Icon.SpeechBubble}),(0,te.jsx)(Q.List.Dropdown.Item,{value:"answered",title:"Answered",icon:{source:Q.Icon.Checkmark,tintColor:Q.Color.Green}}),(0,te.jsx)(Q.List.Dropdown.Item,{value:"unanswered",title:"Unanswered",icon:Q.Icon.Circle}),(0,te.jsx)(Q.List.Dropdown.Item,{value:"locked",title:"Locked",icon:Q.Icon.Lock}),(0,te.jsx)(Q.List.Dropdown.Item,{value:"unlocked",title:"Unlocked",icon:Q.Icon.LockUnlocked})]})}function rr(e){let{github:r}=E(),[t,o]=(0,jt.useState)(""),[n,a]=(0,jt.useState)(""),[d,u]=(0,gt.useCachedState)("sort-query",Za,{cacheNamespace:"github-repo-discussion"}),i=n.length>0?`is:${n}`:"",l=e.repository&&e.repository.length>0?`repo:${e.repository}`:"",{data:p,isLoading:c,pagination:M}=(0,gt.useCachedPromise)((S,P,_)=>async R=>{let h=await r.searchDiscussions({query:`${l} ${P} ${Ja(_)} ${S}`.replace(/\s+/g," ").trim(),numberOfItems:Io,after:R.page>0?R.cursor:void 0});return{data:h.searchDiscussions.nodes?.map(A=>A)??[],hasMore:h.searchDiscussions.pageInfo.hasNextPage,cursor:h.searchDiscussions.pageInfo.endCursor??void 0}},[t,i,d]),g=ce(p??[]);return(0,te.jsx)(Q.List,{isLoading:c,onSearchTextChange:o,navigationTitle:e.repository,throttle:!0,pagination:M,searchBarAccessory:(0,te.jsx)(go,{value:n,onChange:a}),children:(0,te.jsx)(Q.List.Section,{title:"Discussions",subtitle:`${g.length}`,children:g.map(S=>(0,te.jsx)(ar,{discussion:S,sortQuery:d,setSortQuery:u},S.id))})})}var se=require("@raycast/api"),at=require("@raycast/utils"),yr=require("react");var Ae=require("@raycast/api");function mt(e){return e.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:Ae.Color.SecondaryText},text:"Closed as not planned",color:Ae.Color.Purple}:e.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:Ae.Color.Purple},text:"Closed as completed",color:Ae.Color.Purple}:e.closed?{icon:{source:"issue-closed.svg",tintColor:Ae.Color.Purple},text:"Closed",color:Ae.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:Ae.Color.Green},text:"Open",color:Ae.Color.Green}}function Mt(e){return q(e.author)}var nr=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],or="sort:updated-desc",mo=/\brepo:([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\b/i,Mo=/(?:https?:\/\/github\.com\/)?([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)(?:\/issues\/|#)(\d+)\b/i,Ro=/\b(?:repo|author|assignee|mentions|commenter|involves|team|label|milestone|project|status|head|base|language|is|type|state|user|org|sort|archived|no|review|draft|created|updated|closed|linked|in|comments|interactions|reactions):[^\s]+/gi;function ir(e,r){let t=e.match(Mo);if(t)return{owner:t[1],name:t[2],issueNumber:Number.parseInt(t[3],10)};let o=e.match(mo),n=r?.replace(/^repo:/,""),a=o?`${o[1]}/${o[2]}`:n?.includes("/")?n:null;if(!a)return null;let u=e.replace(Ro," ").replace(/\s+/g," ").trim().match(/^#?(\d+)$/)??e.match(/(?:^|\s)#(\d+)(?:\s|$)/);if(!u)return null;let[i,l]=a.split("/");return!i||!l?null:{owner:i,name:l,issueNumber:Number.parseInt(u[1],10)}}function sr(e){return e.replace(/(^|\s)#(\d+)(?=\s|$)/g,"$1$2").trim()}var Ee=require("@raycast/api"),cr=require("date-fns");var y=require("@raycast/api"),Rt=require("@raycast/utils"),At=require("react");var ur=require("@raycast/utils");function Pe(){let{github:e}=E(),{data:r}=(0,ur.useCachedPromise)(async()=>(await e.getViewer()).viewer);return r}var f=require("react/jsx-runtime");function et({issue:e,mutateList:r,mutateDetail:t,children:o,setSortQuery:n,sortQuery:a}){let{github:d}=E(),u=Pe();async function i(){r&&await r(),t&&await t()}async function l(){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:`Reopening issue #${e.number}`}),await d.reopenIssue({nodeId:e.id}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:`Issue #${e.number} is now open`})}catch(A){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed reopening issue",message:x(A)})}}async function p(){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:`Closing issue #${e.number} as completed`}),await d.closeIssue({nodeId:e.id,stateReason:"COMPLETED"}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:`Issue #${e.number} closed as completed`})}catch(A){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed closing issue as completed",message:x(A)})}}async function c(){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:`Closing issue #${e.number} as not planned`}),await d.closeIssue({nodeId:e.id,stateReason:"NOT_PLANNED"}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:`Issue #${e.number} closed as not planned`})}catch(A){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed closing issue as not planned",message:x(A)})}}async function M(A){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Assigning to me"});let O=e.assignees.nodes?.filter(w=>!!w).map(w=>w?.id)??[];await d.changeIssueAssignees({issueId:e.id,assigneeIds:[...O,A]}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Assigned to me"})}catch(O){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed assigning to me",message:x(O)})}}async function g(A){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Un-assigning from me"});let O=e.assignees.nodes?.filter(w=>!!w).map(w=>w?.id)??[];await d.changeIssueAssignees({issueId:e.id,assigneeIds:O?.filter(w=>w!==A)}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Un-assigned from me"})}catch(O){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed un-assigning from me",message:x(O)})}}async function S(){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:`Creating branch for issue #${e.number}`});let A=e.repository.defaultBranchRef?.target?.oid;if(!A)throw new Error("Repository default branch commit SHA is unavailable");let w=(await d.createLinkedBranch({input:{issueId:e.id,oid:A}})).createLinkedBranch?.linkedBranch?.ref?.name;await i(),w&&await(0,y.showToast)({style:y.Toast.Style.Success,title:`${w} is created`,primaryAction:{title:"Copy Branch Name",shortcut:y.Keyboard.Shortcut.Common.Copy,onAction:()=>y.Clipboard.copy(w)}})}catch(A){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed creating a branch",message:x(A)})}}async function P(A,O){if(await(0,y.confirmAlert)({icon:y.Icon.Trash,title:"Delete the branch",message:`${O} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:y.Alert.ActionStyle.Destructive}}))try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Deleting a branch"}),await d.deleteLinkedBranch({input:{linkedBranchId:A}}),await i(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Deleted the branch"})}catch(w){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed deleting the branch",message:x(w)})}}let _=q(u),R=e.assignees.nodes?.some(A=>A?.isViewer),h=e.linkedBranches?.nodes?.length?e.linkedBranches.nodes[0]:null;return(0,f.jsxs)(y.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[o,(0,f.jsx)(y.Action.OpenInBrowser,{url:e.url}),(0,f.jsxs)(y.ActionPanel.Section,{children:[u?(0,f.jsx)(y.Action,{title:R?"Unassign from Me":"Assign to Me",icon:_.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>R?g(u.id):M(u.id)}):null,(0,f.jsx)(Ao,{issue:e,mutate:i}),(0,f.jsx)(Po,{issue:e,mutate:i}),h?null:(0,f.jsx)(y.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:y.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>S()}),(0,f.jsx)(Eo,{issue:e,mutate:i})]}),(0,f.jsx)(y.ActionPanel.Section,{children:e.closed?(0,f.jsx)(y.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:y.Color.Green},onAction:l}):(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(y.Action,{title:"Close Issue as Completed",style:y.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:y.Color.Red},onAction:p}),(0,f.jsx)(y.Action,{title:"Close Issue as Not Planned",style:y.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:y.Color.Red},onAction:c}),h?(0,f.jsx)(y.Action,{title:"Delete Issue Branch",style:y.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:y.Color.Red},onAction:()=>P(h?.id||"",h.ref?.name??"")}):null]})}),(0,f.jsxs)(y.ActionPanel.Section,{children:[(0,f.jsx)(y.Action.CopyToClipboard,{content:e.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,f.jsx)(y.Action.CopyToClipboard,{content:e.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,f.jsx)(y.Action.CopyToClipboard,{content:e.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,f.jsx)(y.Action.CopyToClipboard,{content:`[${e.title}](${e.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),h?.ref?.name?(0,f.jsx)(y.Action.CopyToClipboard,{content:h.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,f.jsxs)(y.ActionPanel.Section,{children:[(0,f.jsx)(_e,{data:nr,sortQuery:a,setSortQuery:n}),(0,f.jsx)(y.Action,{icon:y.Icon.ArrowClockwise,title:"Refresh",onAction:i,shortcut:y.Keyboard.Shortcut.Common.Refresh})]})]})}function Ao({issue:e,mutate:r}){let{github:t}=E(),[o,n]=(0,At.useState)(!1),{data:a,isLoading:d}=(0,Rt.useCachedPromise)(async i=>t.repositoryCollaboratorsForIssues({owner:i.repository.owner.login,name:i.repository.name,issueNumber:i.number}),[e],{execute:o});async function u({id:i,text:l}){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Adding assignee",message:l});let p=a?.repository?.issue?.assignees.nodes?.filter(c=>!!c).map(c=>c?.id)??[];await t.changeIssueAssignees({issueId:e.id,assigneeIds:[...p,i]}),await r(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Added assignee",message:l})}catch(p){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed adding assignee",message:x(p)})}}return(0,f.jsx)(y.ActionPanel.Submenu,{title:"Add Assignee",icon:y.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>n(!0),children:d?(0,f.jsx)(y.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(i=>{if(!i)return null;let l=q(i);return(0,f.jsx)(y.Action,{title:l.text,icon:l.icon,onAction:()=>u({id:i.id,text:l.text})},i.id)})})}function Po({issue:e,mutate:r}){let{github:t}=E(),[o,n]=(0,At.useState)(!1),{data:a,isLoading:d}=(0,Rt.useCachedPromise)(async i=>t.repositoryProjectsForIssues({owner:i.repository.owner.login,name:i.repository.name,issueNumber:i.number}),[e],{execute:o});async function u({id:i,text:l}){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Adding to project",message:l}),await t.addIssueToProject({issueId:e.id,projectId:i}),await r(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Added to project",message:l})}catch(p){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed adding to project",message:x(p)})}}return(0,f.jsx)(y.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:y.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>n(!0),children:d?(0,f.jsx)(y.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(i=>i?(0,f.jsx)(y.Action,{title:i.title,onAction:()=>u({id:i.id,text:i.title})},i.id):null)})}function Eo({issue:e,mutate:r}){let{github:t}=E(),[o,n]=(0,At.useState)(!1),{data:a,isLoading:d}=(0,Rt.useCachedPromise)(async l=>t.milestonesForRepository({owner:l.repository.owner.login,name:l.repository.name}),[e],{execute:o});async function u(){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Removing milestone"}),await t.changeIssueMilestone({issueId:e.id,milestoneId:null}),await r(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Removed milestone"})}catch(l){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed removing milestone",message:x(l)})}}async function i({id:l,text:p}){try{await(0,y.showToast)({style:y.Toast.Style.Animated,title:"Setting milestone",message:p}),await t.changeIssueMilestone({issueId:e.id,milestoneId:l}),await r(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Milestone set",message:p})}catch(c){await(0,y.showToast)({style:y.Toast.Style.Failure,title:"Failed setting milestone",message:x(c)})}}return(0,f.jsx)(y.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:y.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>n(!0),children:d?(0,f.jsx)(y.Action,{title:"Loading\u2026"}):(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(y.Action,{title:"No Milestone",onAction:()=>u()}),a?.repository?.milestones?.nodes?.map(l=>l?(0,f.jsx)(y.Action,{title:l.title,onAction:()=>i({id:l.id,text:l.title}),autoFocus:e.milestone?.id===l.id},l.id):null)]})})}var z=require("@raycast/api"),pr=require("@raycast/utils"),lr=require("date-fns");var G=require("react/jsx-runtime");function zt({initialIssue:e,mutateList:r,isRoot:t=!1}){let{github:o}=E(),n=Pe(),{data:a,isLoading:d,mutate:u}=(0,pr.useCachedPromise)(async M=>(await o.issueDetails({nodeId:M})).node,[e.id],{initialData:e}),i=`# ${a.title}`;a?.body&&(i+=`

${a.body}`);let l=mt(a),p=Mt(a),c=a.linkedBranches.nodes?.length?a.linkedBranches.nodes[0]?.ref?.name:null;return(0,G.jsx)(z.Detail,{isLoading:d,markdown:i,navigationTitle:t?void 0:`#${a.number}`,metadata:(0,G.jsxs)(z.Detail.Metadata,{children:[(0,G.jsx)(z.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,G.jsx)(z.Detail.Metadata.TagList,{title:"Status",children:(0,G.jsx)(z.Detail.Metadata.TagList.Item,{...l})}),c?(0,G.jsx)(z.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:z.Color.PrimaryText},text:c}):null,a.updatedAt?(0,G.jsx)(z.Detail.Metadata.Label,{title:"Updated",text:(0,lr.format)(new Date(a.updatedAt),"dd MMM")}):null,(0,G.jsx)(z.Detail.Metadata.Label,{title:"Author",...p}),a.assignees&&a.assignees.totalCount>0?(0,G.jsx)(z.Detail.Metadata.TagList,{title:ie(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(M=>{if(!M)return null;let g=q(M);return(0,G.jsx)(z.Detail.Metadata.TagList.Item,{...g},M.id)})}):null,a.labels&&a.labels.totalCount>0?(0,G.jsx)(z.Detail.Metadata.TagList,{title:ie(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(M=>M?(0,G.jsx)(z.Detail.Metadata.TagList.Item,{text:M.name,color:M.color},M.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,G.jsx)(z.Detail.Metadata.TagList,{title:ie(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(M=>M?(0,G.jsx)(z.Detail.Metadata.TagList.Item,{text:M.title},M.id):null)}):null,a.milestone?(0,G.jsx)(z.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,G.jsx)(et,{issue:a,viewer:n,mutateList:r,mutateDetail:u})})}var tt=require("react/jsx-runtime");function Gt({issue:e,viewer:r,mutateList:t,sortQuery:o,setSortQuery:n}){let a=new Date(e.updatedAt),d=Mt(e),u=mt(e),i=[{date:a,tooltip:`Updated: ${(0,cr.format)(a,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:d.icon,tooltip:`Author: ${d.text}`}];e.comments.totalCount>0&&i.unshift({text:`${e.comments.totalCount}`,icon:Ee.Icon.Bubble}),e.linkedBranches?.nodes?.length&&i.unshift({icon:{source:"branch.svg",tintColor:Ee.Color.SecondaryText},tooltip:e.linkedBranches.nodes[0]?.ref?.name});let l=[`${e.number}`];return e.author?.login&&l.push(e.author.login),(0,tt.jsx)(Ee.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:u.icon,tooltip:`Status: ${u.text}`},keywords:l,accessories:i,actions:(0,tt.jsx)(et,{issue:e,mutateList:t,viewer:r,sortQuery:o,setSortQuery:n,children:(0,tt.jsx)(Ee.Action.Push,{title:"Show Details",icon:Ee.Icon.Sidebar,target:(0,tt.jsx)(zt,{initialIssue:e,viewer:r,mutateList:t})})})},e.id)}var Se=require("react/jsx-runtime"),Co=20;function fo(e){return(0,Se.jsxs)(se.List.Dropdown,{tooltip:"Status",value:e.value,onChange:r=>e.onChange(r),children:[(0,Se.jsx)(se.List.Dropdown.Item,{value:"open",title:"Open",icon:{source:"issue-open.svg",tintColor:se.Color.Green}}),(0,Se.jsx)(se.List.Dropdown.Item,{value:"closed",title:"Closed",icon:{source:"issue-closed.svg",tintColor:se.Color.Purple}}),(0,Se.jsx)(se.List.Dropdown.Item,{value:"all",title:"All",icon:{source:"issue-open.svg",tintColor:se.Color.PrimaryText}})]})}function dr(e){let{github:r}=E(),[t,o]=(0,yr.useState)(""),[n,a]=(0,at.useCachedState)("status-filter","open",{cacheNamespace:"github-repo-issue"}),[d,u]=(0,at.useCachedState)("sort-query",or,{cacheNamespace:"github-repo-issue"}),i=e.repo&&e.repo.length>0?`repo:${e.repo}`:"",{data:l,isLoading:p,mutate:c,pagination:M}=(0,at.useCachedPromise)((S,P,_)=>async R=>{let h=_==="all"?"":`is:${_}`,A=ir(S,e.repo);if(A&&R.page===0)try{let ge=(await r.issueByNumber(A)).repository?.issue,me=_==="all"||(_==="closed"?ge?.closed:!ge?.closed);if(ge&&me)return{data:[ge],hasMore:!1}}catch{}let O=await r.searchIssues({query:`is:issue ${h} ${P} ${i} ${sr(S)}`.replace(/\s+/g," ").trim(),numberOfItems:Co,after:R.page>0?R.cursor:void 0});return{data:O.search.nodes?.map(w=>w)??[],hasMore:O.search.pageInfo.hasNextPage,cursor:O.search.pageInfo.endCursor??void 0}},[t,d,n]),g=ce(l??[]);return(0,Se.jsx)(se.List,{isLoading:p,onSearchTextChange:o,navigationTitle:e.repo,searchBarPlaceholder:"Filter by title or #123",throttle:!0,pagination:M,searchBarAccessory:(0,Se.jsx)(fo,{value:n,onChange:a}),children:(0,Se.jsx)(se.List.Section,{title:"Issues",subtitle:`${g.length}`,children:g.map(S=>(0,Se.jsx)(Gt,{issue:S,mutateList:c,sortQuery:d,setSortQuery:u},S.id))})})}var Y=require("@raycast/api"),ot=require("@raycast/utils"),Cr=require("react");var ee=require("@raycast/api"),Xt=require("date-fns"),Er=require("react");var s=require("@raycast/api"),ke=require("@raycast/utils"),Fe=require("react");var V=require("@raycast/api"),Pt=require("@raycast/utils");var be=require("react/jsx-runtime");function Ht({pullRequest:e,mutate:r}){let{github:t}=E(),{pop:o}=(0,V.useNavigation)(),{handleSubmit:n,itemProps:a}=(0,Pt.useForm)({async onSubmit(d){try{await(0,V.showToast)({style:V.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:d.comment,event:d.event}),await r(),o(),await(0,V.showToast)({style:V.Toast.Style.Success,title:"Review added"})}catch(u){await(0,V.showToast)({style:V.Toast.Style.Failure,title:"Failed to add review",message:x(u)})}},validation:{comment:Pt.FormValidation.Required}});return(0,be.jsxs)(V.Form,{actions:(0,be.jsx)(V.ActionPanel,{children:(0,be.jsx)(V.Action.SubmitForm,{title:"Submit",icon:V.Icon.Plus,onSubmit:n})}),children:[(0,be.jsx)(V.Form.TextArea,{...a.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,be.jsxs)(V.Form.Dropdown,{...a.event,title:"Review Type",children:[(0,be.jsx)(V.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,be.jsx)(V.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,be.jsx)(V.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var br=require("node:child_process"),$t=require("node:fs"),Ir=Ge(require("node:path")),gr=require("node:util"),U=require("@raycast/api"),we=require("@raycast/utils");function Sr(e,r){let t=e.trim(),o=/^[^@/\s]+@github\.com:(.+)$/i.exec(t),n,a;if(o)n="ssh",a=o[1];else{let u;try{u=new URL(t)}catch{return}if(u.hostname.toLowerCase()!=="github.com")return;if(u.protocol==="ssh:")n="ssh";else if(u.protocol==="https:")n="https";else return;a=u.pathname}return a.replace(/^\/+|\/+$/g,"").replace(/\.git$/i,"").toLowerCase()===r.toLowerCase()?n:void 0}var Ce=require("react/jsx-runtime");function Et(e){return{title:"Copy Error",onAction:()=>U.Clipboard.copy(e)}}function Qt({pullRequest:e}){let{repositoryCloneProtocol:r}=(0,U.getPreferenceValues)(),{itemProps:t,handleSubmit:o}=(0,we.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(n){let a=e.repository.name,d=e.repository.nameWithOwner,u=Ir.default.join(n.clonePath[0],a),i=(0,gr.promisify)(br.execFile);try{await(0,U.showToast)({title:`Checking out PR #${e.number}`,style:U.Toast.Style.Animated});let l;if(n.checkoutTool==="gh"){let p=await lt();if(!p.available){let c=p.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,we.showFailureToast)(c,{title:p.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:Et(c)});return}(0,$t.existsSync)(u)||(await(0,U.showToast)({title:`Cloning ${d}`,message:`to ${u}`,style:U.Toast.Style.Animated}),await i(p.executable,pt(d,{targetDir:u}))),await(0,U.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:U.Toast.Style.Animated}),await i(p.executable,["pr","checkout",String(e.number),"--repo",d],{cwd:u}),l=`Checked out PR #${e.number} in ${a}`}else{(0,$t.existsSync)(u)||(await(0,U.showToast)({title:`Cloning ${d}`,message:`to ${u}`,style:U.Toast.Style.Animated}),await i("git",Ze(d,r,{targetDir:u}))),await(0,U.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:U.Toast.Style.Animated});let p=await i("git",["config","--get-all","remote.origin.url"],{cwd:u}).then(({stdout:g})=>g.split(`
`)[0].trim()).catch(()=>""),c=Sr(p,d)==="ssh"?"ssh":r,M=ct(d,c);await i("git",["fetch",M,`refs/pull/${e.number}/head`],{cwd:u}),await i("git",["switch","--detach","FETCH_HEAD"],{cwd:u}),l=`Checked out PR #${e.number} (detached HEAD)`}await(0,U.open)(u),await(0,U.popToRoot)(),await(0,U.showHUD)(l)}catch(l){let p=l instanceof Error?l.message:String(l);if(p.includes("Repository not found")){await(0,we.showFailureToast)(l,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:Et(p)});return}if(p.includes("already exists")){await(0,we.showFailureToast)(l,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:Et(p)});return}await(0,we.showFailureToast)(l,{title:"Failed checking out pull request",primaryAction:Et(p)})}}});return(0,Ce.jsxs)(U.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,Ce.jsx)(U.ActionPanel,{children:(0,Ce.jsx)(U.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:o})}),children:[(0,Ce.jsx)(U.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,Ce.jsx)(U.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,Ce.jsx)(U.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:st.map(n=>(0,Ce.jsx)(U.Form.Dropdown.Item,{value:n,title:ut[n]},n))})]})}var W=require("@raycast/api"),mr=require("@raycast/utils"),Ct=require("date-fns");var ae=require("react/jsx-runtime");function Wt({pullRequest:e}){let{github:r}=E(),{data:t,isLoading:o,pagination:n}=(0,mr.useCachedPromise)(d=>async({cursor:u})=>{let l=(await r.pullRequestCommits({nodeId:d.id,numberOfItems:25,before:u})).node,p=l.commits.nodes?.filter(c=>c!=null)??[];return p.sort((c,M)=>{let g=c.commit.authoredDate,S=M.commit.authoredDate;return(0,Ct.compareDesc)(new Date(g),new Date(S))}),{data:p,hasMore:l.commits.pageInfo.hasPreviousPage,cursor:l.commits.pageInfo.startCursor??void 0}},[e]),a=[...new Map((t??[]).map(d=>[d.commit.id,d])).values()];return(0,ae.jsx)(W.List,{navigationTitle:`#${e.number} Commits`,isLoading:o,pagination:n,children:a.map(d=>{let u=d.commit,i=new Date(u.authoredDate),l=[{date:i,tooltip:(0,Ct.format)(i,"EEEE d MMMM yyyy 'at' HH:mm")}];if(u.statusCheckRollup?.state){let c=It(u.statusCheckRollup.state);c&&l.unshift(c)}let p;if(u.author){let c={source:u.author.avatarUrl,mask:W.Image.Mask.Circle};p=u.author.name?{value:c,tooltip:u.author.name}:c}return(0,ae.jsx)(W.List.Item,{title:u.message,subtitle:{value:u.abbreviatedOid,tooltip:u.oid},accessories:l,...p?{icon:p}:{},actions:(0,ae.jsxs)(W.ActionPanel,{children:[(0,ae.jsx)(W.Action.OpenInBrowser,{title:"Open Commit in Browser",url:u.url}),(0,ae.jsx)(W.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:u.treeUrl}),(0,ae.jsxs)(W.ActionPanel.Section,{children:[(0,ae.jsx)(W.Action.CopyToClipboard,{content:u.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,ae.jsx)(W.Action.CopyToClipboard,{content:u.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,ae.jsx)(W.Action.CopyToClipboard,{content:u.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,ae.jsx)(W.Action.CopyToClipboard,{content:u.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},u.id)})})}var Rr=require("node:crypto"),N=require("@raycast/api"),ft=require("@raycast/utils");var K=require("react/jsx-runtime"),Mr=100,Do=4;function Kt({pullRequest:e}){let{octokit:r}=E(),{data:t,isLoading:o,pagination:n}=(0,ft.useCachedPromise)((u,i,l)=>async({page:p})=>{let{data:c}=await r.pulls.listFiles({owner:u,repo:i,pull_number:l,per_page:Mr,page:p+1});return{data:c,hasMore:c.length===Mr}},[e.repository.owner.login,e.repository.name,e.number],{async onError(u){await(0,ft.showFailureToast)(u,{title:"Failed loading changed files"})}}),a=t??[],d="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,K.jsxs)(N.List,{isLoading:o,isShowingDetail:o||a.length>0,pagination:n,navigationTitle:`#${e.number} Diff`,children:[(0,K.jsx)(N.List.Section,{title:ie(a.length,"file",{withNumber:!0}),subtitle:d,children:a.map(u=>{let i=$a(u.status);return(0,K.jsx)(N.List.Item,{title:u.filename,icon:{value:i.icon,tooltip:i.tooltip},subtitle:u.previous_filename?{value:u.previous_filename,tooltip:`${u.previous_filename} \u2192 ${u.filename}`}:void 0,accessories:[{text:{value:`+${u.additions}`,color:N.Color.Green}},{text:{value:`\u2212${u.deletions}`,color:N.Color.Red}}],detail:(0,K.jsx)(N.List.Item.Detail,{markdown:_o(u)}),actions:(0,K.jsxs)(N.ActionPanel,{title:u.filename,children:[(0,K.jsx)(N.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${Uo(u.filename)}`}),(0,K.jsx)(N.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,K.jsxs)(N.ActionPanel.Section,{children:[(0,K.jsx)(N.Action.CopyToClipboard,{content:u.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),u.patch?(0,K.jsx)(N.Action.CopyToClipboard,{content:u.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},u.sha+u.filename)})}),(0,K.jsx)(N.List.EmptyView,{icon:N.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,K.jsx)(N.ActionPanel,{children:(0,K.jsx)(N.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function _o(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:r,remainingLines:t}=Qa(e.patch),o=xo(r),n=`${o}diff
${r}
${o}`;return t===0?n:`${n}

_\u2026 truncated, ${ie(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function xo(e){let r=0;for(let[t]of e.matchAll(/`+/g))r=Math.max(r,t.length);return"`".repeat(Math.max(Do,r+1))}function Uo(e){return(0,Rr.createHash)("sha256").update(e).digest("hex")}var m=require("react/jsx-runtime");function rt({pullRequest:e,viewer:r,mutateList:t,mutateDetail:o,children:n,sortQuery:a,setSortQuery:d}){let{github:u}=E();async function i(){t&&await t(),o&&await o()}async function l(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await u.reopenPullRequest({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(B){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed reopening pull request",message:x(B)})}}async function p(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await u.markPullRequestReadyForReview({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(B){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:x(B)})}}async function c(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await u.closePullRequest({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(B){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed closing pull request",message:x(B)})}}async function M(B){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await u.mergePullRequest({nodeId:e.id,method:B}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(oe){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed merging pull request",message:x(oe)})}}async function g(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await u.addPullRequestToMergeQueue({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(B){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:x(B)})}}async function S(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await u.removePullRequestFromMergeQueue({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(B){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:x(B)})}}async function P(B){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await u.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:B}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(oe){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed enabling auto-merge",message:x(oe)})}}async function _(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await u.disablePullRequestAutoMerge({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(B){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed disabling auto-merge",message:x(B)})}}async function R(B){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Assigning to me"});let oe=e.assignees.nodes?.filter(Me=>!!Me).map(Me=>Me?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...oe,B]}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Assigned to me"})}catch(oe){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed assigning to me",message:x(oe)})}}async function h(B){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Un-assigning from me"});let oe=e.assignees.nodes?.filter(Me=>!!Me).map(Me=>Me?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:oe?.filter(Me=>Me!==B)}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Un-assigned from me"})}catch(oe){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed un-assigning from me",message:x(oe)})}}let A=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",O=!e.closed&&!e.merged,w=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===r?.login:!1,ge=O&&e.isDraft&&w,me=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),Ue=O&&e.repository.autoMergeAllowed,F=A||Ue,ve=q(r),Le=e.assignees.nodes?.some(B=>B?.isViewer),{isOpenInBrowser:Tr}=(0,s.getPreferenceValues)(),na=(0,m.jsx)(s.Action.OpenInBrowser,{url:e.permalink}),[wr,Or]=Tr?[na,n]:[n,na];return(0,m.jsxs)(s.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[wr,Or,(0,m.jsx)(s.Action.Push,{icon:s.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,m.jsx)(Ht,{pullRequest:e,mutate:i})}),(0,m.jsx)(s.Action.Push,{icon:{source:"commit.svg",tintColor:s.Color.PrimaryText},title:"See Commits",shortcut:s.Keyboard.Shortcut.Common.Copy,target:(0,m.jsx)(Wt,{pullRequest:e})}),(0,m.jsx)(s.Action.Push,{icon:s.Icon.CodeBlock,title:"View Diff",shortcut:s.Keyboard.Shortcut.Common.RemoveAll,target:(0,m.jsx)(Kt,{pullRequest:e})}),(0,m.jsx)(s.Action.Push,{icon:s.Icon.Download,title:"Checkout Pull Request",shortcut:s.Keyboard.Shortcut.Common.OpenWith,target:(0,m.jsx)(Qt,{pullRequest:e})}),F&&(0,m.jsxs)(s.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,m.jsx)(m.Fragment,{children:e.isInMergeQueue?(0,m.jsx)(s.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>S()}):A?(0,m.jsx)(s.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>g()}):null}):A?(0,m.jsxs)(m.Fragment,{children:[e.repository.mergeCommitAllowed?(0,m.jsx)(s.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>M("MERGE")}):null,e.repository.squashMergeAllowed?(0,m.jsx)(s.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>M("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,m.jsx)(s.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>M("REBASE")}):null]}):null,Ue&&!e.autoMergeRequest&&me.length===1&&(0,m.jsx)(s.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},onAction:()=>P(me[0])}),Ue&&!e.autoMergeRequest&&me.length>1&&(0,m.jsx)(s.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},children:me.map(B=>(0,m.jsx)(s.Action,{title:Ga(B),onAction:()=>P(B)},B))}),O&&e.autoMergeRequest&&(0,m.jsx)(s.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},onAction:()=>_()})]}),(0,m.jsxs)(s.ActionPanel.Section,{children:[(0,m.jsx)(vo,{pullRequest:e,mutate:i}),r?(0,m.jsx)(s.Action,{title:Le?"Unassign from Me":"Assign to Me",icon:ve.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>Le?h(r.id):R(r.id)}):null,(0,m.jsx)(ho,{pullRequest:e,mutate:i}),(0,m.jsx)(To,{pullRequest:e,mutate:i}),(0,m.jsx)(wo,{pullRequest:e,mutate:i}),(0,m.jsx)(Oo,{pullRequest:e,mutate:i})]}),(0,m.jsxs)(s.ActionPanel.Section,{children:[ge?(0,m.jsx)(s.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>p()}):null,e.closed&&!e.merged?(0,m.jsx)(s.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:s.Color.PrimaryText},onAction:()=>l()}):null,e.closed?null:(0,m.jsx)(s.Action,{title:"Close Pull Request",style:s.Action.Style.Destructive,icon:s.Icon.XMarkCircle,onAction:()=>c()})]}),(0,m.jsxs)(s.ActionPanel.Section,{children:[(0,m.jsx)(s.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,m.jsx)(s.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,m.jsx)(s.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,m.jsx)(s.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,m.jsx)(s.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,m.jsxs)(s.ActionPanel.Section,{children:[(0,m.jsx)(_e,{data:Ka,sortQuery:a,setSortQuery:d}),(0,m.jsx)(s.Action,{icon:s.Icon.ArrowClockwise,title:"Refresh",onAction:i,shortcut:s.Keyboard.Shortcut.Common.Refresh})]})]})}function vo({pullRequest:e,mutate:r}){let{github:t}=E(),[o,n]=(0,Fe.useState)(!1),[a,d]=(0,Fe.useState)(""),{data:u,isLoading:i}=(0,ke.useCachedPromise)(async(p,c)=>t.repositoryCollaboratorsForPullRequests({owner:p.repository.owner.login,name:p.repository.name,pullRequestNumber:p.number,searchQuery:c}),[e,a],{execute:o});async function l({id:p,text:c}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Requesting review",message:c}),await t.requestReview({pullRequestId:e.id,collaboratorId:p}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Requested review",message:c})}catch(M){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed requesting review",message:x(M)})}}return(0,m.jsx)(s.ActionPanel.Submenu,{title:"Request Review",icon:s.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>n(!0),onSearchTextChange:d,isLoading:i,children:u?.repository?.collaborators?.nodes?.filter(p=>!p?.isViewer).map(p=>{if(!p)return null;let c=q(p);return(0,m.jsx)(s.Action,{title:c.text,icon:c.icon,onAction:()=>l({id:p.id,text:c.text})},p.id)})})}function ho({pullRequest:e,mutate:r}){let{github:t}=E(),[o,n]=(0,Fe.useState)(!1),{data:a,isLoading:d}=(0,ke.useCachedPromise)(async i=>t.repositoryCollaboratorsForPullRequests({owner:i.repository.owner.login,name:i.repository.name,pullRequestNumber:i.number}),[e],{execute:o});async function u({id:i,text:l}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Adding assignee",message:l});let p=a?.repository?.pullRequest?.assignees.nodes?.filter(c=>!!c).map(c=>c?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...p,i]}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Added assignee",message:l})}catch(p){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding assignee",message:x(p)})}}return(0,m.jsx)(s.ActionPanel.Submenu,{title:"Add Assignee",icon:s.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>n(!0),children:d?(0,m.jsx)(s.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(i=>{if(!i)return null;let l=q(i);return(0,m.jsx)(s.Action,{title:l.text,icon:l.icon,onAction:()=>u({id:i.id,text:l.text})},i.id)})})}function To({pullRequest:e,mutate:r}){let{github:t}=E(),[o,n]=(0,Fe.useState)(!1),{data:a,isLoading:d}=(0,ke.useCachedPromise)(async i=>t.repositoryProjectsForPullRequests({owner:i.repository.owner.login,name:i.repository.name,pullRequestNumber:i.number}),[e],{execute:o});async function u({id:i,text:l}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Adding to project",message:l}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:i}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Added to project",message:l})}catch(p){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding to project",message:x(p)})}}return(0,m.jsx)(s.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>n(!0),children:d?(0,m.jsx)(s.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(i=>i?(0,m.jsx)(s.Action,{title:i.title,onAction:()=>u({id:i.id,text:i.title})},i.id):null)})}function wo({pullRequest:e,mutate:r}){let{github:t}=E(),[o,n]=(0,Fe.useState)(!1),{data:a,isLoading:d}=(0,ke.useCachedPromise)(async l=>t.milestonesForRepository({owner:l.repository.owner.login,name:l.repository.name}),[e],{execute:o});async function u(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Removed milestone"})}catch(l){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed removing milestone",message:x(l)})}}async function i({id:l,text:p}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Setting milestone",message:p}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:l}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Milestone set",message:p})}catch(c){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed setting milestone",message:x(c)})}}return(0,m.jsx)(s.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>n(!0),children:d?(0,m.jsx)(s.Action,{title:"Loading\u2026"}):(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(s.Action,{title:"No Milestone",onAction:()=>u()}),a?.repository?.milestones?.nodes?.map(l=>l?(0,m.jsx)(s.Action,{title:l.title,onAction:()=>i({id:l.id,text:l.title}),autoFocus:e.milestone?.id===l.id},l.id):null)]})})}function Oo({pullRequest:e}){let{github:r}=E(),{data:t,isLoading:o}=(0,ke.useCachedPromise)(async n=>{let u=(await r.commentsForPullRequest({owner:n.repository.owner.login,name:n.repository.name,number:n.number}))?.repository?.pullRequest?.comments.nodes?.filter(p=>p?.author?.login==="vercel");return u?.length?u.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,m.jsx)(m.Fragment,{children:o?(0,m.jsx)(s.Action,{title:"Loading\u2026"}):t&&(0,m.jsx)(s.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:s.Color.PrimaryText}})})}var D=require("@raycast/api"),Ar=require("@raycast/utils"),Pr=require("date-fns");var v=require("react/jsx-runtime");function Yt({initialPullRequest:e,mutateList:r,isRoot:t=!1}){let{github:o}=E(),n=Pe(),{data:a,isLoading:d,mutate:u}=(0,Ar.useCachedPromise)(async S=>(await o.pullRequestDetails({nodeId:S})).node,[e.id],{initialData:e}),i=`# ${a.title}`;a?.body&&(i+=`

${a.body}`);let l=Je(a),p=St(a),c=dt(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),M=bt(a),g=za(a);return(0,v.jsx)(D.Detail,{isLoading:d,markdown:i,navigationTitle:t?void 0:`#${a.number}`,metadata:(0,v.jsxs)(D.Detail.Metadata,{children:[(0,v.jsx)(D.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,v.jsxs)(D.Detail.Metadata.TagList,{title:"Status",children:[(0,v.jsx)(D.Detail.Metadata.TagList.Item,{...l}),a.autoMergeRequest&&(0,v.jsx)(D.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:D.Color.Yellow})]}),p?(0,v.jsx)(D.Detail.Metadata.Label,{title:"Review",text:p.text,icon:{source:D.Icon[p.icon],tintColor:D.Color[p.color]}}):null,c?(0,v.jsx)(D.Detail.Metadata.Label,{title:"Checks",text:c.text,icon:D.Icon[c.icon]}):null,(0,v.jsx)(D.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,v.jsx)(D.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,v.jsx)(D.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,v.jsx)(D.Detail.Metadata.Label,{title:"Created",text:(0,Pr.format)(new Date(a.createdAt),"dd MMM")}):null,(0,v.jsx)(D.Detail.Metadata.Label,{title:"Author",...M}),g.changesRequested.length>0?(0,v.jsx)(D.Detail.Metadata.TagList,{title:"Changes Requested",children:g.changesRequested.map(S=>(0,v.jsx)(D.Detail.Metadata.TagList.Item,{...q(S),color:D.Color.Red},S.id))}):null,g.approved.length>0?(0,v.jsx)(D.Detail.Metadata.TagList,{title:"Approved",children:g.approved.map(S=>(0,v.jsx)(D.Detail.Metadata.TagList.Item,{...q(S),color:D.Color.Green},S.id))}):null,g.commented.length>0?(0,v.jsx)(D.Detail.Metadata.TagList,{title:"Commented",children:g.commented.map(S=>(0,v.jsx)(D.Detail.Metadata.TagList.Item,{...q(S),color:D.Color.Blue},S.id))}):null,g.pending.length>0?(0,v.jsx)(D.Detail.Metadata.TagList,{title:"Pending Review",children:g.pending.map(S=>(0,v.jsx)(D.Detail.Metadata.TagList.Item,{...q(S),color:D.Color.Yellow},S.id))}):null,a.assignees&&a.assignees.totalCount>0?(0,v.jsx)(D.Detail.Metadata.TagList,{title:ie(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(S=>{if(!S)return null;let P=q(S);return(0,v.jsx)(D.Detail.Metadata.TagList.Item,{...P},S.id)})}):null,a.labels&&a.labels.totalCount>0?(0,v.jsx)(D.Detail.Metadata.TagList,{title:ie(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(S=>S?(0,v.jsx)(D.Detail.Metadata.TagList.Item,{text:S.name,color:S.color},S.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,v.jsx)(D.Detail.Metadata.TagList,{title:ie(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(S=>S?(0,v.jsx)(D.Detail.Metadata.TagList.Item,{text:S.title},S.id):null)}):null,a.milestone?(0,v.jsx)(D.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,v.jsx)(rt,{pullRequest:a,viewer:n,mutateList:r,mutateDetail:u})})}var nt=require("react/jsx-runtime");function Zt({pullRequest:e,viewer:r,mutateList:t,sortQuery:o,setSortQuery:n,showAuthor:a=!1}){let d=new Date(e.updatedAt),u=(0,Er.useMemo)(()=>Ha(e),[e]),i=a?bt(e):null,l=Je(e),p=Wa(e),c=[{text:(0,Xt.format)(d,"MMM dd"),tooltip:`Updated: ${(0,Xt.format)(d,"EEEE d MMMM yyyy 'at' HH:mm")}`}];if(c.unshift({text:{value:`${u}`,color:u>0?ee.Color.PrimaryText:ee.Color.SecondaryText},icon:ee.Icon.Bubble}),c.unshift(p??{icon:{source:ee.Icon.Circle,tintColor:ee.Color.SecondaryText},tooltip:"No review requested"}),e.repository.autoMergeAllowed&&e.autoMergeRequest&&c.unshift({tag:{value:"Auto-merge",color:ee.Color.Yellow}}),e.commits.nodes){let g=e.commits.nodes[0]?.commit.statusCheckRollup?.state,S=g?It(g):null;S&&c.unshift(S)}i&&c.splice(c.length-1,0,{icon:i.icon,tooltip:`Author: ${i.text}`});let M=[`${e.number}`];return e.author?.login&&M.push(e.author.login),(0,nt.jsx)(ee.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:l.icon,tooltip:`Status: ${l.text}`},keywords:M,accessories:c,actions:(0,nt.jsx)(rt,{pullRequest:e,viewer:r,mutateList:t,sortQuery:o,setSortQuery:n,children:(0,nt.jsx)(ee.Action.Push,{title:"Show Details",icon:ee.Icon.Sidebar,target:(0,nt.jsx)(Yt,{initialPullRequest:e,viewer:r,mutateList:t})})})},e.id)}var re=require("react/jsx-runtime"),Bo=20;function Lo(e){return(0,re.jsxs)(Y.List.Dropdown,{tooltip:"Status",value:e.value,onChange:r=>e.onChange(r),children:[(0,re.jsx)(Y.List.Dropdown.Item,{value:"open",title:"Open",icon:{source:"pull-request-open.svg",tintColor:Y.Color.Green}}),(0,re.jsx)(Y.List.Dropdown.Item,{value:"merged",title:"Merged",icon:{source:"pull-request-merged.svg",tintColor:Y.Color.Purple}}),(0,re.jsx)(Y.List.Dropdown.Item,{value:"draft",title:"Draft",icon:{source:"pull-request-draft.svg",tintColor:Y.Color.SecondaryText}}),(0,re.jsx)(Y.List.Dropdown.Item,{value:"closed",title:"Closed",icon:{source:"pull-request-closed.svg",tintColor:Y.Color.Red}}),(0,re.jsx)(Y.List.Dropdown.Item,{value:"all",title:"All",icon:{source:"pull-request-open.svg",tintColor:Y.Color.PrimaryText}})]})}function fr(e){let{github:r}=E(),[t,o]=(0,Cr.useState)(""),[n,a]=(0,ot.useCachedState)("status-filter","open",{cacheNamespace:"github-repo-pr"}),[d,u]=(0,ot.useCachedState)("sort-query",Ya,{cacheNamespace:"github-repo-pr"}),i=n==="all"?"":`is:${n}`,{data:l,isLoading:p,mutate:c,pagination:M}=(0,ot.useCachedPromise)((S,P,_,R)=>async h=>{let A=S&&S.length>0?`repo:${S}`:"",O=await r.searchPullRequests({query:`is:pr ${R} ${A} ${_} archived:false ${P}`.replace(/\s+/g," ").trim(),numberOfItems:Bo,after:h.page>0?h.cursor:void 0});return{data:O.search.edges?.map(w=>w?.node).filter(w=>w!=null)??[],hasMore:O.search.pageInfo.hasNextPage,cursor:O.search.pageInfo.endCursor??void 0}},[e.repo,t,d,i]),g=ce(l??[]);return(0,re.jsx)(Y.List,{isLoading:p,onSearchTextChange:o,navigationTitle:e.repo,throttle:!0,pagination:M,searchBarAccessory:(0,re.jsx)(Lo,{value:n,onChange:a}),children:(0,re.jsx)(Y.List.Section,{title:"Pull Requests",subtitle:`${g.length}`,children:g.map(S=>(0,re.jsx)(Zt,{showAuthor:!0,pullRequest:S,mutateList:c,sortQuery:d,setSortQuery:u},S.id))})})}var Oe=require("@raycast/api");var Dr=require("@raycast/utils");var qo=/\.(md|markdown|mdown|mkdn?)$/i;function _r(e){let{octokit:r}=E(),[t,o]=e.nameWithOwner.split("/");return(0,Dr.useCachedPromise)(async(n,a)=>{try{let{data:d}=await r.repos.getReadme({owner:n,repo:a});if(d.encoding!=="base64"||!d.content)return{markdown:"> This README is too large to preview here. Open the repository in your browser to read it.",found:!0};let u=Buffer.from(d.content,"base64").toString("utf-8");return{markdown:qo.test(d.name)?Ba(u,d.download_url??"",d.path):`\`\`\`
${u}
\`\`\``,found:!0}}catch(d){if(d.status===404)return{markdown:"",found:!1};throw d}},[t,o])}var je=require("react/jsx-runtime");function Jt({repository:e}){let{data:r,isLoading:t}=_r(e),o=r&&!r.found?`# ${e.nameWithOwner}

> This repository doesn't have a README.`:r?.markdown??"";return(0,je.jsx)(Oe.Detail,{isLoading:t,navigationTitle:`${e.nameWithOwner} \xB7 README`,markdown:o,actions:(0,je.jsxs)(Oe.ActionPanel,{title:e.nameWithOwner,children:[(0,je.jsx)(Oe.Action.OpenInBrowser,{url:e.url}),(0,je.jsx)(Oe.Action.CopyToClipboard,{content:e.url,title:"Copy Repository URL"})]})})}var Z=require("@raycast/api"),xr=require("@raycast/utils");var ue=require("react/jsx-runtime"),Vo=25;function ea(e){let{github:r}=E(),[t,o]=e.repository.nameWithOwner.split("/"),{data:n,isLoading:a,pagination:d}=(0,xr.useCachedPromise)((i,l)=>async p=>{let M=(await r.repositoryReleases({owner:i,name:l,numberOfItems:Vo,after:p.page>0?p.cursor:void 0})).repository?.releases;return{data:M?.nodes?.filter(g=>g!=null)??[],hasMore:M?.pageInfo?.hasNextPage??!1,cursor:M?.pageInfo?.endCursor??void 0}},[t,o]),u=ce(n??[]);return(0,ue.jsx)(Z.List,{isLoading:a,navigationTitle:e.repository.nameWithOwner,pagination:d,children:u.map(i=>(0,ue.jsx)(Z.List.Item,{title:i.name||i.tagName,subtitle:i.tagName,actions:(0,ue.jsxs)(Z.ActionPanel,{title:i.tagName,children:[i.description&&(0,ue.jsx)(Z.Action.Push,{icon:Z.Icon.Eye,title:"View Release Detail",target:(0,ue.jsx)(No,{release:i})}),(0,ue.jsx)(Z.Action.OpenInBrowser,{url:i.url})]}),accessories:i.publishedAt?[{date:new Date(i.publishedAt),tooltip:`Published at: ${new Date(i.publishedAt).toLocaleString()}`}]:void 0},i.id))})}function No(e){return(0,ue.jsx)(Z.Detail,{markdown:e.release.description,actions:(0,ue.jsx)(Z.ActionPanel,{title:e.release.tagName,children:(0,ue.jsx)(Z.Action.OpenInBrowser,{url:e.release.url})})})}var C=require("react/jsx-runtime");function ta({repository:e,mutateList:r,onVisit:t,onUpdate:o,onRemove:n,setSortQuery:a,sortQuery:d,sortTypesData:u}){let{github:i}=E(),{baseClonePath:l,repositoryCloneProtocol:p,application:c}=(0,b.getPreferenceValues)(),{vscodeBuild:M}=(0,b.getPreferenceValues)(),g=M||"vscode";function S(R){let h={...e,viewerHasStarred:R,stargazerCount:Math.max(0,e.stargazerCount+(R?1:-1))};return o?.(h),h}async function P(){await(0,b.showToast)({style:b.Toast.Style.Animated,title:"Starring repository",message:e.name});try{await i.addStar({repositoryId:e.id});let R=S(!0);await r(void 0,{optimisticUpdate(h){return Array.isArray(h)?h.map(A=>A.id===R.id?{...A,...R}:A):h}}),await(0,b.showToast)({style:b.Toast.Style.Success,title:"Starred repository",message:e.name})}catch(R){await(0,b.showToast)({style:b.Toast.Style.Failure,title:"Failed starring repository",message:x(R)})}}async function _(){await(0,b.showToast)({style:b.Toast.Style.Animated,title:"Removing star from repository",message:e.name});try{await i.removeStar({repositoryId:e.id});let R=S(!1);await r(void 0,{optimisticUpdate(h){return Array.isArray(h)?h.map(A=>A.id===R.id?{...A,...R}:A):h}}),await(0,b.showToast)({style:b.Toast.Style.Success,title:"Removed star from repository",message:e.name})}catch(R){await(0,b.showToast)({style:b.Toast.Style.Failure,title:"Failed removing star from repository",message:x(R)})}}return(0,C.jsxs)(b.ActionPanel,{title:e.nameWithOwner,children:[(0,C.jsxs)(b.ActionPanel.Section,{children:[(0,C.jsx)(b.Action.OpenInBrowser,{url:e.url,onOpen:()=>t(e)}),(0,C.jsx)(b.ActionPanel.Submenu,{icon:b.Icon.Globe,title:"Open in Web IDE",shortcut:b.Keyboard.Shortcut.Common.Open,children:xa.map(R=>(0,C.jsx)(b.Action.OpenInBrowser,{title:R.title,icon:R.icon||(0,Ur.getFavicon)(R.baseUrl),url:R.baseUrl+e.nameWithOwner,shortcut:R.shortcut,onOpen:()=>t(e)},R.title))}),l&&c&&(0,C.jsx)(b.Action,{icon:b.Icon.Terminal,title:"Clone and Open (Default Path)",onAction:()=>{t(e),Ua(e)},shortcut:{macOS:{modifiers:["cmd","opt"],key:"o"},Windows:{modifiers:["ctrl","alt"],key:"o"}}}),(0,C.jsx)(b.Action.Push,{icon:b.Icon.Terminal,title:"Clone with Options (Choose Path)",target:(0,C.jsx)(qt,{repository:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"c"},Windows:{modifiers:["ctrl","alt","shift"],key:"c"}},onPush:()=>t(e)}),(0,C.jsx)(b.Action.Push,{icon:b.Icon.Download,title:"Download as ZIP",target:(0,C.jsx)(Nt,{repository:e}),shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onPush:()=>t(e)}),(0,C.jsx)(b.Action.OpenInBrowser,{icon:{source:"vscode.svg",tintColor:b.Color.PrimaryText},title:"Clone in VS Code",url:`${g}://vscode.git/clone?url=${e.url}`,shortcut:b.Keyboard.Shortcut.Common.Copy,onOpen:()=>t(e)}),e.viewerHasStarred?(0,C.jsx)(b.Action,{title:"Unstar",icon:b.Icon.Star,onAction:_,shortcut:b.Keyboard.Shortcut.Common.Pin}):(0,C.jsx)(b.Action,{title:"Star",icon:{source:"star-filled.svg",tintColor:b.Color.PrimaryText},onAction:P,shortcut:b.Keyboard.Shortcut.Common.Pin})]}),(0,C.jsxs)(b.ActionPanel.Section,{title:"Open in Raycast",children:[(0,C.jsx)(b.Action.Push,{title:"Show Readme",icon:b.Icon.Book,shortcut:{macOS:{modifiers:["cmd","opt"],key:"r"},Windows:{modifiers:["ctrl","alt"],key:"r"}},target:(0,C.jsx)(Jt,{repository:e}),onPush:()=>t(e)}),(0,C.jsx)(b.Action.Push,{title:"Show Issues",icon:{source:"issue-open.svg",tintColor:b.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"i"},Windows:{modifiers:["ctrl"],key:"i"}},target:(0,C.jsx)(dr,{repo:e.nameWithOwner}),onPush:()=>t(e)}),(0,C.jsx)(b.Action.Push,{title:"Show Pull Requests",icon:{source:"pull-request-open.svg",tintColor:b.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"m"},Windows:{modifiers:["ctrl"],key:"m"}},target:(0,C.jsx)(fr,{repo:e.nameWithOwner}),onPush:()=>t(e)}),(0,C.jsx)(b.Action.Push,{icon:b.Icon.List,title:"Show Releases",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,C.jsx)(ea,{repository:e}),onPush:()=>t(e)}),(0,C.jsx)(b.Action.Push,{icon:b.Icon.SpeechBubble,title:"Show Discussions",shortcut:{macOS:{modifiers:["cmd","ctrl","opt"],key:"d"},Windows:{modifiers:["ctrl","alt"],key:"d"}},target:(0,C.jsx)(rr,{repository:e.nameWithOwner}),onPush:()=>t(e)})]}),(0,C.jsxs)(b.ActionPanel.Section,{title:"Open in Browser",children:[(0,C.jsx)(b.Action.OpenInBrowser,{icon:{source:"pull-request-open.svg",tintColor:b.Color.PrimaryText},title:"Open Pull Requests",url:`${e.url}/pulls`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>t(e)}),(0,C.jsx)(b.Action.OpenInBrowser,{icon:{source:"issue-open.svg",tintColor:b.Color.PrimaryText},title:"Open Issues",url:`${e.url}/issues`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onOpen:()=>t(e)}),(0,C.jsx)(b.Action.OpenInBrowser,{icon:{source:"book.svg",tintColor:b.Color.PrimaryText},title:"Open Wiki",url:`${e.url}/wiki`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"w"},Windows:{modifiers:["ctrl","shift"],key:"w"}},onOpen:()=>t(e)}),(0,C.jsx)(b.Action.OpenInBrowser,{icon:{source:"project.svg",tintColor:b.Color.PrimaryText},title:"Open Projects",url:`${e.url}/projects`,shortcut:{macOS:{modifiers:["cmd","shift","opt"],key:"p"},Windows:{modifiers:["ctrl","shift","alt"],key:"p"}},onOpen:()=>t(e)}),(0,C.jsx)(b.Action.OpenInBrowser,{icon:b.Icon.SpeechBubble,title:"Open Discussions",url:`${e.url}/discussions`,onOpen:()=>t(e)})]}),(0,C.jsxs)(b.ActionPanel.Section,{children:[(0,C.jsx)(b.Action.CopyToClipboard,{content:e.url,title:"Copy Repository URL",shortcut:b.Keyboard.Shortcut.Common.CopyPath}),(0,C.jsx)(b.Action.CopyToClipboard,{content:Oa(e.nameWithOwner,p),title:"Copy Clone Command",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,C.jsx)(b.Action.CopyToClipboard,{content:e.nameWithOwner,title:"Copy Name with Owner",shortcut:b.Keyboard.Shortcut.Common.CopyName}),(0,C.jsx)(b.Action.CopyToClipboard,{content:e.name,title:"Copy Repository Name"}),(0,C.jsx)(b.Action.CopyToClipboard,{content:e.owner.login,title:"Copy Repository Owner"})]}),(0,C.jsx)(b.ActionPanel.Section,{children:(0,C.jsx)(_e,{data:u,sortQuery:d,setSortQuery:a})}),n?(0,C.jsx)(b.ActionPanel.Section,{children:(0,C.jsx)(b.Action,{title:"Remove from Recently Visited",icon:b.Icon.Trash,style:b.Action.Style.Destructive,shortcut:b.Keyboard.Shortcut.Common.Remove,onAction:()=>n(e)})}):null]})}var aa=require("react/jsx-runtime");function Dt({repository:e,mutateList:r,onVisit:t,onUpdate:o,onRemove:n,sortQuery:a,setSortQuery:d,sortTypesData:u}){let i=q(e.owner),l=e.stargazerCount,p=e.pushedAt?new Date(e.pushedAt):e.updatedAt?new Date(e.updatedAt):void 0,c=[],M=e.primaryLanguage,g=p?(0,xe.isToday)(p)?`${(0,xe.differenceInHours)(Date.now(),p)}h`:(0,xe.format)(p,"MMM d"):void 0;if(M||g){let P=[M?.name,g].filter(Boolean),_=[M?`Language: ${M.name}`:void 0,p?`Updated ${(0,xe.formatDistanceToNow)(p,{addSuffix:!0})}`:void 0].filter(Boolean);c.push({text:P.join(" \u2022 "),tooltip:_.join(" \u2022 ")})}e.isArchived&&c.unshift({tag:{value:"",color:Be.Color.Orange},icon:Be.Icon.Tray,tooltip:"This repository is archived"}),e.isFork&&c.unshift({icon:{source:"fork.svg",tintColor:Be.Color.Purple},tooltip:"This repository is a fork"});let S=e.viewerHasStarred?"\u2605":"\u2606";return(0,aa.jsx)(Be.List.Item,{icon:i.icon,title:e.nameWithOwner,...l>0?{subtitle:{value:`${S} ${l}`,tooltip:e.viewerHasStarred?"Starred \xB7 Number of Stars":"Number of Stars"}}:{},accessories:c,actions:(0,aa.jsx)(ta,{repository:e,onVisit:t,onUpdate:o,onRemove:n,mutateList:r,sortQuery:a,setSortQuery:d,sortTypesData:u})})}var H=require("@raycast/api");var Ie=require("react/jsx-runtime");function ra(e){let r=Pe(),t=r?.organizations?.nodes?.filter(a=>a!=null)??[],o=t.map(a=>a.login),n=t.length>1;return(0,Ie.jsxs)(H.List.Dropdown,{tooltip:"Filter Repositories",onChange:e.onFilterChange,storeValue:!0,children:[(0,Ie.jsxs)(H.List.Dropdown.Section,{children:[(0,Ie.jsx)(H.List.Dropdown.Item,{title:"All Repositories",icon:H.Icon.List,value:""}),r&&t.length>0?(0,Ie.jsx)(H.List.Dropdown.Item,{title:"My Repositories",icon:H.Icon.Person,value:wt({userLogin:r.login,orgLogins:o})}):null,n?(0,Ie.jsx)(H.List.Dropdown.Item,{title:"My Organizations",icon:H.Icon.Building,value:wt({orgLogins:o})}):null]}),(0,Ie.jsxs)(H.List.Dropdown.Section,{children:[r?(0,Ie.jsx)(H.List.Dropdown.Item,{icon:{source:r.avatarUrl??H.Icon.PersonCircle,mask:H.Image.Mask.Circle},title:r.login,value:`user:${r.login}`}):null,t.map(a=>(0,Ie.jsx)(H.List.Dropdown.Item,{icon:{source:a.avatarUrl??H.Icon.PersonCircle,mask:H.Image.Mask.Circle},title:a.login,value:`org:${a.login}`},a.login))]})]})}var vr=require("@raycast/utils");var hr=(0,vr.withAccessToken)(ga);var fe=require("react/jsx-runtime");function Fo(){let{github:e}=E(),r=(0,ze.getPreferenceValues)(),[t,o]=(0,ne.useState)(""),[n,a]=(0,ne.useState)(null),[d,u]=(0,_t.useCachedState)("sort-query",ha,{cacheNamespace:"github-search-repo"}),i=Lt,{data:l,visitRepository:p,updateRepository:c,removeRepository:M}=va(t,n),g=(0,ne.useMemo)(()=>`${n} ${t} ${d} fork:${r.includeForks} ${r.includeArchived?"":"archived:false"}`.toLowerCase(),[t,n,d,r.includeForks,r.includeArchived]),{data:S,isLoading:P,error:_,mutate:R,pagination:h}=(0,_t.useCachedPromise)(F=>async ve=>{if(!F)return{data:[],hasMore:!1};let Le=await e.searchRepositories({query:F,numberOfItems:ma(),after:ve.page>0?ve.cursor:void 0});return{data:Xa(Le.search.nodes),hasMore:Le.search.pageInfo.hasNextPage,cursor:Le.search.pageInfo.endCursor??void 0}},[t.trim()||n?.trim()?g:null],{keepPreviousData:!1}),A=(0,ne.useMemo)(()=>ce(S??[]),[S]),O=(0,ne.useMemo)(()=>new Set(A.map(F=>F.id)),[A]);(0,ne.useEffect)(()=>l.forEach(F=>A.find(ve=>ve.id===F.id&&p(ve))),[A]);let w=(0,ne.useMemo)(()=>l.filter(F=>O.has(F.id)),[l,O]),ge=(0,ne.useMemo)(()=>new Set(w.map(F=>F.id)),[w]),me=(0,ne.useMemo)(()=>A.filter(F=>!ge.has(F.id)),[ge,A]),Ue=t.trim()&&A.length>0?w:l;return(0,fe.jsxs)(ze.List,{isLoading:P,searchBarPlaceholder:"Search in public and private repositories",onSearchTextChange:o,searchBarAccessory:(0,fe.jsx)(ra,{onFilterChange:a}),throttle:!r.disableThrottle,pagination:h,children:[Ue.length>0?(0,fe.jsx)(ze.List.Section,{title:t.trim()?"Visited Repositories":"Recent Visited Repositories",subtitle:String(Ue.length),children:Ue.map(F=>(0,fe.jsx)(Dt,{repository:F,onVisit:p,onUpdate:c,onRemove:M,mutateList:R,sortQuery:d,setSortQuery:u,sortTypesData:i},F.id))}):null,S?(0,fe.jsx)(ze.List.Section,{title:t?"Search Results":"Found Repositories",subtitle:`${me.length}`,children:me.map(F=>(0,fe.jsx)(Dt,{repository:F,onVisit:p,onUpdate:c,mutateList:R,sortQuery:d,setSortQuery:u,sortTypesData:i},F.id))}):null,(0,fe.jsx)(Tt,{searchText:t,isLoading:P,error:_})]})}var ko=hr(Fo);
