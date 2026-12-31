"use strict";var ma=Object.create;var xe=Object.defineProperty;var Ra=Object.getOwnPropertyDescriptor;var Aa=Object.getOwnPropertyNames;var Pa=Object.getPrototypeOf,Ea=Object.prototype.hasOwnProperty;var Ca=(e,o)=>{for(var t in o)xe(e,t,{get:o[t],enumerable:!0})},It=(e,o,t,r)=>{if(o&&typeof o=="object"||typeof o=="function")for(let n of Aa(o))!Ea.call(e,n)&&n!==t&&xe(e,n,{get:()=>o[n],enumerable:!(r=Ra(o,n))||r.enumerable});return e};var gt=(e,o,t)=>(t=e!=null?ma(Pa(e)):{},It(o||!e||!e.__esModule?xe(t,"default",{value:e,enumerable:!0}):t,e)),fa=e=>It(xe({},"__esModule",{value:!0}),e);var yn={};Ca(yn,{default:()=>cn});module.exports=fa(yn);var De=require("@raycast/api"),ga=require("@raycast/utils"),Ma=require("react");var ye=require("@raycast/api");var M=require("@raycast/api"),ue=require("@raycast/utils"),aa=require("react");var Ct=require("@octokit/rest"),ft=require("@raycast/api"),Dt=require("@raycast/utils"),_t=require("graphql-request");var S=gt(require("graphql-tag")),Me=S.default`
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
`,Da=S.default`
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
  ${Me}
`,$=S.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,me=S.default`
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
  ${$}
`,Re=S.default`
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
  ${me}
  ${Me}
  ${$}
`,_a=S.default`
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
  ${me}
  ${Me}
  ${$}
`,Mt=S.default`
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
`,mt=S.default`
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
`,Rt=S.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,xa=S.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,At=S.default`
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
  ${me}
  ${xa}
`,Qe=S.default`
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
  ${Me}
  ${me}
  ${$}
`,Ua=S.default`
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
  ${Me}
  ${me}
  ${$}
`,va=S.default`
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
`,Pt=S.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,$e=S.default`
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
`,ha=S.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Ta=S.default`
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
`,wa=S.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Oa=S.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Ba=S.default`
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
  ${Da}
`,La=S.default`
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
`,qa=S.default`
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
  ${$}
`,Va=S.default`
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
`,Na=S.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${_a}
`,Fa=S.default`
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
  ${Re}
`,ka=S.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${Re}
`,ja=S.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,za=S.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Ga=S.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Ha=S.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Qa=S.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,$a=S.default`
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
  ${Re}
`,Wa=S.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Mt}
`,Ka=S.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${mt}
`,Ya=S.default`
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
  ${Mt}
  ${mt}
`,Xa=S.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Rt}
`,Za=S.default`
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
  ${Rt}
`,Ja=S.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,er=S.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${At}
`,tr=S.default`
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
  ${Qe}
`,ar=S.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Ua}
`,rr=S.default`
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
  ${$}
`,nr=S.default`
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
`,or=S.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${va}
`,ir=S.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,sr=S.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ur=S.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,pr=S.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,lr=S.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,cr=S.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,yr=S.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,dr=S.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Sr=S.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,br=S.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Ir=S.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,gr=S.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Mr=S.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,mr=S.default`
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
`,Rr=S.default`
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
  ${Qe}
`,Ar=S.default`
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
  ${$e}
`,Pr=S.default`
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
  ${$e}
`,Er=S.default`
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
`,Cr=S.default`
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
`,fr=S.default`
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
  ${Pt}
  ${$}
`,Dr=S.default`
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
  ${Pt}
`,_r=S.default`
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
  ${Re}
`,xr=S.default`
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
  ${ha}
`,Ur=S.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,vr=S.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,hr=S.default`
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
  ${$e}
`,Tr=S.default`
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
  ${$}
  ${At}
`,wr=S.default`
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
  ${$}
`,Or=S.default`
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
`,Br=S.default`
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
  ${Qe}
  ${Re}
`,Lr=(e,o,t,r)=>e();function Et(e,o=Lr){return{createLinkedBranch(t,r,n){return o(a=>e.request({document:Ta,variables:t,requestHeaders:{...r,...a},signal:n}),"createLinkedBranch","mutation",t)},createRef(t,r,n){return o(a=>e.request({document:wa,variables:t,requestHeaders:{...r,...a},signal:n}),"createRef","mutation",t)},deleteLinkedBranch(t,r,n){return o(a=>e.request({document:Oa,variables:t,requestHeaders:{...r,...a},signal:n}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,r,n){return o(a=>e.request({document:Ba,variables:t,requestHeaders:{...r,...a},signal:n}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,r,n){return o(a=>e.request({document:La,variables:t,requestHeaders:{...r,...a},signal:n}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,r,n){return o(a=>e.request({document:qa,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,r,n){return o(a=>e.request({document:Va,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryProjectsForIssues","query",t)},issueDetails(t,r,n){return o(a=>e.request({document:Na,variables:t,requestHeaders:{...r,...a},signal:n}),"issueDetails","query",t)},searchIssues(t,r,n){return o(a=>e.request({document:Fa,variables:t,requestHeaders:{...r,...a},signal:n}),"searchIssues","query",t)},issueByNumber(t,r,n){return o(a=>e.request({document:ka,variables:t,requestHeaders:{...r,...a},signal:n}),"issueByNumber","query",t)},closeIssue(t,r,n){return o(a=>e.request({document:ja,variables:t,requestHeaders:{...r,...a},signal:n}),"closeIssue","mutation",t)},reopenIssue(t,r,n){return o(a=>e.request({document:za,variables:t,requestHeaders:{...r,...a},signal:n}),"reopenIssue","mutation",t)},changeIssueAssignees(t,r,n){return o(a=>e.request({document:Ga,variables:t,requestHeaders:{...r,...a},signal:n}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,r,n){return o(a=>e.request({document:Ha,variables:t,requestHeaders:{...r,...a},signal:n}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,r,n){return o(a=>e.request({document:Qa,variables:t,requestHeaders:{...r,...a},signal:n}),"addIssueToProject","mutation",t)},createIssue(t,r,n){return o(a=>e.request({document:$a,variables:t,requestHeaders:{...r,...a},signal:n}),"createIssue","mutation",t)},searchIssueMentions(t,r,n){return o(a=>e.request({document:Wa,variables:t,requestHeaders:{...r,...a},signal:n}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,r,n){return o(a=>e.request({document:Ka,variables:t,requestHeaders:{...r,...a},signal:n}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,r,n){return o(a=>e.request({document:Ya,variables:t,requestHeaders:{...r,...a},signal:n}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,r,n){return o(a=>e.request({document:Xa,variables:t,requestHeaders:{...r,...a},signal:n}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,r,n){return o(a=>e.request({document:Za,variables:t,requestHeaders:{...r,...a},signal:n}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,r,n){return o(a=>e.request({document:Ja,variables:t,requestHeaders:{...r,...a},signal:n}),"changeProjectStatus","mutation",t)},projectDetails(t,r,n){return o(a=>e.request({document:er,variables:t,requestHeaders:{...r,...a},signal:n}),"projectDetails","query",t)},searchPullRequests(t,r,n){return o(a=>e.request({document:tr,variables:t,requestHeaders:{...r,...a},signal:n}),"searchPullRequests","query",t)},pullRequestDetails(t,r,n){return o(a=>e.request({document:ar,variables:t,requestHeaders:{...r,...a},signal:n}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,r,n){return o(a=>e.request({document:rr,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,r,n){return o(a=>e.request({document:nr,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,r,n){return o(a=>e.request({document:or,variables:t,requestHeaders:{...r,...a},signal:n}),"pullRequestCommits","query",t)},closePullRequest(t,r,n){return o(a=>e.request({document:ir,variables:t,requestHeaders:{...r,...a},signal:n}),"closePullRequest","mutation",t)},reopenPullRequest(t,r,n){return o(a=>e.request({document:sr,variables:t,requestHeaders:{...r,...a},signal:n}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,r,n){return o(a=>e.request({document:ur,variables:t,requestHeaders:{...r,...a},signal:n}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,r,n){return o(a=>e.request({document:pr,variables:t,requestHeaders:{...r,...a},signal:n}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,r,n){return o(a=>e.request({document:lr,variables:t,requestHeaders:{...r,...a},signal:n}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,r,n){return o(a=>e.request({document:cr,variables:t,requestHeaders:{...r,...a},signal:n}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,r,n){return o(a=>e.request({document:yr,variables:t,requestHeaders:{...r,...a},signal:n}),"addPullRequestToProject","mutation",t)},requestReview(t,r,n){return o(a=>e.request({document:dr,variables:t,requestHeaders:{...r,...a},signal:n}),"requestReview","mutation",t)},mergePullRequest(t,r,n){return o(a=>e.request({document:Sr,variables:t,requestHeaders:{...r,...a},signal:n}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,r,n){return o(a=>e.request({document:br,variables:t,requestHeaders:{...r,...a},signal:n}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,r,n){return o(a=>e.request({document:Ir,variables:t,requestHeaders:{...r,...a},signal:n}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,r,n){return o(a=>e.request({document:gr,variables:t,requestHeaders:{...r,...a},signal:n}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,r,n){return o(a=>e.request({document:Mr,variables:t,requestHeaders:{...r,...a},signal:n}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,r,n){return o(a=>e.request({document:mr,variables:t,requestHeaders:{...r,...a},signal:n}),"createPullRequest","mutation",t)},initPullRequest(t,r,n){return o(a=>e.request({document:Rr,variables:t,requestHeaders:{...r,...a},signal:n}),"initPullRequest","mutation",t)},searchRepositories(t,r,n){return o(a=>e.request({document:Ar,variables:t,requestHeaders:{...r,...a},signal:n}),"searchRepositories","query",t)},myLatestRepositories(t,r,n){return o(a=>e.request({document:Pr,variables:t,requestHeaders:{...r,...a},signal:n}),"myLatestRepositories","query",t)},milestonesForRepository(t,r,n){return o(a=>e.request({document:Er,variables:t,requestHeaders:{...r,...a},signal:n}),"milestonesForRepository","query",t)},commentsForPullRequest(t,r,n){return o(a=>e.request({document:Cr,variables:t,requestHeaders:{...r,...a},signal:n}),"commentsForPullRequest","query",t)},dataForRepository(t,r,n){return o(a=>e.request({document:fr,variables:t,requestHeaders:{...r,...a},signal:n}),"dataForRepository","query",t)},searchRepositoryBranches(t,r,n){return o(a=>e.request({document:Dr,variables:t,requestHeaders:{...r,...a},signal:n}),"searchRepositoryBranches","query",t)},repositoryIssues(t,r,n){return o(a=>e.request({document:_r,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryIssues","query",t)},repositoryReleases(t,r,n){return o(a=>e.request({document:xr,variables:t,requestHeaders:{...r,...a},signal:n}),"repositoryReleases","query",t)},addStar(t,r,n){return o(a=>e.request({document:Ur,variables:t,requestHeaders:{...r,...a},signal:n}),"addStar","mutation",t)},removeStar(t,r,n){return o(a=>e.request({document:vr,variables:t,requestHeaders:{...r,...a},signal:n}),"removeStar","mutation",t)},myStarredRepositories(t,r,n){return o(a=>e.request({document:hr,variables:t,requestHeaders:{...r,...a},signal:n}),"myStarredRepositories","query",t)},getViewer(t,r,n){return o(a=>e.request({document:Tr,variables:t,requestHeaders:{...r,...a},signal:n}),"getViewer","query",t)},getViewerStats(t,r,n){return o(a=>e.request({document:wr,variables:t,requestHeaders:{...r,...a},signal:n}),"getViewerStats","query",t)},getViewerStatsDetails(t,r,n){return o(a=>e.request({document:Or,variables:t,requestHeaders:{...r,...a},signal:n}),"getViewerStatsDetails","query",t)},widgetItem(t,r,n){return o(a=>e.request({document:Br,variables:t,requestHeaders:{...r,...a},signal:n}),"widgetItem","query",t)}}}var We=null,Ke=null,xt=null,qr=(0,ft.getPreferenceValues)();function Vr({token:e,type:o}){let t=o==="personal"?`token ${e}`:`bearer ${e}`;xt=e,We=Et(new _t.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),Ke=new Ct.Octokit({auth:e})}var Ut=Dt.OAuthService.github({personalAccessToken:qr.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Vr});function C(){if(!We||!Ke)throw new Error("GitHub clients not initialized");return{github:We,octokit:Ke,token:xt}}var L=require("@raycast/api"),zt=require("@raycast/utils"),Gt=require("date-fns");var U=require("@raycast/api");function Ue(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}var le={CHANGES_REQUESTED:{icon:"XMarkCircle",color:"Red",text:"Changes Requested",tooltip:"Changes requested"},APPROVED:{icon:"CheckCircle",color:"Green",text:"Approved",tooltip:"Approved"},COMMENTED:{icon:"Message",color:"Blue",text:"Commented",tooltip:"Reviewed (commented)"},REVIEW_REQUIRED:{icon:"Eye",color:"Yellow",text:"Review Required",tooltip:"Review required"}};function vt(e){return e?e.__typename==="Bot"||!!e.login?.toLowerCase().endsWith("[bot]"):!1}function ce(e){return e?e.toLowerCase():null}function ht(e,o){if(!e||!o)return!1;if(e.id&&o.id&&e.id===o.id)return!0;let t=ce(e.login),r=ce(o.login);return!!(t&&r&&t===r)}function Ye(e){if(e.reviewDecision==="CHANGES_REQUESTED")return le.CHANGES_REQUESTED;if(e.reviewDecision==="APPROVED")return le.APPROVED;let o=(e.latestOpinionatedReviews?.nodes??[]).filter(s=>s!=null),t=!1,r=!1,n=new Set,a=new Set;for(let s of o){if(s.state==="CHANGES_REQUESTED")t=!0;else if(s.state==="APPROVED")r=!0;else continue;s.author?.id&&n.add(s.author.id);let c=ce(s.author?.login);c&&a.add(c)}return t?le.CHANGES_REQUESTED:e.reviewDecision==null&&r?le.APPROVED:(e.latestReviews?.nodes??[]).filter(s=>s!=null).some(s=>{if(s.state!=="COMMENTED"||!s.author||ht(s.author,e.author)||vt(s.author)||s.author.id&&n.has(s.author.id))return!1;let c=ce(s.author.login);return!(c&&a.has(c))})?le.COMMENTED:e.reviewDecision==="REVIEW_REQUIRED"||(e.reviewRequests?.totalCount??0)>0?le.REVIEW_REQUIRED:null}function Tt(e){let o=[],t=[],r=[],n=[],a=new Set,b=new Set,u=l=>{if(!l)return!1;if(l.id&&a.has(l.id))return!0;let y=ce(l.login);return!!(y&&b.has(y))},s=l=>{if(!l)return;l.id&&a.add(l.id);let y=ce(l.login);y&&b.add(y)};for(let l of e.reviewRequests?.nodes??[]){let y=l?.requestedReviewer;if(!y||!("id"in y)||!y.id)continue;let m;"userName"in y&&(m=y.userName),"teamName"in y&&(m=y.teamName);let _;"githubUsername"in y&&(_=y.githubUsername);let g;"userAvatarURL"in y&&(g=y.userAvatarURL),"teamAvatarURL"in y&&(g=y.teamAvatarURL);let B={id:y.id,name:m,login:_,avatarUrl:g};u(B)||(s(B),n.push(B))}let c=0;for(let l of e.latestOpinionatedReviews?.nodes??[]){if(!l||l.state!=="CHANGES_REQUESTED"&&l.state!=="APPROVED"||u(l.author))continue;s(l.author);let y={id:l.author?.id??l.author?.login??`unknown-reviewer-${++c}`,name:l.author?.name,login:l.author?.login,avatarUrl:l.author?.avatarUrl};l.state==="CHANGES_REQUESTED"?o.push(y):t.push(y)}for(let l of e.latestReviews?.nodes??[])!l||l.state!=="COMMENTED"||!l.author||ht(l.author,e.author)||vt(l.author)||u(l.author)||(s(l.author),r.push({id:l.author.id??l.author.login??`unknown-commenter-${++c}`,name:l.author.name,login:l.author.login,avatarUrl:l.author.avatarUrl}));return{changesRequested:o,approved:t,commented:r,pending:n}}var Ae=require("@raycast/api");function w(e){return e?{icon:{source:e.avatarUrl??Ae.Icon.Person,mask:Ae.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:Ae.Icon.Person,text:"Unknown"}}function wt(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let o=e;throw new Error(`Unknown merge method: ${o}`)}}}function Ze(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:U.Color.Purple},text:"Merged",color:U.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:U.Color.Red},text:"Closed",color:U.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:U.Color.SecondaryText},text:"Draft",color:U.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:U.Color.Orange},text:"In Merge Queue",color:U.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:U.Color.Green},text:"Open",color:U.Color.Green}}function Ot(e){return w(e.author)}function Bt(e){let o=Ue(e);return o?{icon:U.Icon[o.icon],tooltip:`Checks: ${o.text}`}:null}function Lt(e){switch(e){case"added":return{icon:{source:U.Icon.PlusCircle,tintColor:U.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:U.Icon.MinusCircle,tintColor:U.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:U.Icon.ArrowRight,tintColor:U.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:U.Icon.CopyClipboard,tintColor:U.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:U.Icon.Circle,tintColor:U.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:U.Icon.Pencil,tintColor:U.Color.Orange},tooltip:"Changed"};default:return{icon:{source:U.Icon.Pencil,tintColor:U.Color.Orange},tooltip:"Modified"}}}var Xe=400;function qt(e){let o=e.split(`
`);return o.length<=Xe?{patch:e,remainingLines:0}:{patch:o.slice(0,Xe).join(`
`),remainingLines:o.length-Xe}}var Vt=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}];function k(e,o,{suffix:t="s",withNumber:r=!1}={}){let n=`${o}${e!==1?t:""}`;return r?`${e} ${n}`:n}var J=require("@raycast/api");function ve(e){return e.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:J.Color.SecondaryText},text:"Closed as not planned",color:J.Color.Purple}:e.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:J.Color.Purple},text:"Closed as completed",color:J.Color.Purple}:e.closed?{icon:{source:"issue-closed.svg",tintColor:J.Color.Purple},text:"Closed",color:J.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:J.Color.Green},text:"Open",color:J.Color.Green}}function he(e){return w(e.author)}var Nt=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Ft="sort:updated-desc";var kt=require("@raycast/utils");function W(){let{github:e}=C(),{data:o}=(0,kt.useCachedPromise)(async()=>(await e.getViewer()).viewer);return o}var p=require("@raycast/api"),we=require("@raycast/utils"),Oe=require("react");function E(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var F=require("@raycast/api"),K=require("react/jsx-runtime"),Te=({sortQuery:e,setSortQuery:o,data:t})=>o?(0,K.jsxs)(F.ActionPanel.Submenu,{title:"Sort by",icon:F.Icon.ArrowUp,shortcut:F.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:n})=>(0,K.jsx)(jt,{title:r,value:n,sortQuery:e??"",setSortQuery:o},n||"relevance")),t.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,K.jsx)(F.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:n})=>(0,K.jsx)(jt,{title:r,value:n,sortQuery:e??"",setSortQuery:o},n))})]}):(0,K.jsx)(K.Fragment,{}),jt=({title:e,value:o,sortQuery:t,setSortQuery:r})=>(0,K.jsx)(F.Action,{title:e,icon:t===o?{source:F.Icon.CheckCircle,tintColor:F.Color.Green}:F.Icon.Circle,onAction:()=>r(o)});var R=require("react/jsx-runtime");function Pe({issue:e,mutateList:o,mutateDetail:t,children:r,setSortQuery:n,sortQuery:a}){let{github:b}=C(),u=W();async function s(){o&&await o(),t&&await t()}async function c(){try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:`Reopening issue #${e.number}`}),await b.reopenIssue({nodeId:e.id}),await s(),await(0,p.showToast)({style:p.Toast.Style.Success,title:`Issue #${e.number} is now open`})}catch(d){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed reopening issue",message:E(d)})}}async function l(){try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:`Closing issue #${e.number} as completed`}),await b.closeIssue({nodeId:e.id,stateReason:"COMPLETED"}),await s(),await(0,p.showToast)({style:p.Toast.Style.Success,title:`Issue #${e.number} closed as completed`})}catch(d){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed closing issue as completed",message:E(d)})}}async function y(){try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:`Closing issue #${e.number} as not planned`}),await b.closeIssue({nodeId:e.id,stateReason:"NOT_PLANNED"}),await s(),await(0,p.showToast)({style:p.Toast.Style.Success,title:`Issue #${e.number} closed as not planned`})}catch(d){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed closing issue as not planned",message:E(d)})}}async function m(d){try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:"Assigning to me"});let P=e.assignees.nodes?.filter(v=>!!v).map(v=>v?.id)??[];await b.changeIssueAssignees({issueId:e.id,assigneeIds:[...P,d]}),await s(),await(0,p.showToast)({style:p.Toast.Style.Success,title:"Assigned to me"})}catch(P){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed assigning to me",message:E(P)})}}async function _(d){try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:"Un-assigning from me"});let P=e.assignees.nodes?.filter(v=>!!v).map(v=>v?.id)??[];await b.changeIssueAssignees({issueId:e.id,assigneeIds:P?.filter(v=>v!==d)}),await s(),await(0,p.showToast)({style:p.Toast.Style.Success,title:"Un-assigned from me"})}catch(P){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed un-assigning from me",message:E(P)})}}async function g(){try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:`Creating branch for issue #${e.number}`});let d=e.repository.defaultBranchRef?.target?.oid;if(!d)throw new Error("Repository default branch commit SHA is unavailable");let v=(await b.createLinkedBranch({input:{issueId:e.id,oid:d}})).createLinkedBranch?.linkedBranch?.ref?.name;await s(),v&&await(0,p.showToast)({style:p.Toast.Style.Success,title:`${v} is created`,primaryAction:{title:"Copy Branch Name",shortcut:p.Keyboard.Shortcut.Common.Copy,onAction:()=>p.Clipboard.copy(v)}})}catch(d){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed creating a branch",message:E(d)})}}async function B(d,P){if(await(0,p.confirmAlert)({icon:p.Icon.Trash,title:"Delete the branch",message:`${P} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:p.Alert.ActionStyle.Destructive}}))try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:"Deleting a branch"}),await b.deleteLinkedBranch({input:{linkedBranchId:d}}),await s(),await(0,p.showToast)({style:p.Toast.Style.Success,title:"Deleted the branch"})}catch(v){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed deleting the branch",message:E(v)})}}let ne=w(u),oe=e.assignees.nodes?.some(d=>d?.isViewer),H=e.linkedBranches?.nodes?.length?e.linkedBranches.nodes[0]:null;return(0,R.jsxs)(p.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[r,(0,R.jsx)(p.Action.OpenInBrowser,{url:e.url}),(0,R.jsxs)(p.ActionPanel.Section,{children:[u?(0,R.jsx)(p.Action,{title:oe?"Unassign from Me":"Assign to Me",icon:ne.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>oe?_(u.id):m(u.id)}):null,(0,R.jsx)(Fr,{issue:e,mutate:s}),(0,R.jsx)(kr,{issue:e,mutate:s}),H?null:(0,R.jsx)(p.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:p.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>g()}),(0,R.jsx)(jr,{issue:e,mutate:s})]}),(0,R.jsx)(p.ActionPanel.Section,{children:e.closed?(0,R.jsx)(p.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:p.Color.Green},onAction:c}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(p.Action,{title:"Close Issue as Completed",style:p.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:p.Color.Red},onAction:l}),(0,R.jsx)(p.Action,{title:"Close Issue as Not Planned",style:p.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:p.Color.Red},onAction:y}),H?(0,R.jsx)(p.Action,{title:"Delete Issue Branch",style:p.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:p.Color.Red},onAction:()=>B(H?.id||"",H.ref?.name??"")}):null]})}),(0,R.jsxs)(p.ActionPanel.Section,{children:[(0,R.jsx)(p.Action.CopyToClipboard,{content:e.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,R.jsx)(p.Action.CopyToClipboard,{content:e.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,R.jsx)(p.Action.CopyToClipboard,{content:e.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,R.jsx)(p.Action.CopyToClipboard,{content:`[${e.title}](${e.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),H?.ref?.name?(0,R.jsx)(p.Action.CopyToClipboard,{content:H.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,R.jsxs)(p.ActionPanel.Section,{children:[(0,R.jsx)(Te,{data:Nt,sortQuery:a,setSortQuery:n}),(0,R.jsx)(p.Action,{icon:p.Icon.ArrowClockwise,title:"Refresh",onAction:s,shortcut:p.Keyboard.Shortcut.Common.Refresh})]})]})}function Fr({issue:e,mutate:o}){let{github:t}=C(),[r,n]=(0,Oe.useState)(!1),{data:a,isLoading:b}=(0,we.useCachedPromise)(async s=>t.repositoryCollaboratorsForIssues({owner:s.repository.owner.login,name:s.repository.name,issueNumber:s.number}),[e],{execute:r});async function u({id:s,text:c}){try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:"Adding assignee",message:c});let l=a?.repository?.issue?.assignees.nodes?.filter(y=>!!y).map(y=>y?.id)??[];await t.changeIssueAssignees({issueId:e.id,assigneeIds:[...l,s]}),await o(),await(0,p.showToast)({style:p.Toast.Style.Success,title:"Added assignee",message:c})}catch(l){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed adding assignee",message:E(l)})}}return(0,R.jsx)(p.ActionPanel.Submenu,{title:"Add Assignee",icon:p.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>n(!0),children:b?(0,R.jsx)(p.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(s=>{if(!s)return null;let c=w(s);return(0,R.jsx)(p.Action,{title:c.text,icon:c.icon,onAction:()=>u({id:s.id,text:c.text})},s.id)})})}function kr({issue:e,mutate:o}){let{github:t}=C(),[r,n]=(0,Oe.useState)(!1),{data:a,isLoading:b}=(0,we.useCachedPromise)(async s=>t.repositoryProjectsForIssues({owner:s.repository.owner.login,name:s.repository.name,issueNumber:s.number}),[e],{execute:r});async function u({id:s,text:c}){try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:"Adding to project",message:c}),await t.addIssueToProject({issueId:e.id,projectId:s}),await o(),await(0,p.showToast)({style:p.Toast.Style.Success,title:"Added to project",message:c})}catch(l){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed adding to project",message:E(l)})}}return(0,R.jsx)(p.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:p.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>n(!0),children:b?(0,R.jsx)(p.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(s=>s?(0,R.jsx)(p.Action,{title:s.title,onAction:()=>u({id:s.id,text:s.title})},s.id):null)})}function jr({issue:e,mutate:o}){let{github:t}=C(),[r,n]=(0,Oe.useState)(!1),{data:a,isLoading:b}=(0,we.useCachedPromise)(async c=>t.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[e],{execute:r});async function u(){try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:"Removing milestone"}),await t.changeIssueMilestone({issueId:e.id,milestoneId:null}),await o(),await(0,p.showToast)({style:p.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed removing milestone",message:E(c)})}}async function s({id:c,text:l}){try{await(0,p.showToast)({style:p.Toast.Style.Animated,title:"Setting milestone",message:l}),await t.changeIssueMilestone({issueId:e.id,milestoneId:c}),await o(),await(0,p.showToast)({style:p.Toast.Style.Success,title:"Milestone set",message:l})}catch(y){await(0,p.showToast)({style:p.Toast.Style.Failure,title:"Failed setting milestone",message:E(y)})}}return(0,R.jsx)(p.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:p.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>n(!0),children:b?(0,R.jsx)(p.Action,{title:"Loading\u2026"}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(p.Action,{title:"No Milestone",onAction:()=>u()}),a?.repository?.milestones?.nodes?.map(c=>c?(0,R.jsx)(p.Action,{title:c.title,onAction:()=>s({id:c.id,text:c.title}),autoFocus:e.milestone?.id===c.id},c.id):null)]})})}var q=require("react/jsx-runtime");function se({initialIssue:e,mutateList:o,isRoot:t=!1}){let{github:r}=C(),n=W(),{data:a,isLoading:b,mutate:u}=(0,zt.useCachedPromise)(async m=>(await r.issueDetails({nodeId:m})).node,[e.id],{initialData:e}),s=`# ${a.title}`;a?.body&&(s+=`

${a.body}`);let c=ve(a),l=he(a),y=a.linkedBranches.nodes?.length?a.linkedBranches.nodes[0]?.ref?.name:null;return(0,q.jsx)(L.Detail,{isLoading:b,markdown:s,navigationTitle:t?void 0:`#${a.number}`,metadata:(0,q.jsxs)(L.Detail.Metadata,{children:[(0,q.jsx)(L.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,q.jsx)(L.Detail.Metadata.TagList,{title:"Status",children:(0,q.jsx)(L.Detail.Metadata.TagList.Item,{...c})}),y?(0,q.jsx)(L.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:L.Color.PrimaryText},text:y}):null,a.updatedAt?(0,q.jsx)(L.Detail.Metadata.Label,{title:"Updated",text:(0,Gt.format)(new Date(a.updatedAt),"dd MMM")}):null,(0,q.jsx)(L.Detail.Metadata.Label,{title:"Author",...l}),a.assignees&&a.assignees.totalCount>0?(0,q.jsx)(L.Detail.Metadata.TagList,{title:k(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(m=>{if(!m)return null;let _=w(m);return(0,q.jsx)(L.Detail.Metadata.TagList.Item,{..._},m.id)})}):null,a.labels&&a.labels.totalCount>0?(0,q.jsx)(L.Detail.Metadata.TagList,{title:k(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(m=>m?(0,q.jsx)(L.Detail.Metadata.TagList.Item,{text:m.name,color:m.color},m.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,q.jsx)(L.Detail.Metadata.TagList,{title:k(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(m=>m?(0,q.jsx)(L.Detail.Metadata.TagList.Item,{text:m.title},m.id):null)}):null,a.milestone?(0,q.jsx)(L.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,q.jsx)(Pe,{issue:a,viewer:n,mutateList:o,mutateDetail:u})})}var Ht=require("@raycast/utils");var Be=(0,Ht.withAccessToken)(Ut);var ta=require("@raycast/utils");var et=require("node:child_process");var Wt=require("node:util"),j=require("@raycast/api"),zr=require("@raycast/utils");function Qt(e,o,t){if(t)return`repo:${t}`;let r=o.filter(Boolean);return e==="all"?"":e==="exclude"?r.map(n=>`-repo:${n}`).join(" "):r.map(n=>`repo:${n}`).join(" ")}var Ro=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:j.Color.PrimaryText},shortcut:j.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:j.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:j.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:j.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:j.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:j.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:j.Color.PrimaryText}}];var Gr=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Hr=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],Qr=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],Ao=Gr[0].value,Po=Hr[0].value,Eo=Qr[0].value;var Kt=["git","gh"],Yt={git:"Git",gh:"GitHub CLI"};var Xt=(e,o,t)=>{let r=t?.gitFlags??[],n=t?.targetDir??"",a=["clone",...r,tt(e,o)];return n&&a.push(n),a},Zt=(e,o)=>{let t=o?.gitFlags??[],r=o?.targetDir??"",n=["repo","clone",e];return r&&n.push(r),t.length>0&&n.push("--",...t),n},Je=(0,Wt.promisify)(et.execFile),$r=["/gh","\\gh","/gh.exe","\\gh.exe"],Ee="\x1B",$t="\x07",Wr=new RegExp(`${Ee}][^${$t}${Ee}]*(?:${$t}|${Ee}\\\\)`,"g"),Kr=new RegExp(`${Ee}\\[[0-9;?]*[A-Za-z]`,"g"),Yr=new RegExp(`${Ee}\\([0-9A-Za-z]`,"g");function Xr(e){let o=e.replace(Wr,"").replace(Kr,"").replace(Yr,"");for(let t of o.split(/\r?\n/)){let r=t.trim();if(!(!r||/^(alias|builtin|function)\s/i.test(r))&&$r.some(n=>r.endsWith(n)))return r}}async function Zr(){let e=process.env.SHELL;if(e)for(let o of["-l","-i"])try{let{stdout:t}=await Je(e,[o,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),r=Xr(t.toString());if(r)return r}catch{}return"gh"}async function Jt(){let e=await Zr();try{await Je(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await Je(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var tt=(e,o)=>o==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;function ea(e,o,t){return Qt(e,o,t)}function Le(){let{github:e}=C(),r=["user:@me",...W()?.organizations?.nodes?.flatMap(n=>n?.login?[`org:${n.login}`]:[])??[]].join(" ");return(0,ta.useCachedPromise)(async n=>{let b=(await Promise.allSettled(n.split(" ").map(u=>e.searchRepositories({query:`${u} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(u=>u.status==="fulfilled"?u.value.search.nodes:[]);return[...new Map(b.map(u=>[u.id,u])).values()].sort((u,s)=>new Date(s.updatedAt).getTime()-new Date(u.updatedAt).getTime())},[r])}var h=require("react/jsx-runtime");function at({draftValues:e}){let{push:o}=(0,M.useNavigation)(),{data:t}=Le(),{github:r}=C(),{openInBrowserAfterCreate:n}=(0,M.getPreferenceValues)(),{handleSubmit:a,itemProps:b,values:u,setValue:s,reset:c,focus:l}=(0,ue.useForm)({async onSubmit(d){let P=await(0,M.showToast)({style:M.Toast.Style.Animated,title:"Creating issue"});try{let z=(await r.createIssue({repositoryId:d.repository,title:d.title,body:d.description,assigneeIds:d.assignees,labelIds:d.labels,milestoneId:d.milestone||null,issueTypeId:d.issueType||null}))?.createIssue?.issue;if(z&&(await Promise.all(d.projects.map(X=>r.addIssueToProject({issueId:z.id,projectId:X}))),P.style=M.Toast.Style.Success,P.title="Created issue",P.primaryAction={title:"Open Issue",shortcut:M.Keyboard.Shortcut.Common.OpenWith,onAction:()=>o((0,h.jsx)(se,{initialIssue:z}))},P.secondaryAction={title:"Copy URL",shortcut:M.Keyboard.Shortcut.Common.Copy,onAction:()=>M.Clipboard.copy(z.url)},n))try{await(0,M.open)(z.url)}catch{}c({title:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:"",issueType:""}),l("repository")}catch(v){P.style=M.Toast.Style.Failure,P.title="Failed creating issue",P.message=E(v)}},initialValues:{repository:e?.repository??"",title:e?.title??"",description:e?.description??"",reviewers:e?.reviewers??[],assignees:e?.assignees??[],labels:e?.labels??[],projects:e?.projects??[],milestone:e?.milestone??"",issueType:e?.issueType??""},validation:{repository:ue.FormValidation.Required,title:ue.FormValidation.Required}}),{data:y}=(0,ue.useCachedPromise)(d=>{let P=t?.find(v=>v.id===d);return P?r.dataForRepository({owner:P.owner.login,name:P.name}):Promise.resolve(null)},[u.repository],{execute:!!u.repository}),m=y?.repository?.collaborators?.nodes,_=y?.repository?.labels?.nodes,g=y?.repository?.projectsV2?.nodes??[],B=y?.repository?.owner?.__typename==="Organization"?y.repository.owner.projectsV2?.nodes??[]:[],ne=[...g,...B].filter((d,P,v)=>d?v.findIndex(z=>z?.id===d.id)===P:!1),oe=y?.repository?.milestones?.nodes,H=y?.repository?.issueTypes?.nodes?.filter(d=>d&&d.isEnabled);return(0,aa.useEffect)(()=>{s("description",""),s("assignees",[]),s("labels",[]),s("projects",[]),s("milestone",""),s("issueType","")},[u.repository]),(0,h.jsxs)(M.Form,{actions:(0,h.jsx)(M.ActionPanel,{children:(0,h.jsx)(M.Action.SubmitForm,{onSubmit:a,title:"Create Issue"})}),enableDrafts:!0,children:[(0,h.jsx)(M.Form.Dropdown,{...b.repository,title:"Repository",storeValue:!0,children:t?.map(d=>(0,h.jsx)(M.Form.Dropdown.Item,{title:d.nameWithOwner,value:d.id,icon:{source:d.owner.avatarUrl,mask:M.Image.Mask.Circle}},d.id))}),(0,h.jsx)(M.Form.Separator,{}),(0,h.jsx)(M.Form.TextField,{...b.title,title:"Title",placeholder:"Issue title"}),(0,h.jsx)(M.Form.TextArea,{...b.description,placeholder:"Issue description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,h.jsx)(M.Form.TagPicker,{...b.assignees,title:"Assignees",children:m?.map(d=>{if(!d)return null;let P=w(d);return(0,h.jsx)(M.Form.TagPicker.Item,{icon:P.icon,title:P.text,value:d.id},d.id)})}),(0,h.jsx)(M.Form.TagPicker,{...b.labels,title:"Labels",children:_?.map(d=>d?(0,h.jsx)(M.Form.TagPicker.Item,{title:d.name,value:d.id,icon:{source:M.Icon.Dot,tintColor:d.color}},d.id):null)}),(0,h.jsx)(M.Form.TagPicker,{...b.projects,title:"Projects",children:ne?.map(d=>d?(0,h.jsx)(M.Form.TagPicker.Item,{title:d.title,value:d.id},d.id):null)}),(0,h.jsxs)(M.Form.Dropdown,{...b.issueType,title:"Issue Type",children:[(0,h.jsx)(M.Form.Dropdown.Item,{value:"",title:"None"}),H?.map(d=>d?(0,h.jsx)(M.Form.Dropdown.Item,{icon:{source:M.Icon.Dot,tintColor:d.color},title:d.name,value:d.id},d.id):null)]}),(0,h.jsxs)(M.Form.Dropdown,{...b.milestone,title:"Milestone",children:[(0,h.jsx)(M.Form.Dropdown.Item,{value:"",title:"None"}),oe?.map(d=>d?(0,h.jsx)(M.Form.Dropdown.Item,{title:d.title,value:d.id},d.id):null)]})]})}var Lo=Be(at);var Ce=require("react/jsx-runtime");function rt(){return(0,Ce.jsx)(ye.List.EmptyView,{title:"No issues found",actions:(0,Ce.jsx)(ye.ActionPanel,{children:(0,Ce.jsx)(ye.Action.Push,{title:"Create Issue",target:(0,Ce.jsx)(at,{})})})})}var ee=require("@raycast/api"),ra=require("date-fns");var fe=require("react/jsx-runtime");function nt({issue:e,viewer:o,mutateList:t,sortQuery:r,setSortQuery:n}){let a=new Date(e.updatedAt),b=he(e),u=ve(e),s=[{date:a,tooltip:`Updated: ${(0,ra.format)(a,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:b.icon,tooltip:`Author: ${b.text}`}];e.comments.totalCount>0&&s.unshift({text:`${e.comments.totalCount}`,icon:ee.Icon.Bubble}),e.linkedBranches?.nodes?.length&&s.unshift({icon:{source:"branch.svg",tintColor:ee.Color.SecondaryText},tooltip:e.linkedBranches.nodes[0]?.ref?.name});let c=[`${e.number}`];return e.author?.login&&c.push(e.author.login),(0,fe.jsx)(ee.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:u.icon,tooltip:`Status: ${u.text}`},keywords:c,accessories:s,actions:(0,fe.jsx)(Pe,{issue:e,mutateList:t,viewer:o,sortQuery:r,setSortQuery:n,children:(0,fe.jsx)(ee.Action.Push,{title:"Show Details",icon:ee.Icon.Sidebar,target:(0,fe.jsx)(se,{initialIssue:e,viewer:o,mutateList:t})})})},e.id)}var te=require("@raycast/api");var de=require("react/jsx-runtime");function ot({setSelectedRepository:e,withAllRepositories:o=!0}){let{data:t}=Le();return(0,de.jsxs)(te.List.Dropdown,{tooltip:"Select Repository",storeValue:!0,onChange:e,children:[o?(0,de.jsx)(te.List.Dropdown.Item,{value:"",title:"All Repositories",icon:te.Icon.List}):null,t&&t.length>0?(0,de.jsx)(te.List.Dropdown.Section,{children:t.map(r=>(0,de.jsx)(te.List.Dropdown.Item,{title:r.nameWithOwner,value:r.nameWithOwner,icon:{source:r.owner.avatarUrl,mask:te.Image.Mask.Circle}},r.id))}):null]})}var ge=require("@raycast/api"),da=require("@raycast/utils");var A=require("@raycast/api"),ca=require("@raycast/utils"),ya=require("date-fns");var i=require("@raycast/api"),be=require("@raycast/utils"),Se=require("react");var T=require("@raycast/api"),qe=require("@raycast/utils");var Y=require("react/jsx-runtime");function it({pullRequest:e,mutate:o}){let{github:t}=C(),{pop:r}=(0,T.useNavigation)(),{handleSubmit:n,itemProps:a}=(0,qe.useForm)({async onSubmit(b){try{await(0,T.showToast)({style:T.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:b.comment,event:b.event}),await o(),r(),await(0,T.showToast)({style:T.Toast.Style.Success,title:"Review added"})}catch(u){await(0,T.showToast)({style:T.Toast.Style.Failure,title:"Failed to add review",message:E(u)})}},validation:{comment:qe.FormValidation.Required}});return(0,Y.jsxs)(T.Form,{actions:(0,Y.jsx)(T.ActionPanel,{children:(0,Y.jsx)(T.Action.SubmitForm,{title:"Submit",icon:T.Icon.Plus,onSubmit:n})}),children:[(0,Y.jsx)(T.Form.TextArea,{...a.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,Y.jsxs)(T.Form.Dropdown,{...a.event,title:"Review Type",children:[(0,Y.jsx)(T.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,Y.jsx)(T.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,Y.jsx)(T.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var oa=require("node:child_process"),st=require("node:fs"),ia=gt(require("node:path")),sa=require("node:util"),f=require("@raycast/api"),pe=require("@raycast/utils");function na(e,o){let t=e.trim(),r=/^[^@/\s]+@github\.com:(.+)$/i.exec(t),n,a;if(r)n="ssh",a=r[1];else{let u;try{u=new URL(t)}catch{return}if(u.hostname.toLowerCase()!=="github.com")return;if(u.protocol==="ssh:")n="ssh";else if(u.protocol==="https:")n="https";else return;a=u.pathname}return a.replace(/^\/+|\/+$/g,"").replace(/\.git$/i,"").toLowerCase()===o.toLowerCase()?n:void 0}var ae=require("react/jsx-runtime");function Ve(e){return{title:"Copy Error",onAction:()=>f.Clipboard.copy(e)}}function ut({pullRequest:e}){let{repositoryCloneProtocol:o}=(0,f.getPreferenceValues)(),{itemProps:t,handleSubmit:r}=(0,pe.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(n){let a=e.repository.name,b=e.repository.nameWithOwner,u=ia.default.join(n.clonePath[0],a),s=(0,sa.promisify)(oa.execFile);try{await(0,f.showToast)({title:`Checking out PR #${e.number}`,style:f.Toast.Style.Animated});let c;if(n.checkoutTool==="gh"){let l=await Jt();if(!l.available){let y=l.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,pe.showFailureToast)(y,{title:l.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:Ve(y)});return}(0,st.existsSync)(u)||(await(0,f.showToast)({title:`Cloning ${b}`,message:`to ${u}`,style:f.Toast.Style.Animated}),await s(l.executable,Zt(b,{targetDir:u}))),await(0,f.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:f.Toast.Style.Animated}),await s(l.executable,["pr","checkout",String(e.number),"--repo",b],{cwd:u}),c=`Checked out PR #${e.number} in ${a}`}else{(0,st.existsSync)(u)||(await(0,f.showToast)({title:`Cloning ${b}`,message:`to ${u}`,style:f.Toast.Style.Animated}),await s("git",Xt(b,o,{targetDir:u}))),await(0,f.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:f.Toast.Style.Animated});let l=await s("git",["config","--get-all","remote.origin.url"],{cwd:u}).then(({stdout:_})=>_.split(`
`)[0].trim()).catch(()=>""),y=na(l,b)==="ssh"?"ssh":o,m=tt(b,y);await s("git",["fetch",m,`refs/pull/${e.number}/head`],{cwd:u}),await s("git",["switch","--detach","FETCH_HEAD"],{cwd:u}),c=`Checked out PR #${e.number} (detached HEAD)`}await(0,f.open)(u),await(0,f.popToRoot)(),await(0,f.showHUD)(c)}catch(c){let l=c instanceof Error?c.message:String(c);if(l.includes("Repository not found")){await(0,pe.showFailureToast)(c,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:Ve(l)});return}if(l.includes("already exists")){await(0,pe.showFailureToast)(c,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:Ve(l)});return}await(0,pe.showFailureToast)(c,{title:"Failed checking out pull request",primaryAction:Ve(l)})}}});return(0,ae.jsxs)(f.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,ae.jsx)(f.ActionPanel,{children:(0,ae.jsx)(f.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:r})}),children:[(0,ae.jsx)(f.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,ae.jsx)(f.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,ae.jsx)(f.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:Kt.map(n=>(0,ae.jsx)(f.Form.Dropdown.Item,{value:n,title:Yt[n]},n))})]})}var V=require("@raycast/api"),ua=require("@raycast/utils"),Ne=require("date-fns");var G=require("react/jsx-runtime");function pt({pullRequest:e}){let{github:o}=C(),{data:t,isLoading:r,pagination:n}=(0,ua.useCachedPromise)(b=>async({cursor:u})=>{let c=(await o.pullRequestCommits({nodeId:b.id,numberOfItems:25,before:u})).node,l=c.commits.nodes?.filter(y=>y!=null)??[];return l.sort((y,m)=>{let _=y.commit.authoredDate,g=m.commit.authoredDate;return(0,Ne.compareDesc)(new Date(_),new Date(g))}),{data:l,hasMore:c.commits.pageInfo.hasPreviousPage,cursor:c.commits.pageInfo.startCursor??void 0}},[e]),a=[...new Map((t??[]).map(b=>[b.commit.id,b])).values()];return(0,G.jsx)(V.List,{navigationTitle:`#${e.number} Commits`,isLoading:r,pagination:n,children:a.map(b=>{let u=b.commit,s=new Date(u.authoredDate),c=[{date:s,tooltip:(0,Ne.format)(s,"EEEE d MMMM yyyy 'at' HH:mm")}];if(u.statusCheckRollup?.state){let y=Bt(u.statusCheckRollup.state);y&&c.unshift(y)}let l;if(u.author){let y={source:u.author.avatarUrl,mask:V.Image.Mask.Circle};l=u.author.name?{value:y,tooltip:u.author.name}:y}return(0,G.jsx)(V.List.Item,{title:u.message,subtitle:{value:u.abbreviatedOid,tooltip:u.oid},accessories:c,...l?{icon:l}:{},actions:(0,G.jsxs)(V.ActionPanel,{children:[(0,G.jsx)(V.Action.OpenInBrowser,{title:"Open Commit in Browser",url:u.url}),(0,G.jsx)(V.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:u.treeUrl}),(0,G.jsxs)(V.ActionPanel.Section,{children:[(0,G.jsx)(V.Action.CopyToClipboard,{content:u.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,G.jsx)(V.Action.CopyToClipboard,{content:u.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,G.jsx)(V.Action.CopyToClipboard,{content:u.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,G.jsx)(V.Action.CopyToClipboard,{content:u.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},u.id)})})}var la=require("node:crypto"),O=require("@raycast/api"),Fe=require("@raycast/utils");var N=require("react/jsx-runtime"),pa=100,Jr=4;function lt({pullRequest:e}){let{octokit:o}=C(),{data:t,isLoading:r,pagination:n}=(0,Fe.useCachedPromise)((u,s,c)=>async({page:l})=>{let{data:y}=await o.pulls.listFiles({owner:u,repo:s,pull_number:c,per_page:pa,page:l+1});return{data:y,hasMore:y.length===pa}},[e.repository.owner.login,e.repository.name,e.number],{async onError(u){await(0,Fe.showFailureToast)(u,{title:"Failed loading changed files"})}}),a=t??[],b="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,N.jsxs)(O.List,{isLoading:r,isShowingDetail:r||a.length>0,pagination:n,navigationTitle:`#${e.number} Diff`,children:[(0,N.jsx)(O.List.Section,{title:k(a.length,"file",{withNumber:!0}),subtitle:b,children:a.map(u=>{let s=Lt(u.status);return(0,N.jsx)(O.List.Item,{title:u.filename,icon:{value:s.icon,tooltip:s.tooltip},subtitle:u.previous_filename?{value:u.previous_filename,tooltip:`${u.previous_filename} \u2192 ${u.filename}`}:void 0,accessories:[{text:{value:`+${u.additions}`,color:O.Color.Green}},{text:{value:`\u2212${u.deletions}`,color:O.Color.Red}}],detail:(0,N.jsx)(O.List.Item.Detail,{markdown:en(u)}),actions:(0,N.jsxs)(O.ActionPanel,{title:u.filename,children:[(0,N.jsx)(O.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${an(u.filename)}`}),(0,N.jsx)(O.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,N.jsxs)(O.ActionPanel.Section,{children:[(0,N.jsx)(O.Action.CopyToClipboard,{content:u.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),u.patch?(0,N.jsx)(O.Action.CopyToClipboard,{content:u.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},u.sha+u.filename)})}),(0,N.jsx)(O.List.EmptyView,{icon:O.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,N.jsx)(O.ActionPanel,{children:(0,N.jsx)(O.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function en(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:o,remainingLines:t}=qt(e.patch),r=tn(o),n=`${r}diff
${o}
${r}`;return t===0?n:`${n}

_\u2026 truncated, ${k(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function tn(e){let o=0;for(let[t]of e.matchAll(/`+/g))o=Math.max(o,t.length);return"`".repeat(Math.max(Jr,o+1))}function an(e){return(0,la.createHash)("sha256").update(e).digest("hex")}var I=require("react/jsx-runtime");function ct({pullRequest:e,viewer:o,mutateList:t,mutateDetail:r,children:n,sortQuery:a,setSortQuery:b}){let{github:u}=C();async function s(){t&&await t(),r&&await r()}async function c(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await u.reopenPullRequest({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(x){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed reopening pull request",message:E(x)})}}async function l(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await u.markPullRequestReadyForReview({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(x){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:E(x)})}}async function y(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await u.closePullRequest({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(x){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed closing pull request",message:E(x)})}}async function m(x){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await u.mergePullRequest({nodeId:e.id,method:x}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(Q){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed merging pull request",message:E(Q)})}}async function _(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await u.addPullRequestToMergeQueue({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(x){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:E(x)})}}async function g(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await u.removePullRequestFromMergeQueue({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(x){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:E(x)})}}async function B(x){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await u.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:x}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(Q){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed enabling auto-merge",message:E(Q)})}}async function ne(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await u.disablePullRequestAutoMerge({nodeId:e.id}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(x){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed disabling auto-merge",message:E(x)})}}async function oe(x){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Assigning to me"});let Q=e.assignees.nodes?.filter(Z=>!!Z).map(Z=>Z?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...Q,x]}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Assigned to me"})}catch(Q){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed assigning to me",message:E(Q)})}}async function H(x){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Un-assigning from me"});let Q=e.assignees.nodes?.filter(Z=>!!Z).map(Z=>Z?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:Q?.filter(Z=>Z!==x)}),await s(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Un-assigned from me"})}catch(Q){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed un-assigning from me",message:E(Q)})}}let d=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",P=!e.closed&&!e.merged,v=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===o?.login:!1,z=P&&e.isDraft&&v,X=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),ie=P&&e.repository.autoMergeAllowed,je=d||ie,ze=w(o),Ge=e.assignees.nodes?.some(x=>x?.isViewer),{isOpenInBrowser:St}=(0,i.getPreferenceValues)(),_e=(0,I.jsx)(i.Action.OpenInBrowser,{url:e.permalink}),[He,bt]=St?[_e,n]:[n,_e];return(0,I.jsxs)(i.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[He,bt,(0,I.jsx)(i.Action.Push,{icon:i.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,I.jsx)(it,{pullRequest:e,mutate:s})}),(0,I.jsx)(i.Action.Push,{icon:{source:"commit.svg",tintColor:i.Color.PrimaryText},title:"See Commits",shortcut:i.Keyboard.Shortcut.Common.Copy,target:(0,I.jsx)(pt,{pullRequest:e})}),(0,I.jsx)(i.Action.Push,{icon:i.Icon.CodeBlock,title:"View Diff",shortcut:i.Keyboard.Shortcut.Common.RemoveAll,target:(0,I.jsx)(lt,{pullRequest:e})}),(0,I.jsx)(i.Action.Push,{icon:i.Icon.Download,title:"Checkout Pull Request",shortcut:i.Keyboard.Shortcut.Common.OpenWith,target:(0,I.jsx)(ut,{pullRequest:e})}),je&&(0,I.jsxs)(i.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,I.jsx)(I.Fragment,{children:e.isInMergeQueue?(0,I.jsx)(i.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>g()}):d?(0,I.jsx)(i.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>_()}):null}):d?(0,I.jsxs)(I.Fragment,{children:[e.repository.mergeCommitAllowed?(0,I.jsx)(i.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>m("MERGE")}):null,e.repository.squashMergeAllowed?(0,I.jsx)(i.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>m("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,I.jsx)(i.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>m("REBASE")}):null]}):null,ie&&!e.autoMergeRequest&&X.length===1&&(0,I.jsx)(i.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},onAction:()=>B(X[0])}),ie&&!e.autoMergeRequest&&X.length>1&&(0,I.jsx)(i.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},children:X.map(x=>(0,I.jsx)(i.Action,{title:wt(x),onAction:()=>B(x)},x))}),P&&e.autoMergeRequest&&(0,I.jsx)(i.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:i.Color.PrimaryText},onAction:()=>ne()})]}),(0,I.jsxs)(i.ActionPanel.Section,{children:[(0,I.jsx)(rn,{pullRequest:e,mutate:s}),o?(0,I.jsx)(i.Action,{title:Ge?"Unassign from Me":"Assign to Me",icon:ze.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>Ge?H(o.id):oe(o.id)}):null,(0,I.jsx)(nn,{pullRequest:e,mutate:s}),(0,I.jsx)(on,{pullRequest:e,mutate:s}),(0,I.jsx)(sn,{pullRequest:e,mutate:s}),(0,I.jsx)(un,{pullRequest:e,mutate:s})]}),(0,I.jsxs)(i.ActionPanel.Section,{children:[z?(0,I.jsx)(i.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>l()}):null,e.closed&&!e.merged?(0,I.jsx)(i.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:i.Color.PrimaryText},onAction:()=>c()}):null,e.closed?null:(0,I.jsx)(i.Action,{title:"Close Pull Request",style:i.Action.Style.Destructive,icon:i.Icon.XMarkCircle,onAction:()=>y()})]}),(0,I.jsxs)(i.ActionPanel.Section,{children:[(0,I.jsx)(i.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,I.jsx)(i.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,I.jsx)(i.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,I.jsx)(i.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,I.jsx)(i.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,I.jsxs)(i.ActionPanel.Section,{children:[(0,I.jsx)(Te,{data:Vt,sortQuery:a,setSortQuery:b}),(0,I.jsx)(i.Action,{icon:i.Icon.ArrowClockwise,title:"Refresh",onAction:s,shortcut:i.Keyboard.Shortcut.Common.Refresh})]})]})}function rn({pullRequest:e,mutate:o}){let{github:t}=C(),[r,n]=(0,Se.useState)(!1),[a,b]=(0,Se.useState)(""),{data:u,isLoading:s}=(0,be.useCachedPromise)(async(l,y)=>t.repositoryCollaboratorsForPullRequests({owner:l.repository.owner.login,name:l.repository.name,pullRequestNumber:l.number,searchQuery:y}),[e,a],{execute:r});async function c({id:l,text:y}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Requesting review",message:y}),await t.requestReview({pullRequestId:e.id,collaboratorId:l}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Requested review",message:y})}catch(m){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed requesting review",message:E(m)})}}return(0,I.jsx)(i.ActionPanel.Submenu,{title:"Request Review",icon:i.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>n(!0),onSearchTextChange:b,isLoading:s,children:u?.repository?.collaborators?.nodes?.filter(l=>!l?.isViewer).map(l=>{if(!l)return null;let y=w(l);return(0,I.jsx)(i.Action,{title:y.text,icon:y.icon,onAction:()=>c({id:l.id,text:y.text})},l.id)})})}function nn({pullRequest:e,mutate:o}){let{github:t}=C(),[r,n]=(0,Se.useState)(!1),{data:a,isLoading:b}=(0,be.useCachedPromise)(async s=>t.repositoryCollaboratorsForPullRequests({owner:s.repository.owner.login,name:s.repository.name,pullRequestNumber:s.number}),[e],{execute:r});async function u({id:s,text:c}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding assignee",message:c});let l=a?.repository?.pullRequest?.assignees.nodes?.filter(y=>!!y).map(y=>y?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...l,s]}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added assignee",message:c})}catch(l){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding assignee",message:E(l)})}}return(0,I.jsx)(i.ActionPanel.Submenu,{title:"Add Assignee",icon:i.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>n(!0),children:b?(0,I.jsx)(i.Action,{title:"Loading\u2026"}):a?.repository?.collaborators?.nodes?.map(s=>{if(!s)return null;let c=w(s);return(0,I.jsx)(i.Action,{title:c.text,icon:c.icon,onAction:()=>u({id:s.id,text:c.text})},s.id)})})}function on({pullRequest:e,mutate:o}){let{github:t}=C(),[r,n]=(0,Se.useState)(!1),{data:a,isLoading:b}=(0,be.useCachedPromise)(async s=>t.repositoryProjectsForPullRequests({owner:s.repository.owner.login,name:s.repository.name,pullRequestNumber:s.number}),[e],{execute:r});async function u({id:s,text:c}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding to project",message:c}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:s}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added to project",message:c})}catch(l){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding to project",message:E(l)})}}return(0,I.jsx)(i.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>n(!0),children:b?(0,I.jsx)(i.Action,{title:"Loading\u2026"}):a?.repository?.projectsV2.nodes?.map(s=>s?(0,I.jsx)(i.Action,{title:s.title,onAction:()=>u({id:s.id,text:s.title})},s.id):null)})}function sn({pullRequest:e,mutate:o}){let{github:t}=C(),[r,n]=(0,Se.useState)(!1),{data:a,isLoading:b}=(0,be.useCachedPromise)(async c=>t.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[e],{execute:r});async function u(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed removing milestone",message:E(c)})}}async function s({id:c,text:l}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Setting milestone",message:l}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:c}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Milestone set",message:l})}catch(y){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed setting milestone",message:E(y)})}}return(0,I.jsx)(i.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>n(!0),children:b?(0,I.jsx)(i.Action,{title:"Loading\u2026"}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(i.Action,{title:"No Milestone",onAction:()=>u()}),a?.repository?.milestones?.nodes?.map(c=>c?(0,I.jsx)(i.Action,{title:c.title,onAction:()=>s({id:c.id,text:c.title}),autoFocus:e.milestone?.id===c.id},c.id):null)]})})}function un({pullRequest:e}){let{github:o}=C(),{data:t,isLoading:r}=(0,be.useCachedPromise)(async n=>{let u=(await o.commentsForPullRequest({owner:n.repository.owner.login,name:n.repository.name,number:n.number}))?.repository?.pullRequest?.comments.nodes?.filter(l=>l?.author?.login==="vercel");return u?.length?u.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,I.jsx)(I.Fragment,{children:r?(0,I.jsx)(i.Action,{title:"Loading\u2026"}):t&&(0,I.jsx)(i.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:i.Color.PrimaryText}})})}var D=require("react/jsx-runtime");function yt({initialPullRequest:e,mutateList:o,isRoot:t=!1}){let{github:r}=C(),n=W(),{data:a,isLoading:b,mutate:u}=(0,ca.useCachedPromise)(async g=>(await r.pullRequestDetails({nodeId:g})).node,[e.id],{initialData:e}),s=`# ${a.title}`;a?.body&&(s+=`

${a.body}`);let c=Ze(a),l=Ye(a),y=Ue(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),m=Ot(a),_=Tt(a);return(0,D.jsx)(A.Detail,{isLoading:b,markdown:s,navigationTitle:t?void 0:`#${a.number}`,metadata:(0,D.jsxs)(A.Detail.Metadata,{children:[(0,D.jsx)(A.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,D.jsxs)(A.Detail.Metadata.TagList,{title:"Status",children:[(0,D.jsx)(A.Detail.Metadata.TagList.Item,{...c}),a.autoMergeRequest&&(0,D.jsx)(A.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:A.Color.Yellow})]}),l?(0,D.jsx)(A.Detail.Metadata.Label,{title:"Review",text:l.text,icon:{source:A.Icon[l.icon],tintColor:A.Color[l.color]}}):null,y?(0,D.jsx)(A.Detail.Metadata.Label,{title:"Checks",text:y.text,icon:A.Icon[y.icon]}):null,(0,D.jsx)(A.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,D.jsx)(A.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,D.jsx)(A.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,D.jsx)(A.Detail.Metadata.Label,{title:"Created",text:(0,ya.format)(new Date(a.createdAt),"dd MMM")}):null,(0,D.jsx)(A.Detail.Metadata.Label,{title:"Author",...m}),_.changesRequested.length>0?(0,D.jsx)(A.Detail.Metadata.TagList,{title:"Changes Requested",children:_.changesRequested.map(g=>(0,D.jsx)(A.Detail.Metadata.TagList.Item,{...w(g),color:A.Color.Red},g.id))}):null,_.approved.length>0?(0,D.jsx)(A.Detail.Metadata.TagList,{title:"Approved",children:_.approved.map(g=>(0,D.jsx)(A.Detail.Metadata.TagList.Item,{...w(g),color:A.Color.Green},g.id))}):null,_.commented.length>0?(0,D.jsx)(A.Detail.Metadata.TagList,{title:"Commented",children:_.commented.map(g=>(0,D.jsx)(A.Detail.Metadata.TagList.Item,{...w(g),color:A.Color.Blue},g.id))}):null,_.pending.length>0?(0,D.jsx)(A.Detail.Metadata.TagList,{title:"Pending Review",children:_.pending.map(g=>(0,D.jsx)(A.Detail.Metadata.TagList.Item,{...w(g),color:A.Color.Yellow},g.id))}):null,a.assignees&&a.assignees.totalCount>0?(0,D.jsx)(A.Detail.Metadata.TagList,{title:k(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(g=>{if(!g)return null;let B=w(g);return(0,D.jsx)(A.Detail.Metadata.TagList.Item,{...B},g.id)})}):null,a.labels&&a.labels.totalCount>0?(0,D.jsx)(A.Detail.Metadata.TagList,{title:k(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(g=>g?(0,D.jsx)(A.Detail.Metadata.TagList.Item,{text:g.name,color:g.color},g.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,D.jsx)(A.Detail.Metadata.TagList,{title:k(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(g=>g?(0,D.jsx)(A.Detail.Metadata.TagList.Item,{text:g.title},g.id):null)}):null,a.milestone?(0,D.jsx)(A.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,D.jsx)(ct,{pullRequest:a,viewer:n,mutateList:o,mutateDetail:u})})}var Ie=require("react/jsx-runtime");function dt({nodeId:e,pullRequest:o=!1}){let{data:t,isLoading:r,error:n,revalidate:a}=(0,da.useCachedPromise)(async(b,u)=>{let{github:s}=C(),{node:c}=await s.widgetItem({nodeId:b});if(u&&c?.__typename==="PullRequest")return{pullRequest:c};if(!u&&c?.__typename==="Issue")return{issue:c};throw new Error(u?"Pull request unavailable":"Issue unavailable")},[e,o]);return t?.pullRequest?(0,Ie.jsx)(yt,{initialPullRequest:t.pullRequest,isRoot:!0}):t?.issue?(0,Ie.jsx)(se,{initialIssue:t.issue,isRoot:!0}):(0,Ie.jsx)(ge.Detail,{isLoading:r,markdown:n?`# Couldn't Load Item

Try again to open this item.`:"",actions:n?(0,Ie.jsx)(ge.ActionPanel,{children:(0,Ie.jsx)(ge.Action,{title:"Retry",onAction:()=>a()})}):void 0})}var Sa=require("@raycast/utils"),ke=require("date-fns"),ba=require("lodash");function Ia({sortQuery:e,repository:o,showCreated:t,showAssigned:r,showMentioned:n,showRecentlyClosed:a,filterMode:b,repositoryList:u}){let{github:s}=C(),{data:c,...l}=(0,Sa.useCachedPromise)(async(d,P,v,z,X,ie,je,ze)=>{let _e=`updated:>${(0,ke.format)((0,ke.subDays)(Date.now(),60),"yyyy-MM-dd")}`,He=ea(je,ze,d);return(await Promise.all([...v?["is:issue author:@me archived:false is:open"]:[],...ie?["is:issue author:@me archived:false is:closed"]:[],...z?["is:issue assignee:@me archived:false is:open"]:[],...z&&ie?["is:issue assignee:@me archived:false is:closed"]:[],...X?["is:issue mentions:@me archived:false is:open"]:[],...X&&ie?["is:issue mentions:@me archived:false is:closed"]:[]].map(x=>s.searchIssues({query:`${x} ${P} ${_e} ${He}`,numberOfItems:20})))).map(x=>x.search.nodes)},[o,e,t,r,n,a,b,u]),y,m,_,g,B,ne;if(c){let d=0;t&&(y=c[d++]),a&&(m=c[d++]),r&&(_=c[d++],a&&(g=c[d++])),n&&(B=c[d++],a&&(ne=c[d++]))}let oe=(0,ba.uniqBy)([...m||[],...g||[],...ne||[]],"id");return{data:[{title:"Created",issues:y},{title:"Assigned",issues:_},{title:"Mentioned",issues:B},{title:"Recently Closed",issues:oe}].filter(d=>d.issues&&d.issues.length>0).map(d=>{let P=k(d.issues?.length??0,"issue",{withNumber:!0});return{...d,subtitle:P}}),...l}}var re=require("react/jsx-runtime");function pn(){let e=W(),[o,t]=(0,Ma.useState)(null),[r,n]=(0,ga.useCachedState)("sort-query",Ft,{cacheNamespace:"github-my-issue"}),{showCreated:a,showAssigned:b,showMentioned:u,showRecentlyClosed:s,repositoryFilterMode:c,repositoryList:l}=(0,De.getPreferenceValues)(),{data:y,isLoading:m,mutate:_}=Ia({repository:o,sortQuery:r,showCreated:a,showAssigned:b,showMentioned:u,showRecentlyClosed:s,filterMode:c,repositoryList:l?.split(",").map(g=>g.trim())||[]});return(0,re.jsxs)(De.List,{isLoading:m,searchBarPlaceholder:"Filter by title, number, or assignee",searchBarAccessory:(0,re.jsx)(ot,{setSelectedRepository:t}),children:[y.map(g=>(0,re.jsx)(De.List.Section,{title:g.title,subtitle:g.subtitle,children:g.issues?.map(B=>(0,re.jsx)(nt,{issue:B,viewer:e,mutateList:_,sortQuery:r,setSortQuery:n},B.id))},g.title)),(0,re.jsx)(rt,{})]})}function ln({launchContext:e}){return e?.widgetNodeId?(0,re.jsx)(dt,{nodeId:e.widgetNodeId}):(0,re.jsx)(pn,{})}var cn=Be(ln);
